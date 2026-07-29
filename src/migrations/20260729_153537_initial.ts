import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_hero_actions_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_hero_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_hero_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_hero_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_intro_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_intro_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_intro_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_today_more_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_today_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_today_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_today_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_links_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_links_columns" AS ENUM('one', 'two');
  CREATE TYPE "public"."enum_links_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_links_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_links_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_work_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_work_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_work_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_work_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_projects_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_projects_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_projects_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_projects_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_experience_items_company_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_experience_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_experience_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_experience_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_mac_apps_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_mac_apps_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_mac_apps_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_mac_apps_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_resources_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_resources_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_resources_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_oss_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_oss_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_oss_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_media_block_presentation" AS ENUM('contained', 'wide', 'portrait');
  CREATE TYPE "public"."enum_media_block_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_media_block_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_media_block_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_contact_actions_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_contact_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum_contact_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum_contact_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__hero_v_actions_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__hero_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__hero_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__hero_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__intro_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__intro_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__intro_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__today_v_more_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__today_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__today_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__today_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__links_v_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__links_v_columns" AS ENUM('one', 'two');
  CREATE TYPE "public"."enum__links_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__links_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__links_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__work_v_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__work_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__work_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__work_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__projects_v_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__projects_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__projects_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__projects_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__experience_v_items_company_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__experience_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__experience_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__experience_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__mac_apps_v_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__mac_apps_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__mac_apps_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__mac_apps_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__resources_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__resources_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__resources_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__oss_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__oss_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__oss_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__media_block_v_presentation" AS ENUM('contained', 'wide', 'portrait');
  CREATE TYPE "public"."enum__media_block_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__media_block_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__media_block_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__contact_v_actions_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum__contact_v_settings_width" AS ENUM('narrow', 'content', 'wide');
  CREATE TYPE "public"."enum__contact_v_settings_surface" AS ENUM('default', 'subtle', 'inverse');
  CREATE TYPE "public"."enum__contact_v_settings_spacing" AS ENUM('compact', 'regular', 'generous');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_site_settings_theme_default_theme" AS ENUM('system', 'light', 'dark');
  CREATE TYPE "public"."enum_navigation_items_children_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_navigation_items_link_type" AS ENUM('page', 'custom');
  CREATE TYPE "public"."enum_footer_groups_links_link_type" AS ENUM('page', 'custom');
  CREATE TABLE "users_sessions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "created_at" timestamp(3) with time zone,
    "expires_at" timestamp(3) with time zone NOT NULL
  );

  CREATE TABLE "users" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "email" varchar NOT NULL,
    "reset_password_token" varchar,
    "reset_password_expiration" timestamp(3) with time zone,
    "salt" varchar,
    "hash" varchar,
    "login_attempts" numeric DEFAULT 0,
    "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "media" (
    "id" serial PRIMARY KEY NOT NULL,
    "alt" varchar NOT NULL,
    "caption" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "url" varchar,
    "thumbnail_u_r_l" varchar,
    "filename" varchar,
    "mime_type" varchar,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric,
    "sizes_thumbnail_url" varchar,
    "sizes_thumbnail_width" numeric,
    "sizes_thumbnail_height" numeric,
    "sizes_thumbnail_mime_type" varchar,
    "sizes_thumbnail_filesize" numeric,
    "sizes_thumbnail_filename" varchar,
    "sizes_content_url" varchar,
    "sizes_content_width" numeric,
    "sizes_content_height" numeric,
    "sizes_content_mime_type" varchar,
    "sizes_content_filesize" numeric,
    "sizes_content_filename" varchar
  );

  CREATE TABLE "hero_actions" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_hero_actions_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "headline" varchar,
    "body" jsonb,
    "show_identity" boolean DEFAULT true,
    "settings_anchor" varchar,
    "settings_width" "enum_hero_settings_width" DEFAULT 'content',
    "settings_surface" "enum_hero_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_hero_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "content" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum_intro_settings_width" DEFAULT 'content',
    "settings_surface" "enum_intro_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_intro_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "today" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Today',
    "content" jsonb,
    "more_link_type" "enum_today_more_link_type" DEFAULT 'custom',
    "more_link_label" varchar,
    "more_link_page_id" integer,
    "more_link_url" varchar,
    "more_link_new_tab" boolean DEFAULT false,
    "settings_anchor" varchar,
    "settings_width" "enum_today_settings_width" DEFAULT 'content',
    "settings_surface" "enum_today_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_today_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "links_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_links_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "description" varchar
  );

  CREATE TABLE "links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "introduction" jsonb,
    "columns" "enum_links_columns" DEFAULT 'one',
    "settings_anchor" varchar,
    "settings_width" "enum_links_settings_width" DEFAULT 'content',
    "settings_surface" "enum_links_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_links_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "work_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "summary" varchar,
    "media_id" integer,
    "meta" varchar,
    "link_type" "enum_work_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "work" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Selected work',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum_work_settings_width" DEFAULT 'content',
    "settings_surface" "enum_work_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_work_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "projects_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "type" varchar,
    "summary" varchar,
    "link_type" "enum_projects_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "projects" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum_projects_settings_width" DEFAULT 'content',
    "settings_surface" "enum_projects_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_projects_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "experience_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "role" varchar,
    "company" varchar,
    "period" varchar,
    "summary" jsonb,
    "company_link_type" "enum_experience_items_company_link_type" DEFAULT 'custom',
    "company_link_label" varchar,
    "company_link_page_id" integer,
    "company_link_url" varchar,
    "company_link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "experience" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Experience',
    "settings_anchor" varchar,
    "settings_width" "enum_experience_settings_width" DEFAULT 'content',
    "settings_surface" "enum_experience_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_experience_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "mac_apps_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "name" varchar,
    "tagline" varchar,
    "icon_id" integer,
    "link_type" "enum_mac_apps_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "mac_apps" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'macOS applications',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum_mac_apps_settings_width" DEFAULT 'content',
    "settings_surface" "enum_mac_apps_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_mac_apps_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "resources_items_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT false
  );

  CREATE TABLE "resources_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "name" varchar,
    "description" varchar
  );

  CREATE TABLE "resources" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Resources',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum_resources_settings_width" DEFAULT 'content',
    "settings_surface" "enum_resources_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_resources_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "oss_items_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT false
  );

  CREATE TABLE "oss_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "name" varchar,
    "summary" varchar
  );

  CREATE TABLE "oss" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Open source',
    "settings_anchor" varchar,
    "settings_width" "enum_oss_settings_width" DEFAULT 'content',
    "settings_surface" "enum_oss_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_oss_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "media_block" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "media_id" integer,
    "caption" varchar,
    "presentation" "enum_media_block_presentation" DEFAULT 'contained',
    "settings_anchor" varchar,
    "settings_width" "enum_media_block_settings_width" DEFAULT 'content',
    "settings_surface" "enum_media_block_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_media_block_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "contact_actions" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_contact_actions_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "contact" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "content" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum_contact_settings_width" DEFAULT 'content',
    "settings_surface" "enum_contact_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum_contact_settings_spacing" DEFAULT 'regular',
    "block_name" varchar
  );

  CREATE TABLE "pages" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "slug" varchar,
    "is_home" boolean DEFAULT false,
    "meta_title" varchar,
    "meta_description" varchar,
    "meta_image_id" integer,
    "meta_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_pages_status" DEFAULT 'draft'
  );

  CREATE TABLE "_hero_v_actions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "link_type" "enum__hero_v_actions_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_hero_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "headline" varchar,
    "body" jsonb,
    "show_identity" boolean DEFAULT true,
    "settings_anchor" varchar,
    "settings_width" "enum__hero_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__hero_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__hero_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_intro_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "content" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum__intro_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__intro_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__intro_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_today_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Today',
    "content" jsonb,
    "more_link_type" "enum__today_v_more_link_type" DEFAULT 'custom',
    "more_link_label" varchar,
    "more_link_page_id" integer,
    "more_link_url" varchar,
    "more_link_new_tab" boolean DEFAULT false,
    "settings_anchor" varchar,
    "settings_width" "enum__today_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__today_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__today_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_links_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "link_type" "enum__links_v_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "description" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_links_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "introduction" jsonb,
    "columns" "enum__links_v_columns" DEFAULT 'one',
    "settings_anchor" varchar,
    "settings_width" "enum__links_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__links_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__links_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_work_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "summary" varchar,
    "media_id" integer,
    "meta" varchar,
    "link_type" "enum__work_v_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_work_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Selected work',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum__work_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__work_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__work_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_projects_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "type" varchar,
    "summary" varchar,
    "link_type" "enum__projects_v_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_projects_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "settings_anchor" varchar,
    "settings_width" "enum__projects_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__projects_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__projects_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_experience_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "role" varchar,
    "company" varchar,
    "period" varchar,
    "summary" jsonb,
    "company_link_type" "enum__experience_v_items_company_link_type" DEFAULT 'custom',
    "company_link_label" varchar,
    "company_link_page_id" integer,
    "company_link_url" varchar,
    "company_link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_experience_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Experience',
    "settings_anchor" varchar,
    "settings_width" "enum__experience_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__experience_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__experience_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_mac_apps_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "tagline" varchar,
    "icon_id" integer,
    "link_type" "enum__mac_apps_v_items_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_mac_apps_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'macOS applications',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum__mac_apps_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__mac_apps_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__mac_apps_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_resources_v_items_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_resources_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "description" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_resources_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Resources',
    "introduction" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum__resources_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__resources_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__resources_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_oss_v_items_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_oss_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "summary" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_oss_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar DEFAULT 'Open source',
    "settings_anchor" varchar,
    "settings_width" "enum__oss_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__oss_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__oss_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_media_block_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "media_id" integer,
    "caption" varchar,
    "presentation" "enum__media_block_v_presentation" DEFAULT 'contained',
    "settings_anchor" varchar,
    "settings_width" "enum__media_block_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__media_block_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__media_block_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_contact_v_actions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "link_type" "enum__contact_v_actions_link_type" DEFAULT 'custom',
    "link_label" varchar,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_contact_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "content" jsonb,
    "settings_anchor" varchar,
    "settings_width" "enum__contact_v_settings_width" DEFAULT 'content',
    "settings_surface" "enum__contact_v_settings_surface" DEFAULT 'default',
    "settings_spacing" "enum__contact_v_settings_spacing" DEFAULT 'regular',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar,
    "version_slug" varchar,
    "version_is_home" boolean DEFAULT false,
    "version_meta_title" varchar,
    "version_meta_description" varchar,
    "version_meta_image_id" integer,
    "version_meta_no_index" boolean DEFAULT false,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__pages_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean,
    "autosave" boolean
  );

  CREATE TABLE "payload_kv" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar NOT NULL,
    "data" jsonb NOT NULL
  );

  CREATE TABLE "payload_jobs_log" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "executed_at" timestamp(3) with time zone NOT NULL,
    "completed_at" timestamp(3) with time zone NOT NULL,
    "task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
    "task_i_d" varchar NOT NULL,
    "input" jsonb,
    "output" jsonb,
    "state" "enum_payload_jobs_log_state" NOT NULL,
    "error" jsonb
  );

  CREATE TABLE "payload_jobs" (
    "id" serial PRIMARY KEY NOT NULL,
    "input" jsonb,
    "completed_at" timestamp(3) with time zone,
    "total_tried" numeric DEFAULT 0,
    "has_error" boolean DEFAULT false,
    "error" jsonb,
    "task_slug" "enum_payload_jobs_task_slug",
    "queue" varchar DEFAULT 'default',
    "wait_until" timestamp(3) with time zone,
    "processing" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents" (
    "id" serial PRIMARY KEY NOT NULL,
    "global_slug" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "users_id" integer,
    "media_id" integer,
    "pages_id" integer
  );

  CREATE TABLE "payload_preferences" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "value" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_preferences_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "users_id" integer
  );

  CREATE TABLE "payload_migrations" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "batch" numeric,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "site_settings_identity_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "url" varchar NOT NULL,
    "new_tab" boolean DEFAULT false
  );

  CREATE TABLE "site_settings" (
    "id" serial PRIMARY KEY NOT NULL,
    "site_name" varchar DEFAULT 'Stian Larsen' NOT NULL,
    "identity_name" varchar NOT NULL,
    "identity_working_title" varchar NOT NULL,
    "identity_location" varchar,
    "identity_portrait_id" integer,
    "theme_default_theme" "enum_site_settings_theme_default_theme" DEFAULT 'system',
    "theme_allow_switching" boolean DEFAULT true,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "navigation_items_children" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_navigation_items_children_link_type" DEFAULT 'custom' NOT NULL,
    "link_label" varchar NOT NULL,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "navigation_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_navigation_items_link_type" DEFAULT 'custom' NOT NULL,
    "link_label" varchar NOT NULL,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "navigation" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "footer_groups_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "link_type" "enum_footer_groups_links_link_type" DEFAULT 'custom' NOT NULL,
    "link_label" varchar NOT NULL,
    "link_page_id" integer,
    "link_url" varchar,
    "link_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "footer_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL
  );

  CREATE TABLE "footer" (
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "introduction" varchar,
    "legal_text" varchar,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hero_actions" ADD CONSTRAINT "hero_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hero_actions" ADD CONSTRAINT "hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hero" ADD CONSTRAINT "hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "intro" ADD CONSTRAINT "intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "today" ADD CONSTRAINT "today_more_link_page_id_pages_id_fk" FOREIGN KEY ("more_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "today" ADD CONSTRAINT "today_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "links_items" ADD CONSTRAINT "links_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "links_items" ADD CONSTRAINT "links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "links" ADD CONSTRAINT "links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "work_items" ADD CONSTRAINT "work_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_items" ADD CONSTRAINT "work_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_items" ADD CONSTRAINT "work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "work" ADD CONSTRAINT "work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_items" ADD CONSTRAINT "projects_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_items" ADD CONSTRAINT "projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience_items" ADD CONSTRAINT "experience_items_company_link_page_id_pages_id_fk" FOREIGN KEY ("company_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experience_items" ADD CONSTRAINT "experience_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience" ADD CONSTRAINT "experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mac_apps_items" ADD CONSTRAINT "mac_apps_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "mac_apps_items" ADD CONSTRAINT "mac_apps_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "mac_apps_items" ADD CONSTRAINT "mac_apps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mac_apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mac_apps" ADD CONSTRAINT "mac_apps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_items_links" ADD CONSTRAINT "resources_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_items" ADD CONSTRAINT "resources_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "oss_items_links" ADD CONSTRAINT "oss_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."oss_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "oss_items" ADD CONSTRAINT "oss_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."oss"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "oss" ADD CONSTRAINT "oss_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_block" ADD CONSTRAINT "media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_block" ADD CONSTRAINT "media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_actions" ADD CONSTRAINT "contact_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_actions" ADD CONSTRAINT "contact_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact" ADD CONSTRAINT "contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hero_v_actions" ADD CONSTRAINT "_hero_v_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hero_v_actions" ADD CONSTRAINT "_hero_v_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hero_v" ADD CONSTRAINT "_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_intro_v" ADD CONSTRAINT "_intro_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_today_v" ADD CONSTRAINT "_today_v_more_link_page_id_pages_id_fk" FOREIGN KEY ("more_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_today_v" ADD CONSTRAINT "_today_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v_items" ADD CONSTRAINT "_links_v_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_links_v_items" ADD CONSTRAINT "_links_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v" ADD CONSTRAINT "_links_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_work_v_items" ADD CONSTRAINT "_work_v_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_work_v_items" ADD CONSTRAINT "_work_v_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_work_v_items" ADD CONSTRAINT "_work_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_work_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_work_v" ADD CONSTRAINT "_work_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_items" ADD CONSTRAINT "_projects_v_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_items" ADD CONSTRAINT "_projects_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_v_items" ADD CONSTRAINT "_experience_v_items_company_link_page_id_pages_id_fk" FOREIGN KEY ("company_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_v_items" ADD CONSTRAINT "_experience_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_experience_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_v" ADD CONSTRAINT "_experience_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mac_apps_v_items" ADD CONSTRAINT "_mac_apps_v_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_mac_apps_v_items" ADD CONSTRAINT "_mac_apps_v_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_mac_apps_v_items" ADD CONSTRAINT "_mac_apps_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mac_apps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mac_apps_v" ADD CONSTRAINT "_mac_apps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resources_v_items_links" ADD CONSTRAINT "_resources_v_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resources_v_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resources_v_items" ADD CONSTRAINT "_resources_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resources_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resources_v" ADD CONSTRAINT "_resources_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_oss_v_items_links" ADD CONSTRAINT "_oss_v_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_oss_v_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_oss_v_items" ADD CONSTRAINT "_oss_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_oss_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_oss_v" ADD CONSTRAINT "_oss_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_block_v" ADD CONSTRAINT "_media_block_v_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_block_v" ADD CONSTRAINT "_media_block_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_actions" ADD CONSTRAINT "_contact_v_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_v_actions" ADD CONSTRAINT "_contact_v_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v" ADD CONSTRAINT "_contact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_identity_links" ADD CONSTRAINT "site_settings_identity_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_identity_portrait_id_media_id_fk" FOREIGN KEY ("identity_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_groups_links" ADD CONSTRAINT "footer_groups_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_groups_links" ADD CONSTRAINT "footer_groups_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_groups" ADD CONSTRAINT "footer_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_content_sizes_content_filename_idx" ON "media" USING btree ("sizes_content_filename");
  CREATE INDEX "hero_actions_order_idx" ON "hero_actions" USING btree ("_order");
  CREATE INDEX "hero_actions_parent_id_idx" ON "hero_actions" USING btree ("_parent_id");
  CREATE INDEX "hero_actions_link_link_page_idx" ON "hero_actions" USING btree ("link_page_id");
  CREATE INDEX "hero_order_idx" ON "hero" USING btree ("_order");
  CREATE INDEX "hero_parent_id_idx" ON "hero" USING btree ("_parent_id");
  CREATE INDEX "hero_path_idx" ON "hero" USING btree ("_path");
  CREATE INDEX "intro_order_idx" ON "intro" USING btree ("_order");
  CREATE INDEX "intro_parent_id_idx" ON "intro" USING btree ("_parent_id");
  CREATE INDEX "intro_path_idx" ON "intro" USING btree ("_path");
  CREATE INDEX "today_order_idx" ON "today" USING btree ("_order");
  CREATE INDEX "today_parent_id_idx" ON "today" USING btree ("_parent_id");
  CREATE INDEX "today_path_idx" ON "today" USING btree ("_path");
  CREATE INDEX "today_more_link_more_link_page_idx" ON "today" USING btree ("more_link_page_id");
  CREATE INDEX "links_items_order_idx" ON "links_items" USING btree ("_order");
  CREATE INDEX "links_items_parent_id_idx" ON "links_items" USING btree ("_parent_id");
  CREATE INDEX "links_items_link_link_page_idx" ON "links_items" USING btree ("link_page_id");
  CREATE INDEX "links_order_idx" ON "links" USING btree ("_order");
  CREATE INDEX "links_parent_id_idx" ON "links" USING btree ("_parent_id");
  CREATE INDEX "links_path_idx" ON "links" USING btree ("_path");
  CREATE INDEX "work_items_order_idx" ON "work_items" USING btree ("_order");
  CREATE INDEX "work_items_parent_id_idx" ON "work_items" USING btree ("_parent_id");
  CREATE INDEX "work_items_media_idx" ON "work_items" USING btree ("media_id");
  CREATE INDEX "work_items_link_link_page_idx" ON "work_items" USING btree ("link_page_id");
  CREATE INDEX "work_order_idx" ON "work" USING btree ("_order");
  CREATE INDEX "work_parent_id_idx" ON "work" USING btree ("_parent_id");
  CREATE INDEX "work_path_idx" ON "work" USING btree ("_path");
  CREATE INDEX "projects_items_order_idx" ON "projects_items" USING btree ("_order");
  CREATE INDEX "projects_items_parent_id_idx" ON "projects_items" USING btree ("_parent_id");
  CREATE INDEX "projects_items_link_link_page_idx" ON "projects_items" USING btree ("link_page_id");
  CREATE INDEX "projects_order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "projects_parent_id_idx" ON "projects" USING btree ("_parent_id");
  CREATE INDEX "projects_path_idx" ON "projects" USING btree ("_path");
  CREATE INDEX "experience_items_order_idx" ON "experience_items" USING btree ("_order");
  CREATE INDEX "experience_items_parent_id_idx" ON "experience_items" USING btree ("_parent_id");
  CREATE INDEX "experience_items_company_link_company_link_page_idx" ON "experience_items" USING btree ("company_link_page_id");
  CREATE INDEX "experience_order_idx" ON "experience" USING btree ("_order");
  CREATE INDEX "experience_parent_id_idx" ON "experience" USING btree ("_parent_id");
  CREATE INDEX "experience_path_idx" ON "experience" USING btree ("_path");
  CREATE INDEX "mac_apps_items_order_idx" ON "mac_apps_items" USING btree ("_order");
  CREATE INDEX "mac_apps_items_parent_id_idx" ON "mac_apps_items" USING btree ("_parent_id");
  CREATE INDEX "mac_apps_items_icon_idx" ON "mac_apps_items" USING btree ("icon_id");
  CREATE INDEX "mac_apps_items_link_link_page_idx" ON "mac_apps_items" USING btree ("link_page_id");
  CREATE INDEX "mac_apps_order_idx" ON "mac_apps" USING btree ("_order");
  CREATE INDEX "mac_apps_parent_id_idx" ON "mac_apps" USING btree ("_parent_id");
  CREATE INDEX "mac_apps_path_idx" ON "mac_apps" USING btree ("_path");
  CREATE INDEX "resources_items_links_order_idx" ON "resources_items_links" USING btree ("_order");
  CREATE INDEX "resources_items_links_parent_id_idx" ON "resources_items_links" USING btree ("_parent_id");
  CREATE INDEX "resources_items_order_idx" ON "resources_items" USING btree ("_order");
  CREATE INDEX "resources_items_parent_id_idx" ON "resources_items" USING btree ("_parent_id");
  CREATE INDEX "resources_order_idx" ON "resources" USING btree ("_order");
  CREATE INDEX "resources_parent_id_idx" ON "resources" USING btree ("_parent_id");
  CREATE INDEX "resources_path_idx" ON "resources" USING btree ("_path");
  CREATE INDEX "oss_items_links_order_idx" ON "oss_items_links" USING btree ("_order");
  CREATE INDEX "oss_items_links_parent_id_idx" ON "oss_items_links" USING btree ("_parent_id");
  CREATE INDEX "oss_items_order_idx" ON "oss_items" USING btree ("_order");
  CREATE INDEX "oss_items_parent_id_idx" ON "oss_items" USING btree ("_parent_id");
  CREATE INDEX "oss_order_idx" ON "oss" USING btree ("_order");
  CREATE INDEX "oss_parent_id_idx" ON "oss" USING btree ("_parent_id");
  CREATE INDEX "oss_path_idx" ON "oss" USING btree ("_path");
  CREATE INDEX "media_block_order_idx" ON "media_block" USING btree ("_order");
  CREATE INDEX "media_block_parent_id_idx" ON "media_block" USING btree ("_parent_id");
  CREATE INDEX "media_block_path_idx" ON "media_block" USING btree ("_path");
  CREATE INDEX "media_block_media_idx" ON "media_block" USING btree ("media_id");
  CREATE INDEX "contact_actions_order_idx" ON "contact_actions" USING btree ("_order");
  CREATE INDEX "contact_actions_parent_id_idx" ON "contact_actions" USING btree ("_parent_id");
  CREATE INDEX "contact_actions_link_link_page_idx" ON "contact_actions" USING btree ("link_page_id");
  CREATE INDEX "contact_order_idx" ON "contact" USING btree ("_order");
  CREATE INDEX "contact_parent_id_idx" ON "contact" USING btree ("_parent_id");
  CREATE INDEX "contact_path_idx" ON "contact" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_is_home_idx" ON "pages" USING btree ("is_home");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_hero_v_actions_order_idx" ON "_hero_v_actions" USING btree ("_order");
  CREATE INDEX "_hero_v_actions_parent_id_idx" ON "_hero_v_actions" USING btree ("_parent_id");
  CREATE INDEX "_hero_v_actions_link_link_page_idx" ON "_hero_v_actions" USING btree ("link_page_id");
  CREATE INDEX "_hero_v_order_idx" ON "_hero_v" USING btree ("_order");
  CREATE INDEX "_hero_v_parent_id_idx" ON "_hero_v" USING btree ("_parent_id");
  CREATE INDEX "_hero_v_path_idx" ON "_hero_v" USING btree ("_path");
  CREATE INDEX "_intro_v_order_idx" ON "_intro_v" USING btree ("_order");
  CREATE INDEX "_intro_v_parent_id_idx" ON "_intro_v" USING btree ("_parent_id");
  CREATE INDEX "_intro_v_path_idx" ON "_intro_v" USING btree ("_path");
  CREATE INDEX "_today_v_order_idx" ON "_today_v" USING btree ("_order");
  CREATE INDEX "_today_v_parent_id_idx" ON "_today_v" USING btree ("_parent_id");
  CREATE INDEX "_today_v_path_idx" ON "_today_v" USING btree ("_path");
  CREATE INDEX "_today_v_more_link_more_link_page_idx" ON "_today_v" USING btree ("more_link_page_id");
  CREATE INDEX "_links_v_items_order_idx" ON "_links_v_items" USING btree ("_order");
  CREATE INDEX "_links_v_items_parent_id_idx" ON "_links_v_items" USING btree ("_parent_id");
  CREATE INDEX "_links_v_items_link_link_page_idx" ON "_links_v_items" USING btree ("link_page_id");
  CREATE INDEX "_links_v_order_idx" ON "_links_v" USING btree ("_order");
  CREATE INDEX "_links_v_parent_id_idx" ON "_links_v" USING btree ("_parent_id");
  CREATE INDEX "_links_v_path_idx" ON "_links_v" USING btree ("_path");
  CREATE INDEX "_work_v_items_order_idx" ON "_work_v_items" USING btree ("_order");
  CREATE INDEX "_work_v_items_parent_id_idx" ON "_work_v_items" USING btree ("_parent_id");
  CREATE INDEX "_work_v_items_media_idx" ON "_work_v_items" USING btree ("media_id");
  CREATE INDEX "_work_v_items_link_link_page_idx" ON "_work_v_items" USING btree ("link_page_id");
  CREATE INDEX "_work_v_order_idx" ON "_work_v" USING btree ("_order");
  CREATE INDEX "_work_v_parent_id_idx" ON "_work_v" USING btree ("_parent_id");
  CREATE INDEX "_work_v_path_idx" ON "_work_v" USING btree ("_path");
  CREATE INDEX "_projects_v_items_order_idx" ON "_projects_v_items" USING btree ("_order");
  CREATE INDEX "_projects_v_items_parent_id_idx" ON "_projects_v_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_items_link_link_page_idx" ON "_projects_v_items" USING btree ("link_page_id");
  CREATE INDEX "_projects_v_order_idx" ON "_projects_v" USING btree ("_order");
  CREATE INDEX "_projects_v_parent_id_idx" ON "_projects_v" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_path_idx" ON "_projects_v" USING btree ("_path");
  CREATE INDEX "_experience_v_items_order_idx" ON "_experience_v_items" USING btree ("_order");
  CREATE INDEX "_experience_v_items_parent_id_idx" ON "_experience_v_items" USING btree ("_parent_id");
  CREATE INDEX "_experience_v_items_company_link_company_link_page_idx" ON "_experience_v_items" USING btree ("company_link_page_id");
  CREATE INDEX "_experience_v_order_idx" ON "_experience_v" USING btree ("_order");
  CREATE INDEX "_experience_v_parent_id_idx" ON "_experience_v" USING btree ("_parent_id");
  CREATE INDEX "_experience_v_path_idx" ON "_experience_v" USING btree ("_path");
  CREATE INDEX "_mac_apps_v_items_order_idx" ON "_mac_apps_v_items" USING btree ("_order");
  CREATE INDEX "_mac_apps_v_items_parent_id_idx" ON "_mac_apps_v_items" USING btree ("_parent_id");
  CREATE INDEX "_mac_apps_v_items_icon_idx" ON "_mac_apps_v_items" USING btree ("icon_id");
  CREATE INDEX "_mac_apps_v_items_link_link_page_idx" ON "_mac_apps_v_items" USING btree ("link_page_id");
  CREATE INDEX "_mac_apps_v_order_idx" ON "_mac_apps_v" USING btree ("_order");
  CREATE INDEX "_mac_apps_v_parent_id_idx" ON "_mac_apps_v" USING btree ("_parent_id");
  CREATE INDEX "_mac_apps_v_path_idx" ON "_mac_apps_v" USING btree ("_path");
  CREATE INDEX "_resources_v_items_links_order_idx" ON "_resources_v_items_links" USING btree ("_order");
  CREATE INDEX "_resources_v_items_links_parent_id_idx" ON "_resources_v_items_links" USING btree ("_parent_id");
  CREATE INDEX "_resources_v_items_order_idx" ON "_resources_v_items" USING btree ("_order");
  CREATE INDEX "_resources_v_items_parent_id_idx" ON "_resources_v_items" USING btree ("_parent_id");
  CREATE INDEX "_resources_v_order_idx" ON "_resources_v" USING btree ("_order");
  CREATE INDEX "_resources_v_parent_id_idx" ON "_resources_v" USING btree ("_parent_id");
  CREATE INDEX "_resources_v_path_idx" ON "_resources_v" USING btree ("_path");
  CREATE INDEX "_oss_v_items_links_order_idx" ON "_oss_v_items_links" USING btree ("_order");
  CREATE INDEX "_oss_v_items_links_parent_id_idx" ON "_oss_v_items_links" USING btree ("_parent_id");
  CREATE INDEX "_oss_v_items_order_idx" ON "_oss_v_items" USING btree ("_order");
  CREATE INDEX "_oss_v_items_parent_id_idx" ON "_oss_v_items" USING btree ("_parent_id");
  CREATE INDEX "_oss_v_order_idx" ON "_oss_v" USING btree ("_order");
  CREATE INDEX "_oss_v_parent_id_idx" ON "_oss_v" USING btree ("_parent_id");
  CREATE INDEX "_oss_v_path_idx" ON "_oss_v" USING btree ("_path");
  CREATE INDEX "_media_block_v_order_idx" ON "_media_block_v" USING btree ("_order");
  CREATE INDEX "_media_block_v_parent_id_idx" ON "_media_block_v" USING btree ("_parent_id");
  CREATE INDEX "_media_block_v_path_idx" ON "_media_block_v" USING btree ("_path");
  CREATE INDEX "_media_block_v_media_idx" ON "_media_block_v" USING btree ("media_id");
  CREATE INDEX "_contact_v_actions_order_idx" ON "_contact_v_actions" USING btree ("_order");
  CREATE INDEX "_contact_v_actions_parent_id_idx" ON "_contact_v_actions" USING btree ("_parent_id");
  CREATE INDEX "_contact_v_actions_link_link_page_idx" ON "_contact_v_actions" USING btree ("link_page_id");
  CREATE INDEX "_contact_v_order_idx" ON "_contact_v" USING btree ("_order");
  CREATE INDEX "_contact_v_parent_id_idx" ON "_contact_v" USING btree ("_parent_id");
  CREATE INDEX "_contact_v_path_idx" ON "_contact_v" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_is_home_idx" ON "_pages_v" USING btree ("version_is_home");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_identity_links_order_idx" ON "site_settings_identity_links" USING btree ("_order");
  CREATE INDEX "site_settings_identity_links_parent_id_idx" ON "site_settings_identity_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_identity_identity_portrait_idx" ON "site_settings" USING btree ("identity_portrait_id");
  CREATE INDEX "navigation_items_children_order_idx" ON "navigation_items_children" USING btree ("_order");
  CREATE INDEX "navigation_items_children_parent_id_idx" ON "navigation_items_children" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_children_link_link_page_idx" ON "navigation_items_children" USING btree ("link_page_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_link_link_page_idx" ON "navigation_items" USING btree ("link_page_id");
  CREATE INDEX "footer_groups_links_order_idx" ON "footer_groups_links" USING btree ("_order");
  CREATE INDEX "footer_groups_links_parent_id_idx" ON "footer_groups_links" USING btree ("_parent_id");
  CREATE INDEX "footer_groups_links_link_link_page_idx" ON "footer_groups_links" USING btree ("link_page_id");
  CREATE INDEX "footer_groups_order_idx" ON "footer_groups" USING btree ("_order");
  CREATE INDEX "footer_groups_parent_id_idx" ON "footer_groups" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "hero_actions" CASCADE;
  DROP TABLE "hero" CASCADE;
  DROP TABLE "intro" CASCADE;
  DROP TABLE "today" CASCADE;
  DROP TABLE "links_items" CASCADE;
  DROP TABLE "links" CASCADE;
  DROP TABLE "work_items" CASCADE;
  DROP TABLE "work" CASCADE;
  DROP TABLE "projects_items" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "experience_items" CASCADE;
  DROP TABLE "experience" CASCADE;
  DROP TABLE "mac_apps_items" CASCADE;
  DROP TABLE "mac_apps" CASCADE;
  DROP TABLE "resources_items_links" CASCADE;
  DROP TABLE "resources_items" CASCADE;
  DROP TABLE "resources" CASCADE;
  DROP TABLE "oss_items_links" CASCADE;
  DROP TABLE "oss_items" CASCADE;
  DROP TABLE "oss" CASCADE;
  DROP TABLE "media_block" CASCADE;
  DROP TABLE "contact_actions" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_hero_v_actions" CASCADE;
  DROP TABLE "_hero_v" CASCADE;
  DROP TABLE "_intro_v" CASCADE;
  DROP TABLE "_today_v" CASCADE;
  DROP TABLE "_links_v_items" CASCADE;
  DROP TABLE "_links_v" CASCADE;
  DROP TABLE "_work_v_items" CASCADE;
  DROP TABLE "_work_v" CASCADE;
  DROP TABLE "_projects_v_items" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_experience_v_items" CASCADE;
  DROP TABLE "_experience_v" CASCADE;
  DROP TABLE "_mac_apps_v_items" CASCADE;
  DROP TABLE "_mac_apps_v" CASCADE;
  DROP TABLE "_resources_v_items_links" CASCADE;
  DROP TABLE "_resources_v_items" CASCADE;
  DROP TABLE "_resources_v" CASCADE;
  DROP TABLE "_oss_v_items_links" CASCADE;
  DROP TABLE "_oss_v_items" CASCADE;
  DROP TABLE "_oss_v" CASCADE;
  DROP TABLE "_media_block_v" CASCADE;
  DROP TABLE "_contact_v_actions" CASCADE;
  DROP TABLE "_contact_v" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_identity_links" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "navigation_items_children" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer_groups_links" CASCADE;
  DROP TABLE "footer_groups" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TYPE "public"."enum_hero_actions_link_type";
  DROP TYPE "public"."enum_hero_settings_width";
  DROP TYPE "public"."enum_hero_settings_surface";
  DROP TYPE "public"."enum_hero_settings_spacing";
  DROP TYPE "public"."enum_intro_settings_width";
  DROP TYPE "public"."enum_intro_settings_surface";
  DROP TYPE "public"."enum_intro_settings_spacing";
  DROP TYPE "public"."enum_today_more_link_type";
  DROP TYPE "public"."enum_today_settings_width";
  DROP TYPE "public"."enum_today_settings_surface";
  DROP TYPE "public"."enum_today_settings_spacing";
  DROP TYPE "public"."enum_links_items_link_type";
  DROP TYPE "public"."enum_links_columns";
  DROP TYPE "public"."enum_links_settings_width";
  DROP TYPE "public"."enum_links_settings_surface";
  DROP TYPE "public"."enum_links_settings_spacing";
  DROP TYPE "public"."enum_work_items_link_type";
  DROP TYPE "public"."enum_work_settings_width";
  DROP TYPE "public"."enum_work_settings_surface";
  DROP TYPE "public"."enum_work_settings_spacing";
  DROP TYPE "public"."enum_projects_items_link_type";
  DROP TYPE "public"."enum_projects_settings_width";
  DROP TYPE "public"."enum_projects_settings_surface";
  DROP TYPE "public"."enum_projects_settings_spacing";
  DROP TYPE "public"."enum_experience_items_company_link_type";
  DROP TYPE "public"."enum_experience_settings_width";
  DROP TYPE "public"."enum_experience_settings_surface";
  DROP TYPE "public"."enum_experience_settings_spacing";
  DROP TYPE "public"."enum_mac_apps_items_link_type";
  DROP TYPE "public"."enum_mac_apps_settings_width";
  DROP TYPE "public"."enum_mac_apps_settings_surface";
  DROP TYPE "public"."enum_mac_apps_settings_spacing";
  DROP TYPE "public"."enum_resources_settings_width";
  DROP TYPE "public"."enum_resources_settings_surface";
  DROP TYPE "public"."enum_resources_settings_spacing";
  DROP TYPE "public"."enum_oss_settings_width";
  DROP TYPE "public"."enum_oss_settings_surface";
  DROP TYPE "public"."enum_oss_settings_spacing";
  DROP TYPE "public"."enum_media_block_presentation";
  DROP TYPE "public"."enum_media_block_settings_width";
  DROP TYPE "public"."enum_media_block_settings_surface";
  DROP TYPE "public"."enum_media_block_settings_spacing";
  DROP TYPE "public"."enum_contact_actions_link_type";
  DROP TYPE "public"."enum_contact_settings_width";
  DROP TYPE "public"."enum_contact_settings_surface";
  DROP TYPE "public"."enum_contact_settings_spacing";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__hero_v_actions_link_type";
  DROP TYPE "public"."enum__hero_v_settings_width";
  DROP TYPE "public"."enum__hero_v_settings_surface";
  DROP TYPE "public"."enum__hero_v_settings_spacing";
  DROP TYPE "public"."enum__intro_v_settings_width";
  DROP TYPE "public"."enum__intro_v_settings_surface";
  DROP TYPE "public"."enum__intro_v_settings_spacing";
  DROP TYPE "public"."enum__today_v_more_link_type";
  DROP TYPE "public"."enum__today_v_settings_width";
  DROP TYPE "public"."enum__today_v_settings_surface";
  DROP TYPE "public"."enum__today_v_settings_spacing";
  DROP TYPE "public"."enum__links_v_items_link_type";
  DROP TYPE "public"."enum__links_v_columns";
  DROP TYPE "public"."enum__links_v_settings_width";
  DROP TYPE "public"."enum__links_v_settings_surface";
  DROP TYPE "public"."enum__links_v_settings_spacing";
  DROP TYPE "public"."enum__work_v_items_link_type";
  DROP TYPE "public"."enum__work_v_settings_width";
  DROP TYPE "public"."enum__work_v_settings_surface";
  DROP TYPE "public"."enum__work_v_settings_spacing";
  DROP TYPE "public"."enum__projects_v_items_link_type";
  DROP TYPE "public"."enum__projects_v_settings_width";
  DROP TYPE "public"."enum__projects_v_settings_surface";
  DROP TYPE "public"."enum__projects_v_settings_spacing";
  DROP TYPE "public"."enum__experience_v_items_company_link_type";
  DROP TYPE "public"."enum__experience_v_settings_width";
  DROP TYPE "public"."enum__experience_v_settings_surface";
  DROP TYPE "public"."enum__experience_v_settings_spacing";
  DROP TYPE "public"."enum__mac_apps_v_items_link_type";
  DROP TYPE "public"."enum__mac_apps_v_settings_width";
  DROP TYPE "public"."enum__mac_apps_v_settings_surface";
  DROP TYPE "public"."enum__mac_apps_v_settings_spacing";
  DROP TYPE "public"."enum__resources_v_settings_width";
  DROP TYPE "public"."enum__resources_v_settings_surface";
  DROP TYPE "public"."enum__resources_v_settings_spacing";
  DROP TYPE "public"."enum__oss_v_settings_width";
  DROP TYPE "public"."enum__oss_v_settings_surface";
  DROP TYPE "public"."enum__oss_v_settings_spacing";
  DROP TYPE "public"."enum__media_block_v_presentation";
  DROP TYPE "public"."enum__media_block_v_settings_width";
  DROP TYPE "public"."enum__media_block_v_settings_surface";
  DROP TYPE "public"."enum__media_block_v_settings_spacing";
  DROP TYPE "public"."enum__contact_v_actions_link_type";
  DROP TYPE "public"."enum__contact_v_settings_width";
  DROP TYPE "public"."enum__contact_v_settings_surface";
  DROP TYPE "public"."enum__contact_v_settings_spacing";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_site_settings_theme_default_theme";
  DROP TYPE "public"."enum_navigation_items_children_link_type";
  DROP TYPE "public"."enum_navigation_items_link_type";
  DROP TYPE "public"."enum_footer_groups_links_link_type";`)
}
