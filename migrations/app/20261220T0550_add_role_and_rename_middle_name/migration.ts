#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3f53191a6ea5ee8df4b4f063599a18ce67af5ee2a07dc8f5dae64999feaaa56c/contract';
import endContract from '../../snapshots/3f53191a6ea5ee8df4b4f063599a18ce67af5ee2a07dc8f5dae64999feaaa56c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9438977abf6ab9afd169f9fee29336072f58fd297360d288f03c5c24bcf85355/contract';
import startContract from '../../snapshots/9438977abf6ab9afd169f9fee29336072f58fd297360d288f03c5c24bcf85355/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'users',
        column: 'middleName',
        to: 'middle_name',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'users',
        column: 'role',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
