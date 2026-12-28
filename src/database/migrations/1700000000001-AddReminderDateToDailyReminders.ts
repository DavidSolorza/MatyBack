import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddReminderDateToDailyReminders1700000000001
  implements MigrationInterface
{
  name = 'AddReminderDateToDailyReminders1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE daily_reminders
      ADD COLUMN IF NOT EXISTS reminder_date DATE NULL;
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_daily_reminders_reminder_date
      ON daily_reminders(reminder_date);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS idx_daily_reminders_reminder_date;
    `);
    await queryRunner.query(`
      ALTER TABLE daily_reminders
      DROP COLUMN IF EXISTS reminder_date;
    `);
  }
}
