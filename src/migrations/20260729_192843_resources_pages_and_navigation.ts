import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_res_hero_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_res_hero_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_res_hero_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_res_feat_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_res_feat_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_res_feat_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_res_links_header_icon_placement" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum_res_links_content_width" AS ENUM('wide', 'compact');
  CREATE TYPE "public"."enum_res_links_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_res_links_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_res_links_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__res_hero_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__res_hero_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__res_hero_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__res_feat_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__res_feat_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__res_feat_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__res_links_v_header_icon_placement" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum__res_links_v_content_width" AS ENUM('wide', 'compact');
  CREATE TYPE "public"."enum__res_links_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__res_links_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__res_links_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TABLE "res_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum_res_hero_settings_width" DEFAULT 'content',
    "settings_surface" "enum_res_hero_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_res_hero_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "res_feat_tags" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar
  );

  CREATE TABLE "res_feat_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT true
  );

  CREATE TABLE "res_feat" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "icon_on_light_id" integer,
    "icon_on_dark_id" integer,
    "title" varchar,
    "description" varchar,
    "command" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum_res_feat_settings_width" DEFAULT 'content',
    "settings_surface" "enum_res_feat_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_res_feat_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "res_links_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "icon_on_light_id" integer,
    "icon_on_dark_id" integer,
    "title" varchar,
    "description" varchar,
    "category" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT true,
    "command" varchar
  );

  CREATE TABLE "res_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "header_icon_on_light_id" integer,
    "header_icon_on_dark_id" integer,
    "header_icon_placement" "enum_res_links_header_icon_placement" DEFAULT 'start',
    "content_width" "enum_res_links_content_width" DEFAULT 'wide',
    "show_numbers" boolean DEFAULT true,
    "footer_text_before" varchar,
    "footer_label" varchar,
    "footer_url" varchar,
    "footer_new_tab" boolean DEFAULT false,
    "footer_text_after" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum_res_links_settings_width" DEFAULT 'content',
    "settings_surface" "enum_res_links_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_res_links_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "_res_hero_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum__res_hero_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__res_hero_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__res_hero_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_res_feat_v_tags" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_res_feat_v_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT true,
    "_uuid" varchar
  );

  CREATE TABLE "_res_feat_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "icon_on_light_id" integer,
    "icon_on_dark_id" integer,
    "title" varchar,
    "description" varchar,
    "command" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum__res_feat_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__res_feat_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__res_feat_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_res_links_v_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "icon_on_light_id" integer,
    "icon_on_dark_id" integer,
    "title" varchar,
    "description" varchar,
    "category" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT true,
    "command" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_res_links_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "header_icon_on_light_id" integer,
    "header_icon_on_dark_id" integer,
    "header_icon_placement" "enum__res_links_v_header_icon_placement" DEFAULT 'start',
    "content_width" "enum__res_links_v_content_width" DEFAULT 'wide',
    "show_numbers" boolean DEFAULT true,
    "footer_text_before" varchar,
    "footer_label" varchar,
    "footer_url" varchar,
    "footer_new_tab" boolean DEFAULT false,
    "footer_text_after" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum__res_links_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__res_links_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__res_links_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  ALTER TABLE "navigation_items_children" ADD COLUMN "description" varchar;
  ALTER TABLE "navigation_items" ADD COLUMN "description" varchar;
  ALTER TABLE "res_hero" ADD CONSTRAINT "res_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_feat_tags" ADD CONSTRAINT "res_feat_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."res_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_feat_links" ADD CONSTRAINT "res_feat_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."res_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_feat" ADD CONSTRAINT "res_feat_icon_on_light_id_media_id_fk" FOREIGN KEY ("icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_feat" ADD CONSTRAINT "res_feat_icon_on_dark_id_media_id_fk" FOREIGN KEY ("icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_feat" ADD CONSTRAINT "res_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_links_links" ADD CONSTRAINT "res_links_links_icon_on_light_id_media_id_fk" FOREIGN KEY ("icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_links_links" ADD CONSTRAINT "res_links_links_icon_on_dark_id_media_id_fk" FOREIGN KEY ("icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_links_links" ADD CONSTRAINT "res_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."res_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "res_links" ADD CONSTRAINT "res_links_header_icon_on_light_id_media_id_fk" FOREIGN KEY ("header_icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_links" ADD CONSTRAINT "res_links_header_icon_on_dark_id_media_id_fk" FOREIGN KEY ("header_icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "res_links" ADD CONSTRAINT "res_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_hero_v" ADD CONSTRAINT "_res_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_feat_v_tags" ADD CONSTRAINT "_res_feat_v_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_res_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_feat_v_links" ADD CONSTRAINT "_res_feat_v_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_res_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_feat_v" ADD CONSTRAINT "_res_feat_v_icon_on_light_id_media_id_fk" FOREIGN KEY ("icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_feat_v" ADD CONSTRAINT "_res_feat_v_icon_on_dark_id_media_id_fk" FOREIGN KEY ("icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_feat_v" ADD CONSTRAINT "_res_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_links_v_links" ADD CONSTRAINT "_res_links_v_links_icon_on_light_id_media_id_fk" FOREIGN KEY ("icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_links_v_links" ADD CONSTRAINT "_res_links_v_links_icon_on_dark_id_media_id_fk" FOREIGN KEY ("icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_links_v_links" ADD CONSTRAINT "_res_links_v_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_res_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_res_links_v" ADD CONSTRAINT "_res_links_v_header_icon_on_light_id_media_id_fk" FOREIGN KEY ("header_icon_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_links_v" ADD CONSTRAINT "_res_links_v_header_icon_on_dark_id_media_id_fk" FOREIGN KEY ("header_icon_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_res_links_v" ADD CONSTRAINT "_res_links_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "res_hero_order_idx" ON "res_hero" USING btree ("_order");
  CREATE INDEX "res_hero_parent_id_idx" ON "res_hero" USING btree ("_parent_id");
  CREATE INDEX "res_hero_path_idx" ON "res_hero" USING btree ("_path");
  CREATE INDEX "res_feat_tags_order_idx" ON "res_feat_tags" USING btree ("_order");
  CREATE INDEX "res_feat_tags_parent_id_idx" ON "res_feat_tags" USING btree ("_parent_id");
  CREATE INDEX "res_feat_links_order_idx" ON "res_feat_links" USING btree ("_order");
  CREATE INDEX "res_feat_links_parent_id_idx" ON "res_feat_links" USING btree ("_parent_id");
  CREATE INDEX "res_feat_order_idx" ON "res_feat" USING btree ("_order");
  CREATE INDEX "res_feat_parent_id_idx" ON "res_feat" USING btree ("_parent_id");
  CREATE INDEX "res_feat_path_idx" ON "res_feat" USING btree ("_path");
  CREATE INDEX "res_feat_icon_on_light_idx" ON "res_feat" USING btree ("icon_on_light_id");
  CREATE INDEX "res_feat_icon_on_dark_idx" ON "res_feat" USING btree ("icon_on_dark_id");
  CREATE INDEX "res_links_links_order_idx" ON "res_links_links" USING btree ("_order");
  CREATE INDEX "res_links_links_parent_id_idx" ON "res_links_links" USING btree ("_parent_id");
  CREATE INDEX "res_links_links_icon_on_light_idx" ON "res_links_links" USING btree ("icon_on_light_id");
  CREATE INDEX "res_links_links_icon_on_dark_idx" ON "res_links_links" USING btree ("icon_on_dark_id");
  CREATE INDEX "res_links_order_idx" ON "res_links" USING btree ("_order");
  CREATE INDEX "res_links_parent_id_idx" ON "res_links" USING btree ("_parent_id");
  CREATE INDEX "res_links_path_idx" ON "res_links" USING btree ("_path");
  CREATE INDEX "res_links_header_icon_on_light_idx" ON "res_links" USING btree ("header_icon_on_light_id");
  CREATE INDEX "res_links_header_icon_on_dark_idx" ON "res_links" USING btree ("header_icon_on_dark_id");
  CREATE INDEX "_res_hero_v_order_idx" ON "_res_hero_v" USING btree ("_order");
  CREATE INDEX "_res_hero_v_parent_id_idx" ON "_res_hero_v" USING btree ("_parent_id");
  CREATE INDEX "_res_hero_v_path_idx" ON "_res_hero_v" USING btree ("_path");
  CREATE INDEX "_res_feat_v_tags_order_idx" ON "_res_feat_v_tags" USING btree ("_order");
  CREATE INDEX "_res_feat_v_tags_parent_id_idx" ON "_res_feat_v_tags" USING btree ("_parent_id");
  CREATE INDEX "_res_feat_v_links_order_idx" ON "_res_feat_v_links" USING btree ("_order");
  CREATE INDEX "_res_feat_v_links_parent_id_idx" ON "_res_feat_v_links" USING btree ("_parent_id");
  CREATE INDEX "_res_feat_v_order_idx" ON "_res_feat_v" USING btree ("_order");
  CREATE INDEX "_res_feat_v_parent_id_idx" ON "_res_feat_v" USING btree ("_parent_id");
  CREATE INDEX "_res_feat_v_path_idx" ON "_res_feat_v" USING btree ("_path");
  CREATE INDEX "_res_feat_v_icon_on_light_idx" ON "_res_feat_v" USING btree ("icon_on_light_id");
  CREATE INDEX "_res_feat_v_icon_on_dark_idx" ON "_res_feat_v" USING btree ("icon_on_dark_id");
  CREATE INDEX "_res_links_v_links_order_idx" ON "_res_links_v_links" USING btree ("_order");
  CREATE INDEX "_res_links_v_links_parent_id_idx" ON "_res_links_v_links" USING btree ("_parent_id");
  CREATE INDEX "_res_links_v_links_icon_on_light_idx" ON "_res_links_v_links" USING btree ("icon_on_light_id");
  CREATE INDEX "_res_links_v_links_icon_on_dark_idx" ON "_res_links_v_links" USING btree ("icon_on_dark_id");
  CREATE INDEX "_res_links_v_order_idx" ON "_res_links_v" USING btree ("_order");
  CREATE INDEX "_res_links_v_parent_id_idx" ON "_res_links_v" USING btree ("_parent_id");
  CREATE INDEX "_res_links_v_path_idx" ON "_res_links_v" USING btree ("_path");
  CREATE INDEX "_res_links_v_header_icon_on_light_idx" ON "_res_links_v" USING btree ("header_icon_on_light_id");
  CREATE INDEX "_res_links_v_header_icon_on_dark_idx" ON "_res_links_v" USING btree ("header_icon_on_dark_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "res_hero" CASCADE;
  DROP TABLE "res_feat_tags" CASCADE;
  DROP TABLE "res_feat_links" CASCADE;
  DROP TABLE "res_feat" CASCADE;
  DROP TABLE "res_links_links" CASCADE;
  DROP TABLE "res_links" CASCADE;
  DROP TABLE "_res_hero_v" CASCADE;
  DROP TABLE "_res_feat_v_tags" CASCADE;
  DROP TABLE "_res_feat_v_links" CASCADE;
  DROP TABLE "_res_feat_v" CASCADE;
  DROP TABLE "_res_links_v_links" CASCADE;
  DROP TABLE "_res_links_v" CASCADE;
  ALTER TABLE "navigation_items_children" DROP COLUMN "description";
  ALTER TABLE "navigation_items" DROP COLUMN "description";
  DROP TYPE "public"."enum_res_hero_settings_width";
  DROP TYPE "public"."enum_res_hero_settings_surface";
  DROP TYPE "public"."enum_res_hero_settings_spacing";
  DROP TYPE "public"."enum_res_feat_settings_width";
  DROP TYPE "public"."enum_res_feat_settings_surface";
  DROP TYPE "public"."enum_res_feat_settings_spacing";
  DROP TYPE "public"."enum_res_links_header_icon_placement";
  DROP TYPE "public"."enum_res_links_content_width";
  DROP TYPE "public"."enum_res_links_settings_width";
  DROP TYPE "public"."enum_res_links_settings_surface";
  DROP TYPE "public"."enum_res_links_settings_spacing";
  DROP TYPE "public"."enum__res_hero_v_settings_width";
  DROP TYPE "public"."enum__res_hero_v_settings_surface";
  DROP TYPE "public"."enum__res_hero_v_settings_spacing";
  DROP TYPE "public"."enum__res_feat_v_settings_width";
  DROP TYPE "public"."enum__res_feat_v_settings_surface";
  DROP TYPE "public"."enum__res_feat_v_settings_spacing";
  DROP TYPE "public"."enum__res_links_v_header_icon_placement";
  DROP TYPE "public"."enum__res_links_v_content_width";
  DROP TYPE "public"."enum__res_links_v_settings_width";
  DROP TYPE "public"."enum__res_links_v_settings_surface";
  DROP TYPE "public"."enum__res_links_v_settings_spacing";`)
}
