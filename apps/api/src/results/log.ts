import type { ResultName } from './results';

export type OperationLog = {
  operation: string;
  result: ResultName;
  accountId?: string;
  username?: string;
};

export function formatOperationLog(entry: OperationLog): string {
  const account = entry.accountId === undefined ? '' : ` account=${entry.accountId}`;
  const username = entry.username === undefined ? '' : ` username=${entry.username}`;
  return `${entry.operation} result=${entry.result}${account}${username}`;
}

export function formatSendFailedLog(): string {
  return 'send failed';
}
