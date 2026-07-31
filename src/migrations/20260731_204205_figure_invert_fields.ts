import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_figure" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_figure" ADD COLUMN "invert_dark" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_figure" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_figure" ADD COLUMN "invert_dark" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_figure" DROP COLUMN "invert_light";
  ALTER TABLE "pages_blocks_figure" DROP COLUMN "invert_dark";
  ALTER TABLE "_pages_v_blocks_figure" DROP COLUMN "invert_light";
  ALTER TABLE "_pages_v_blocks_figure" DROP COLUMN "invert_dark";`)
}
