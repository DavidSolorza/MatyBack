import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddMedicationTrackingFields1700000000002
  implements MigrationInterface
{
  name = 'AddMedicationTrackingFields1700000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE medications
      ALTER COLUMN dosage_text SET DEFAULT '';
    `);

    await queryRunner.query(`
      ALTER TABLE medications
      ADD COLUMN IF NOT EXISTS tracking_mode VARCHAR(20) NOT NULL DEFAULT 'DISCRETE'
        CHECK (tracking_mode IN ('DISCRETE', 'INSULIN_PEN', 'DROP_BOTTLE', 'CONTAINER_ONLY')),
      ADD COLUMN IF NOT EXISTS container_capacity NUMERIC(10, 2) NULL
        CHECK (container_capacity IS NULL OR container_capacity > 0),
      ADD COLUMN IF NOT EXISTS priming_units NUMERIC(10, 2) NOT NULL DEFAULT 0
        CHECK (priming_units >= 0),
      ADD COLUMN IF NOT EXISTS in_use_max_days INTEGER NULL
        CHECK (in_use_max_days IS NULL OR in_use_max_days > 0),
      ADD COLUMN IF NOT EXISTS opened_at TIMESTAMPTZ NULL;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE medications
      DROP COLUMN IF EXISTS opened_at,
      DROP COLUMN IF EXISTS in_use_max_days,
      DROP COLUMN IF EXISTS priming_units,
      DROP COLUMN IF EXISTS container_capacity,
      DROP COLUMN IF EXISTS tracking_mode;
    `);

    await queryRunner.query(`
      ALTER TABLE medications
      ALTER COLUMN dosage_text DROP DEFAULT;
    `);
  }
}
