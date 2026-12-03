import { describe, expect, it } from 'vitest';
import { bindMysqlQuery, sqlInList } from './sql';

describe('bindMysqlQuery', () => {
  it('orders params by $n numbers when $2 appears before $1', () => {
    expect(
      bindMysqlQuery('UPDATE accounts SET nickname = $2 WHERE id = $1', ['account-id', 'Sam']),
    ).toEqual({
      sql: 'UPDATE accounts SET nickname = ? WHERE id = ?',
      params: ['Sam', 'account-id'],
    });
  });

  it('keeps $10 distinct from $1', () => {
    const params = ['id', 't', 'l', 'd', 'v', 's', 'e', 'a', 'w', 'm'];
    expect(
      bindMysqlQuery(`UPDATE events SET title = $2, month_day = $10 WHERE id = $1`, params),
    ).toEqual({
      sql: 'UPDATE events SET title = ?, month_day = ? WHERE id = ?',
      params: ['t', 'm', 'id'],
    });
  });

  it('leaves IN-list question marks and their params unchanged', () => {
    const seriesIn = sqlInList(['a', 'b']);
    expect(
      bindMysqlQuery(
        `SELECT id FROM events WHERE series_event_id IN (${seriesIn.placeholders})`,
        seriesIn.params,
      ),
    ).toEqual({
      sql: 'SELECT id FROM events WHERE series_event_id IN (?, ?)',
      params: ['a', 'b'],
    });
  });
});
