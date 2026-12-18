import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_catalog_source" AS ENUM('projects', 'resources', 'featuredProjects', 'featuredResources');
  CREATE TYPE "public"."enum_pages_blocks_catalog_settings_spacing" AS ENUM('default', 'tight');
  CREATE TYPE "public"."enum__pages_v_blocks_catalog_source" AS ENUM('projects', 'resources', 'featuredProjects', 'featuredResources');
  CREATE TYPE "public"."enum__pages_v_blocks_catalog_settings_spacing" AS ENUM('default', 'tight');
  CREATE TYPE "public"."enum_projects_category" AS ENUM('Mac apps', 'Web apps', 'Developer tools');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_category" AS ENUM('Mac apps', 'Web apps', 'Developer tools');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_resources_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__resources_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "pages_blocks_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "source" "enum_pages_blocks_catalog_source" DEFAULT 'projects',
    "heading" varchar,
    "limit" numeric,
    "more_label" varchar,
    "settings_anchor" varchar,
    "settings_spacing" "enum_pages_blocks_catalog_settings_spacing" DEFAULT 'default',
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "source" "enum__pages_v_blocks_catalog_source" DEFAULT 'projects',
    "heading" varchar,
    "limit" numeric,
    "more_label" varchar,
    "settings_anchor" varchar,
    "settings_spacing" "enum__pages_v_blocks_catalog_settings_spacing" DEFAULT 'default',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "projects_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "image_id" integer
  );

  CREATE TABLE "projects_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar
  );

  CREATE TABLE "projects" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "slug" varchar,
    "category" "enum_projects_category",
    "featured" boolean DEFAULT false,
    "position" numeric DEFAULT 100,
    "summary" varchar,
    "tagline" varchar,
    "purpose" varchar,
    "detail" varchar,
    "url" varchar,
    "download" varchar,
    "action" varchar,
    "price" varchar,
    "platform" varchar,
    "spec_label" varchar,
    "spec_value" varchar,
    "logo_image_id" integer,
    "logo_invert_light" boolean DEFAULT false,
    "logo_image_dark_id" integer,
    "logo_invert_dark" boolean DEFAULT false,
    "note" varchar,
    "demo_id" integer,
    "tools_intro" varchar,
    "meta_title" varchar,
    "meta_description" varchar,
    "meta_image_id" integer,
    "meta_application_category" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_projects_status" DEFAULT 'draft'
  );

  CREATE TABLE "_projects_v_version_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_projects_v_version_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_projects_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_name" varchar,
    "version_slug" varchar,
    "version_category" "enum__projects_v_version_category",
    "version_featured" boolean DEFAULT false,
    "version_position" numeric DEFAULT 100,
    "version_summary" varchar,
    "version_tagline" varchar,
    "version_purpose" varchar,
    "version_detail" varchar,
    "version_url" varchar,
    "version_download" varchar,
    "version_action" varchar,
    "version_price" varchar,
    "version_platform" varchar,
    "version_spec_label" varchar,
    "version_spec_value" varchar,
    "version_logo_image_id" integer,
    "version_logo_invert_light" boolean DEFAULT false,
    "version_logo_image_dark_id" integer,
    "version_logo_invert_dark" boolean DEFAULT false,
    "version_note" varchar,
    "version_demo_id" integer,
    "version_tools_intro" varchar,
    "version_meta_title" varchar,
    "version_meta_description" varchar,
    "version_meta_image_id" integer,
    "version_meta_application_category" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__projects_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean
  );

  CREATE TABLE "resources_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar
  );

  CREATE TABLE "resources" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "kind" varchar,
    "description" varchar,
    "url" varchar,
    "project_id" integer,
    "open_source" boolean,
    "featured" boolean DEFAULT false,
    "position" numeric DEFAULT 100,
    "command" varchar,
    "link_label" varchar,
    "logo_image_id" integer,
    "logo_invert_light" boolean DEFAULT false,
    "logo_image_dark_id" integer,
    "logo_invert_dark" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_resources_status" DEFAULT 'draft'
  );

  CREATE TABLE "_resources_v_version_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_resources_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar,
    "version_kind" varchar,
    "version_description" varchar,
    "version_url" varchar,
    "version_project_id" integer,
    "version_open_source" boolean,
    "version_featured" boolean DEFAULT false,
    "version_position" numeric DEFAULT 100,
    "version_command" varchar,
    "version_link_label" varchar,
    "version_logo_image_id" integer,
    "version_logo_invert_light" boolean DEFAULT false,
    "version_logo_image_dark_id" integer,
    "version_logo_invert_dark" boolean DEFAULT false,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__resources_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "resources_id" integer;
  ALTER TABLE "pages_blocks_catalog" ADD CONSTRAINT "pages_blocks_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalog" ADD CONSTRAINT "_pages_v_blocks_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_links" ADD CONSTRAINT "projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_logo_image_dark_id_media_id_fk" FOREIGN KEY ("logo_image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_demo_id_media_id_fk" FOREIGN KEY ("demo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_links" ADD CONSTRAINT "_projects_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_logo_image_id_media_id_fk" FOREIGN KEY ("version_logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_logo_image_dark_id_media_id_fk" FOREIGN KEY ("version_logo_image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_demo_id_media_id_fk" FOREIGN KEY ("version_demo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources_links" ADD CONSTRAINT "resources_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_logo_image_dark_id_media_id_fk" FOREIGN KEY ("logo_image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_resources_v_version_links" ADD CONSTRAINT "_resources_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resources_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resources_v" ADD CONSTRAINT "_resources_v_parent_id_resources_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."resources"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_resources_v" ADD CONSTRAINT "_resources_v_version_project_id_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_resources_v" ADD CONSTRAINT "_resources_v_version_logo_image_id_media_id_fk" FOREIGN KEY ("version_logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_resources_v" ADD CONSTRAINT "_resources_v_version_logo_image_dark_id_media_id_fk" FOREIGN KEY ("version_logo_image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_catalog_order_idx" ON "pages_blocks_catalog" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalog_parent_id_idx" ON "pages_blocks_catalog" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalog_path_idx" ON "pages_blocks_catalog" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_catalog_order_idx" ON "_pages_v_blocks_catalog" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalog_parent_id_idx" ON "_pages_v_blocks_catalog" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalog_path_idx" ON "_pages_v_blocks_catalog" USING btree ("_path");
  CREATE INDEX "projects_gallery_order_idx" ON "projects_gallery" USING btree ("_order");
  CREATE INDEX "projects_gallery_parent_id_idx" ON "projects_gallery" USING btree ("_parent_id");
  CREATE INDEX "projects_gallery_image_idx" ON "projects_gallery" USING btree ("image_id");
  CREATE INDEX "projects_links_order_idx" ON "projects_links" USING btree ("_order");
  CREATE INDEX "projects_links_parent_id_idx" ON "projects_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_logo_logo_image_idx" ON "projects" USING btree ("logo_image_id");
  CREATE INDEX "projects_logo_logo_image_dark_idx" ON "projects" USING btree ("logo_image_dark_id");
  CREATE INDEX "projects_demo_idx" ON "projects" USING btree ("demo_id");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects" USING btree ("meta_image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_gallery_order_idx" ON "_projects_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_version_gallery_parent_id_idx" ON "_projects_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_gallery_image_idx" ON "_projects_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_projects_v_version_links_order_idx" ON "_projects_v_version_links" USING btree ("_order");
  CREATE INDEX "_projects_v_version_links_parent_id_idx" ON "_projects_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_logo_version_logo_image_idx" ON "_projects_v" USING btree ("version_logo_image_id");
  CREATE INDEX "_projects_v_version_logo_version_logo_image_dark_idx" ON "_projects_v" USING btree ("version_logo_image_dark_id");
  CREATE INDEX "_projects_v_version_version_demo_idx" ON "_projects_v" USING btree ("version_demo_id");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "resources_links_order_idx" ON "resources_links" USING btree ("_order");
  CREATE INDEX "resources_links_parent_id_idx" ON "resources_links" USING btree ("_parent_id");
  CREATE INDEX "resources_project_idx" ON "resources" USING btree ("project_id");
  CREATE INDEX "resources_logo_logo_image_idx" ON "resources" USING btree ("logo_image_id");
  CREATE INDEX "resources_logo_logo_image_dark_idx" ON "resources" USING btree ("logo_image_dark_id");
  CREATE INDEX "resources_updated_at_idx" ON "resources" USING btree ("updated_at");
  CREATE INDEX "resources_created_at_idx" ON "resources" USING btree ("created_at");
  CREATE INDEX "resources__status_idx" ON "resources" USING btree ("_status");
  CREATE INDEX "_resources_v_version_links_order_idx" ON "_resources_v_version_links" USING btree ("_order");
  CREATE INDEX "_resources_v_version_links_parent_id_idx" ON "_resources_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_resources_v_parent_idx" ON "_resources_v" USING btree ("parent_id");
  CREATE INDEX "_resources_v_version_version_project_idx" ON "_resources_v" USING btree ("version_project_id");
  CREATE INDEX "_resources_v_version_logo_version_logo_image_idx" ON "_resources_v" USING btree ("version_logo_image_id");
  CREATE INDEX "_resources_v_version_logo_version_logo_image_dark_idx" ON "_resources_v" USING btree ("version_logo_image_dark_id");
  CREATE INDEX "_resources_v_version_version_updated_at_idx" ON "_resources_v" USING btree ("version_updated_at");
  CREATE INDEX "_resources_v_version_version_created_at_idx" ON "_resources_v" USING btree ("version_created_at");
  CREATE INDEX "_resources_v_version_version__status_idx" ON "_resources_v" USING btree ("version__status");
  CREATE INDEX "_resources_v_created_at_idx" ON "_resources_v" USING btree ("created_at");
  CREATE INDEX "_resources_v_updated_at_idx" ON "_resources_v" USING btree ("updated_at");
  CREATE INDEX "_resources_v_latest_idx" ON "_resources_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_resources_fk" FOREIGN KEY ("resources_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_resources_id_idx" ON "payload_locked_documents_rels" USING btree ("resources_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_resources_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_resources_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_catalog" CASCADE;
  DROP TABLE "_pages_v_blocks_catalog" CASCADE;
  DROP TABLE "projects_gallery" CASCADE;
  DROP TABLE "projects_links" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_gallery" CASCADE;
  DROP TABLE "_projects_v_version_links" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "resources_links" CASCADE;
  DROP TABLE "resources" CASCADE;
  DROP TABLE "_resources_v_version_links" CASCADE;
  DROP TABLE "_resources_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_resources_fk";

  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_resources_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "resources_id";
  DROP TYPE "public"."enum_pages_blocks_catalog_source";
  DROP TYPE "public"."enum_pages_blocks_catalog_settings_spacing";
  DROP TYPE "public"."enum__pages_v_blocks_catalog_source";
  DROP TYPE "public"."enum__pages_v_blocks_catalog_settings_spacing";
  DROP TYPE "public"."enum_projects_category";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_category";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_resources_status";
  DROP TYPE "public"."enum__resources_v_version_status";`)
}
