import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_intro_presentation" AS ENUM('standard', 'editorial');
  CREATE TYPE "public"."enum__intro_v_presentation" AS ENUM('standard', 'editorial');
  ALTER TABLE "intro" ADD COLUMN "presentation" "enum_intro_presentation" DEFAULT 'standard';
  ALTER TABLE "intro" ADD COLUMN "lead_paragraph" varchar;
  ALTER TABLE "_intro_v" ADD COLUMN "presentation" "enum__intro_v_presentation" DEFAULT 'standard';
  ALTER TABLE "_intro_v" ADD COLUMN "lead_paragraph" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "intro" DROP COLUMN "presentation";
  ALTER TABLE "intro" DROP COLUMN "lead_paragraph";
  ALTER TABLE "_intro_v" DROP COLUMN "presentation";
  ALTER TABLE "_intro_v" DROP COLUMN "lead_paragraph";
  DROP TYPE "public"."enum_intro_presentation";
  DROP TYPE "public"."enum__intro_v_presentation";`)
}
