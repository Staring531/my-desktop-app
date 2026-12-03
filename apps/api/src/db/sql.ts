/** Convert PostgreSQL-style $1 placeholders to MySQL `?` placeholders. */
export function toMysqlPlaceholders(sql: string): string {
  return sql.replace(/\$(\d+)\b/g, '?');
}

/**
 * Rewrite `$n` placeholders to `?` and order params by the `$n` numbers,
 * so `SET nickname = $2 WHERE id = $1` binds nickname then id.
 * SQL that already uses `?` (IN lists) is left unchanged.
 */
export function bindMysqlQuery(
  sql: string,
  params: readonly unknown[] = [],
): { sql: string; params: unknown[] } {
  if (!/\$\d+\b/.test(sql)) {
    return { sql, params: [...params] };
  }
  const indexes: number[] = [];
  const text = sql.replace(/\$(\d+)\b/g, (_match, digits: string) => {
    indexes.push(Number(digits) - 1);
    return '?';
  });
  return {
    sql: text,
    params: indexes.map((index) => {
      if (index < 0 || index >= params.length) {
        throw new Error(`SQL placeholder $${index + 1} has no bound parameter`);
      }
      return params[index];
    }),
  };
}

/** Build `?,?,?` and flattened params for an IN list. Empty lists are invalid. */
export function sqlInList(values: readonly string[]): { placeholders: string; params: string[] } {
  if (values.length === 0) {
    throw new Error('IN list requires at least one value');
  }
  return {
    placeholders: values.map(() => '?').join(', '),
    params: [...values],
  };
}

export function isUniqueViolation(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return false;
  }
  const code = (error as { code?: string | number }).code;
  return code === 'ER_DUP_ENTRY' || code === '23505' || code === 1062;
}
