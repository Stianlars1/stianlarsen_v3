import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_hero_graphic_variant" AS ENUM('none', 'originSystem', 'workArchive', 'appWindows', 'resourceRegistry', 'identityContours', 'contactSignal');
  CREATE TYPE "public"."enum_hero_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum_hero_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum_hero_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum_res_hero_graphic_variant" AS ENUM('none', 'originSystem', 'workArchive', 'appWindows', 'resourceRegistry', 'identityContours', 'contactSignal');
  CREATE TYPE "public"."enum_res_hero_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum_res_hero_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum_res_hero_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum_feat_show_cards_scene" AS ENUM('productFlow', 'macOSStage', 'resourceHub', 'identityPath', 'contactChannel');
  CREATE TYPE "public"."enum_feat_show_cards_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_feat_show_graphic_variant" AS ENUM('productFlow', 'macOSStage', 'resourceHub', 'identityPath', 'contactChannel');
  CREATE TYPE "public"."enum_feat_show_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum_feat_show_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum_feat_show_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum_feat_show_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_feat_show_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_feat_show_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_feat_show_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_gfx_trans_graphic_variant" AS ENUM('lightToInk', 'inkToLight', 'quietFold');
  CREATE TYPE "public"."enum_gfx_trans_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum_gfx_trans_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum_gfx_trans_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum_oss_archive_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__hero_v_graphic_variant" AS ENUM('none', 'originSystem', 'workArchive', 'appWindows', 'resourceRegistry', 'identityContours', 'contactSignal');
  CREATE TYPE "public"."enum__hero_v_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum__hero_v_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum__hero_v_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum__res_hero_v_graphic_variant" AS ENUM('none', 'originSystem', 'workArchive', 'appWindows', 'resourceRegistry', 'identityContours', 'contactSignal');
  CREATE TYPE "public"."enum__res_hero_v_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum__res_hero_v_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum__res_hero_v_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum__feat_show_v_cards_scene" AS ENUM('productFlow', 'macOSStage', 'resourceHub', 'identityPath', 'contactChannel');
  CREATE TYPE "public"."enum__feat_show_v_cards_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__feat_show_v_graphic_variant" AS ENUM('productFlow', 'macOSStage', 'resourceHub', 'identityPath', 'contactChannel');
  CREATE TYPE "public"."enum__feat_show_v_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum__feat_show_v_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum__feat_show_v_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum__feat_show_v_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__feat_show_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__feat_show_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__feat_show_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__gfx_trans_v_graphic_variant" AS ENUM('lightToInk', 'inkToLight', 'quietFold');
  CREATE TYPE "public"."enum__gfx_trans_v_graphic_tone" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum__gfx_trans_v_graphic_motion" AS ENUM('static', 'once', 'interaction');
  CREATE TYPE "public"."enum__gfx_trans_v_graphic_intensity" AS ENUM('quiet', 'balanced');
  CREATE TYPE "public"."enum__oss_v_archive_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_footer_presentation_surface" AS ENUM('auto', 'light', 'dark');
  CREATE TYPE "public"."enum_footer_presentation_graphic" AS ENUM('none', 'identitySignal');
  CREATE TABLE "hero_graphic_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer
  );

  CREATE TABLE "res_hero_graphic_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer
  );

  CREATE TABLE "feat_show_cards_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer
  );

  CREATE TABLE "feat_show_cards" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"title" varchar,
	"description" varchar,
	"scene" "enum_feat_show_cards_scene" DEFAULT 'productFlow',
	"link_type" "enum_feat_show_cards_link_type" DEFAULT 'custom',
	"link_label" varchar,
	"link_page_id" integer,
	"link_url" varchar,
	"link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "feat_show" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"heading" varchar,
	"introduction" jsonb,
	"graphic_variant" "enum_feat_show_graphic_variant" DEFAULT 'productFlow',
	"graphic_tone" "enum_feat_show_graphic_tone" DEFAULT 'auto',
	"graphic_motion" "enum_feat_show_graphic_motion" DEFAULT 'once',
	"graphic_intensity" "enum_feat_show_graphic_intensity" DEFAULT 'quiet',
	"link_type" "enum_feat_show_link_type" DEFAULT 'custom',
	"link_label" varchar,
	"link_page_id" integer,
	"link_url" varchar,
	"link_new_tab" boolean DEFAULT false,
	"settings_anchor" varchar,
	"settings_width" "enum_feat_show_settings_width" DEFAULT 'content',
	"settings_surface" "enum_feat_show_settings_surface" DEFAULT 'default',
	"settings_spacing" "enum_feat_show_settings_spacing" DEFAULT 'regular',
	"block_name" varchar
  );

  CREATE TABLE "gfx_trans" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"graphic_variant" "enum_gfx_trans_graphic_variant" DEFAULT 'quietFold',
	"graphic_tone" "enum_gfx_trans_graphic_tone" DEFAULT 'auto',
	"graphic_motion" "enum_gfx_trans_graphic_motion" DEFAULT 'once',
	"graphic_intensity" "enum_gfx_trans_graphic_intensity" DEFAULT 'quiet',
	"block_name" varchar
  );

  CREATE TABLE "_hero_v_graphic_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer,
	"_uuid" varchar
  );

  CREATE TABLE "_res_hero_v_graphic_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer,
	"_uuid" varchar
  );

  CREATE TABLE "_feat_show_v_cards_tokens" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"label" varchar,
	"icon_id" integer,
	"_uuid" varchar
  );

  CREATE TABLE "_feat_show_v_cards" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar,
	"description" varchar,
	"scene" "enum__feat_show_v_cards_scene" DEFAULT 'productFlow',
	"link_type" "enum__feat_show_v_cards_link_type" DEFAULT 'custom',
	"link_label" varchar,
	"link_page_id" integer,
	"link_url" varchar,
	"link_new_tab" boolean DEFAULT false,
	"_uuid" varchar
  );

  CREATE TABLE "_feat_show_v" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"heading" varchar,
	"introduction" jsonb,
	"graphic_variant" "enum__feat_show_v_graphic_variant" DEFAULT 'productFlow',
	"graphic_tone" "enum__feat_show_v_graphic_tone" DEFAULT 'auto',
	"graphic_motion" "enum__feat_show_v_graphic_motion" DEFAULT 'once',
	"graphic_intensity" "enum__feat_show_v_graphic_intensity" DEFAULT 'quiet',
	"link_type" "enum__feat_show_v_link_type" DEFAULT 'custom',
	"link_label" varchar,
	"link_page_id" integer,
	"link_url" varchar,
	"link_new_tab" boolean DEFAULT false,
	"settings_anchor" varchar,
	"settings_width" "enum__feat_show_v_settings_width" DEFAULT 'content',
	"settings_surface" "enum__feat_show_v_settings_surface" DEFAULT 'default',
	"settings_spacing" "enum__feat_show_v_settings_spacing" DEFAULT 'regular',
	"_uuid" varchar,
	"block_name" varchar
  );

  CREATE TABLE "_gfx_trans_v" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"graphic_variant" "enum__gfx_trans_v_graphic_variant" DEFAULT 'quietFold',
	"graphic_tone" "enum__gfx_trans_v_graphic_tone" DEFAULT 'auto',
	"graphic_motion" "enum__gfx_trans_v_graphic_motion" DEFAULT 'once',
	"graphic_intensity" "enum__gfx_trans_v_graphic_intensity" DEFAULT 'quiet',
	"_uuid" varchar,
	"block_name" varchar
  );

  ALTER TABLE "hero" ADD COLUMN "graphic_variant" "enum_hero_graphic_variant" DEFAULT 'none';
  ALTER TABLE "hero" ADD COLUMN "graphic_tone" "enum_hero_graphic_tone" DEFAULT 'auto';
  ALTER TABLE "hero" ADD COLUMN "graphic_motion" "enum_hero_graphic_motion" DEFAULT 'once';
  ALTER TABLE "hero" ADD COLUMN "graphic_intensity" "enum_hero_graphic_intensity" DEFAULT 'quiet';
  ALTER TABLE "res_hero" ADD COLUMN "graphic_variant" "enum_res_hero_graphic_variant" DEFAULT 'none';
  ALTER TABLE "res_hero" ADD COLUMN "graphic_tone" "enum_res_hero_graphic_tone" DEFAULT 'auto';
  ALTER TABLE "res_hero" ADD COLUMN "graphic_motion" "enum_res_hero_graphic_motion" DEFAULT 'once';
  ALTER TABLE "res_hero" ADD COLUMN "graphic_intensity" "enum_res_hero_graphic_intensity" DEFAULT 'quiet';
  ALTER TABLE "oss" ADD COLUMN "introduction" jsonb;
  ALTER TABLE "oss" ADD COLUMN "initial_visible" numeric DEFAULT 5;
  ALTER TABLE "oss" ADD COLUMN "show_all_label" varchar DEFAULT 'Show all packages';
  ALTER TABLE "oss" ADD COLUMN "show_less_label" varchar DEFAULT 'Show fewer packages';
  ALTER TABLE "oss" ADD COLUMN "archive_link_type" "enum_oss_archive_link_type" DEFAULT 'custom';
  ALTER TABLE "oss" ADD COLUMN "archive_link_label" varchar;
  ALTER TABLE "oss" ADD COLUMN "archive_link_page_id" integer;
  ALTER TABLE "oss" ADD COLUMN "archive_link_url" varchar;
  ALTER TABLE "oss" ADD COLUMN "archive_link_new_tab" boolean DEFAULT false;
  ALTER TABLE "_hero_v" ADD COLUMN "graphic_variant" "enum__hero_v_graphic_variant" DEFAULT 'none';
  ALTER TABLE "_hero_v" ADD COLUMN "graphic_tone" "enum__hero_v_graphic_tone" DEFAULT 'auto';
  ALTER TABLE "_hero_v" ADD COLUMN "graphic_motion" "enum__hero_v_graphic_motion" DEFAULT 'once';
  ALTER TABLE "_hero_v" ADD COLUMN "graphic_intensity" "enum__hero_v_graphic_intensity" DEFAULT 'quiet';
  ALTER TABLE "_res_hero_v" ADD COLUMN "graphic_variant" "enum__res_hero_v_graphic_variant" DEFAULT 'none';
  ALTER TABLE "_res_hero_v" ADD COLUMN "graphic_tone" "enum__res_hero_v_graphic_tone" DEFAULT 'auto';
  ALTER TABLE "_res_hero_v" ADD COLUMN "graphic_motion" "enum__res_hero_v_graphic_motion" DEFAULT 'once';
  ALTER TABLE "_res_hero_v" ADD COLUMN "graphic_intensity" "enum__res_hero_v_graphic_intensity" DEFAULT 'quiet';
  ALTER TABLE "_oss_v" ADD COLUMN "introduction" jsonb;
  ALTER TABLE "_oss_v" ADD COLUMN "initial_visible" numeric DEFAULT 5;
  ALTER TABLE "_oss_v" ADD COLUMN "show_all_label" varchar DEFAULT 'Show all packages';
  ALTER TABLE "_oss_v" ADD COLUMN "show_less_label" varchar DEFAULT 'Show fewer packages';
  ALTER TABLE "_oss_v" ADD COLUMN "archive_link_type" "enum__oss_v_archive_link_type" DEFAULT 'custom';
  ALTER TABLE "_oss_v" ADD COLUMN "archive_link_label" varchar;
  ALTER TABLE "_oss_v" ADD COLUMN "archive_link_page_id" integer;
  ALTER TABLE "_oss_v" ADD COLUMN "archive_link_url" varchar;
  ALTER TABLE "_oss_v" ADD COLUMN "archive_link_new_tab" boolean DEFAULT false;
  ALTER TABLE "footer" ADD COLUMN "presentation_surface" "enum_footer_presentation_surface" DEFAULT 'auto' NOT NULL;
  ALTER TABLE "footer" ADD COLUMN "presentation_graphic" "enum_footer_presentation_graphic" DEFAULT 'none' NOT NULL;
  ALTER TABLE "hero_graphic_tokens" ADD CONSTRAINT "hero_graphic_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hero_graphic_tokens" ADD CONSTRAINT "hero_graphic_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_hero_graphic_tokens" ADD CONSTRAINT "res_hero_graphic_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_hero_graphic_tokens" ADD CONSTRAINT "res_hero_graphic_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."res_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "feat_show_cards_tokens" ADD CONSTRAINT "feat_show_cards_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "feat_show_cards_tokens" ADD CONSTRAINT "feat_show_cards_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."feat_show_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "feat_show_cards" ADD CONSTRAINT "feat_show_cards_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "feat_show_cards" ADD CONSTRAINT "feat_show_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."feat_show"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "feat_show" ADD CONSTRAINT "feat_show_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "feat_show" ADD CONSTRAINT "feat_show_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gfx_trans" ADD CONSTRAINT "gfx_trans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hero_v_graphic_tokens" ADD CONSTRAINT "_hero_v_graphic_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hero_v_graphic_tokens" ADD CONSTRAINT "_hero_v_graphic_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_hero_v_graphic_tokens" ADD CONSTRAINT "_res_hero_v_graphic_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_hero_v_graphic_tokens" ADD CONSTRAINT "_res_hero_v_graphic_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_res_hero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_feat_show_v_cards_tokens" ADD CONSTRAINT "_feat_show_v_cards_tokens_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_feat_show_v_cards_tokens" ADD CONSTRAINT "_feat_show_v_cards_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_feat_show_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_feat_show_v_cards" ADD CONSTRAINT "_feat_show_v_cards_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_feat_show_v_cards" ADD CONSTRAINT "_feat_show_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_feat_show_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_feat_show_v" ADD CONSTRAINT "_feat_show_v_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_feat_show_v" ADD CONSTRAINT "_feat_show_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gfx_trans_v" ADD CONSTRAINT "_gfx_trans_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "hero_graphic_tokens_order_idx" ON "hero_graphic_tokens" USING btree ("_order");
  CREATE INDEX "hero_graphic_tokens_parent_id_idx" ON "hero_graphic_tokens" USING btree ("_parent_id");
  CREATE INDEX "hero_graphic_tokens_icon_idx" ON "hero_graphic_tokens" USING btree ("icon_id");
  CREATE INDEX "res_hero_graphic_tokens_order_idx" ON "res_hero_graphic_tokens" USING btree ("_order");
  CREATE INDEX "res_hero_graphic_tokens_parent_id_idx" ON "res_hero_graphic_tokens" USING btree ("_parent_id");
  CREATE INDEX "res_hero_graphic_tokens_icon_idx" ON "res_hero_graphic_tokens" USING btree ("icon_id");
  CREATE INDEX "feat_show_cards_tokens_order_idx" ON "feat_show_cards_tokens" USING btree ("_order");
  CREATE INDEX "feat_show_cards_tokens_parent_id_idx" ON "feat_show_cards_tokens" USING btree ("_parent_id");
  CREATE INDEX "feat_show_cards_tokens_icon_idx" ON "feat_show_cards_tokens" USING btree ("icon_id");
  CREATE INDEX "feat_show_cards_order_idx" ON "feat_show_cards" USING btree ("_order");
  CREATE INDEX "feat_show_cards_parent_id_idx" ON "feat_show_cards" USING btree ("_parent_id");
  CREATE INDEX "feat_show_cards_link_link_page_idx" ON "feat_show_cards" USING btree ("link_page_id");
  CREATE INDEX "feat_show_order_idx" ON "feat_show" USING btree ("_order");
  CREATE INDEX "feat_show_parent_id_idx" ON "feat_show" USING btree ("_parent_id");
  CREATE INDEX "feat_show_path_idx" ON "feat_show" USING btree ("_path");
  CREATE INDEX "feat_show_link_link_page_idx" ON "feat_show" USING btree ("link_page_id");
  CREATE INDEX "gfx_trans_order_idx" ON "gfx_trans" USING btree ("_order");
  CREATE INDEX "gfx_trans_parent_id_idx" ON "gfx_trans" USING btree ("_parent_id");
  CREATE INDEX "gfx_trans_path_idx" ON "gfx_trans" USING btree ("_path");
  CREATE INDEX "_hero_v_graphic_tokens_order_idx" ON "_hero_v_graphic_tokens" USING btree ("_order");
  CREATE INDEX "_hero_v_graphic_tokens_parent_id_idx" ON "_hero_v_graphic_tokens" USING btree ("_parent_id");
  CREATE INDEX "_hero_v_graphic_tokens_icon_idx" ON "_hero_v_graphic_tokens" USING btree ("icon_id");
  CREATE INDEX "_res_hero_v_graphic_tokens_order_idx" ON "_res_hero_v_graphic_tokens" USING btree ("_order");
  CREATE INDEX "_res_hero_v_graphic_tokens_parent_id_idx" ON "_res_hero_v_graphic_tokens" USING btree ("_parent_id");
  CREATE INDEX "_res_hero_v_graphic_tokens_icon_idx" ON "_res_hero_v_graphic_tokens" USING btree ("icon_id");
  CREATE INDEX "_feat_show_v_cards_tokens_order_idx" ON "_feat_show_v_cards_tokens" USING btree ("_order");
  CREATE INDEX "_feat_show_v_cards_tokens_parent_id_idx" ON "_feat_show_v_cards_tokens" USING btree ("_parent_id");
  CREATE INDEX "_feat_show_v_cards_tokens_icon_idx" ON "_feat_show_v_cards_tokens" USING btree ("icon_id");
  CREATE INDEX "_feat_show_v_cards_order_idx" ON "_feat_show_v_cards" USING btree ("_order");
  CREATE INDEX "_feat_show_v_cards_parent_id_idx" ON "_feat_show_v_cards" USING btree ("_parent_id");
  CREATE INDEX "_feat_show_v_cards_link_link_page_idx" ON "_feat_show_v_cards" USING btree ("link_page_id");
  CREATE INDEX "_feat_show_v_order_idx" ON "_feat_show_v" USING btree ("_order");
  CREATE INDEX "_feat_show_v_parent_id_idx" ON "_feat_show_v" USING btree ("_parent_id");
  CREATE INDEX "_feat_show_v_path_idx" ON "_feat_show_v" USING btree ("_path");
  CREATE INDEX "_feat_show_v_link_link_page_idx" ON "_feat_show_v" USING btree ("link_page_id");
  CREATE INDEX "_gfx_trans_v_order_idx" ON "_gfx_trans_v" USING btree ("_order");
  CREATE INDEX "_gfx_trans_v_parent_id_idx" ON "_gfx_trans_v" USING btree ("_parent_id");
  CREATE INDEX "_gfx_trans_v_path_idx" ON "_gfx_trans_v" USING btree ("_path");
  ALTER TABLE "oss" ADD CONSTRAINT "oss_archive_link_page_id_pages_id_fk" FOREIGN KEY ("archive_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_oss_v" ADD CONSTRAINT "_oss_v_archive_link_page_id_pages_id_fk" FOREIGN KEY ("archive_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "oss_archive_link_archive_link_page_idx" ON "oss" USING btree ("archive_link_page_id");
  CREATE INDEX "_oss_v_archive_link_archive_link_page_idx" ON "_oss_v" USING btree ("archive_link_page_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "hero_graphic_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "res_hero_graphic_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "feat_show_cards_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "feat_show_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "feat_show" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gfx_trans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_hero_v_graphic_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_res_hero_v_graphic_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_feat_show_v_cards_tokens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_feat_show_v_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_feat_show_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gfx_trans_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "hero_graphic_tokens" CASCADE;
  DROP TABLE "res_hero_graphic_tokens" CASCADE;
  DROP TABLE "feat_show_cards_tokens" CASCADE;
  DROP TABLE "feat_show_cards" CASCADE;
  DROP TABLE "feat_show" CASCADE;
  DROP TABLE "gfx_trans" CASCADE;
  DROP TABLE "_hero_v_graphic_tokens" CASCADE;
  DROP TABLE "_res_hero_v_graphic_tokens" CASCADE;
  DROP TABLE "_feat_show_v_cards_tokens" CASCADE;
  DROP TABLE "_feat_show_v_cards" CASCADE;
  DROP TABLE "_feat_show_v" CASCADE;
  DROP TABLE "_gfx_trans_v" CASCADE;
  ALTER TABLE "oss" DROP CONSTRAINT "oss_archive_link_page_id_pages_id_fk";

  ALTER TABLE "_oss_v" DROP CONSTRAINT "_oss_v_archive_link_page_id_pages_id_fk";

  DROP INDEX "oss_archive_link_archive_link_page_idx";
  DROP INDEX "_oss_v_archive_link_archive_link_page_idx";
  ALTER TABLE "hero" DROP COLUMN "graphic_variant";
  ALTER TABLE "hero" DROP COLUMN "graphic_tone";
  ALTER TABLE "hero" DROP COLUMN "graphic_motion";
  ALTER TABLE "hero" DROP COLUMN "graphic_intensity";
  ALTER TABLE "res_hero" DROP COLUMN "graphic_variant";
  ALTER TABLE "res_hero" DROP COLUMN "graphic_tone";
  ALTER TABLE "res_hero" DROP COLUMN "graphic_motion";
  ALTER TABLE "res_hero" DROP COLUMN "graphic_intensity";
  ALTER TABLE "oss" DROP COLUMN "introduction";
  ALTER TABLE "oss" DROP COLUMN "initial_visible";
  ALTER TABLE "oss" DROP COLUMN "show_all_label";
  ALTER TABLE "oss" DROP COLUMN "show_less_label";
  ALTER TABLE "oss" DROP COLUMN "archive_link_type";
  ALTER TABLE "oss" DROP COLUMN "archive_link_label";
  ALTER TABLE "oss" DROP COLUMN "archive_link_page_id";
  ALTER TABLE "oss" DROP COLUMN "archive_link_url";
  ALTER TABLE "oss" DROP COLUMN "archive_link_new_tab";
  ALTER TABLE "_hero_v" DROP COLUMN "graphic_variant";
  ALTER TABLE "_hero_v" DROP COLUMN "graphic_tone";
  ALTER TABLE "_hero_v" DROP COLUMN "graphic_motion";
  ALTER TABLE "_hero_v" DROP COLUMN "graphic_intensity";
  ALTER TABLE "_res_hero_v" DROP COLUMN "graphic_variant";
  ALTER TABLE "_res_hero_v" DROP COLUMN "graphic_tone";
  ALTER TABLE "_res_hero_v" DROP COLUMN "graphic_motion";
  ALTER TABLE "_res_hero_v" DROP COLUMN "graphic_intensity";
  ALTER TABLE "_oss_v" DROP COLUMN "introduction";
  ALTER TABLE "_oss_v" DROP COLUMN "initial_visible";
  ALTER TABLE "_oss_v" DROP COLUMN "show_all_label";
  ALTER TABLE "_oss_v" DROP COLUMN "show_less_label";
  ALTER TABLE "_oss_v" DROP COLUMN "archive_link_type";
  ALTER TABLE "_oss_v" DROP COLUMN "archive_link_label";
  ALTER TABLE "_oss_v" DROP COLUMN "archive_link_page_id";
  ALTER TABLE "_oss_v" DROP COLUMN "archive_link_url";
  ALTER TABLE "_oss_v" DROP COLUMN "archive_link_new_tab";
  ALTER TABLE "footer" DROP COLUMN "presentation_surface";
  ALTER TABLE "footer" DROP COLUMN "presentation_graphic";
  DROP TYPE "public"."enum_hero_graphic_variant";
  DROP TYPE "public"."enum_hero_graphic_tone";
  DROP TYPE "public"."enum_hero_graphic_motion";
  DROP TYPE "public"."enum_hero_graphic_intensity";
  DROP TYPE "public"."enum_res_hero_graphic_variant";
  DROP TYPE "public"."enum_res_hero_graphic_tone";
  DROP TYPE "public"."enum_res_hero_graphic_motion";
  DROP TYPE "public"."enum_res_hero_graphic_intensity";
  DROP TYPE "public"."enum_feat_show_cards_scene";
  DROP TYPE "public"."enum_feat_show_cards_link_type";
  DROP TYPE "public"."enum_feat_show_graphic_variant";
  DROP TYPE "public"."enum_feat_show_graphic_tone";
  DROP TYPE "public"."enum_feat_show_graphic_motion";
  DROP TYPE "public"."enum_feat_show_graphic_intensity";
  DROP TYPE "public"."enum_feat_show_link_type";
  DROP TYPE "public"."enum_feat_show_settings_width";
  DROP TYPE "public"."enum_feat_show_settings_surface";
  DROP TYPE "public"."enum_feat_show_settings_spacing";
  DROP TYPE "public"."enum_gfx_trans_graphic_variant";
  DROP TYPE "public"."enum_gfx_trans_graphic_tone";
  DROP TYPE "public"."enum_gfx_trans_graphic_motion";
  DROP TYPE "public"."enum_gfx_trans_graphic_intensity";
  DROP TYPE "public"."enum_oss_archive_link_type";
  DROP TYPE "public"."enum__hero_v_graphic_variant";
  DROP TYPE "public"."enum__hero_v_graphic_tone";
  DROP TYPE "public"."enum__hero_v_graphic_motion";
  DROP TYPE "public"."enum__hero_v_graphic_intensity";
  DROP TYPE "public"."enum__res_hero_v_graphic_variant";
  DROP TYPE "public"."enum__res_hero_v_graphic_tone";
  DROP TYPE "public"."enum__res_hero_v_graphic_motion";
  DROP TYPE "public"."enum__res_hero_v_graphic_intensity";
  DROP TYPE "public"."enum__feat_show_v_cards_scene";
  DROP TYPE "public"."enum__feat_show_v_cards_link_type";
  DROP TYPE "public"."enum__feat_show_v_graphic_variant";
  DROP TYPE "public"."enum__feat_show_v_graphic_tone";
  DROP TYPE "public"."enum__feat_show_v_graphic_motion";
  DROP TYPE "public"."enum__feat_show_v_graphic_intensity";
  DROP TYPE "public"."enum__feat_show_v_link_type";
  DROP TYPE "public"."enum__feat_show_v_settings_width";
  DROP TYPE "public"."enum__feat_show_v_settings_surface";
  DROP TYPE "public"."enum__feat_show_v_settings_spacing";
  DROP TYPE "public"."enum__gfx_trans_v_graphic_variant";
  DROP TYPE "public"."enum__gfx_trans_v_graphic_tone";
  DROP TYPE "public"."enum__gfx_trans_v_graphic_motion";
  DROP TYPE "public"."enum__gfx_trans_v_graphic_intensity";
  DROP TYPE "public"."enum__oss_v_archive_link_type";
  DROP TYPE "public"."enum_footer_presentation_surface";
  DROP TYPE "public"."enum_footer_presentation_graphic";`)
}
