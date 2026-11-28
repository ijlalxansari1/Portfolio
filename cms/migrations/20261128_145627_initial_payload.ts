import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(`
   CREATE TYPE "public"."enum_projects_status" AS ENUM('Draft', 'Active', 'Featured');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('Draft', 'Active', 'Featured');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('Draft', 'Published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('Draft', 'Published');
  CREATE TYPE "public"."enum_certifications_status" AS ENUM('Draft', 'Active');
  CREATE TYPE "public"."enum__certifications_v_version_status" AS ENUM('Draft', 'Active');
  CREATE TYPE "public"."enum_demos_status" AS ENUM('Active', 'Maintenance', 'Draft');
  CREATE TYPE "public"."enum__demos_v_version_status" AS ENUM('Active', 'Maintenance', 'Draft');
  CREATE TYPE "public"."enum_services_status" AS ENUM('Published', 'Draft');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('Published', 'Draft');
  CREATE TYPE "public"."enum_service_catalog_status" AS ENUM('Published', 'Draft');
  CREATE TYPE "public"."enum__service_catalog_v_version_status" AS ENUM('Published', 'Draft');
  CREATE TYPE "public"."enum_testimonials_status" AS ENUM('Draft', 'Published');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('Draft', 'Published');
  CREATE TYPE "public"."enum_music_status" AS ENUM('Active', 'Hidden', 'Inactive', 'Draft');
  CREATE TYPE "public"."enum__music_v_version_status" AS ENUM('Active', 'Hidden', 'Inactive', 'Draft');
  CREATE TYPE "public"."enum_cloud_platforms_status" AS ENUM('used', 'exploring');
  CREATE TYPE "public"."enum__cloud_platforms_v_version_status" AS ENUM('used', 'exploring');
  CREATE TYPE "public"."enum_messages_status" AS ENUM('unread', 'read');
  CREATE TABLE "administrators_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "administrators" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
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
  	"focal_y" numeric
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"tag" varchar,
  	"category" varchar,
  	"image" varchar,
  	"image_upload_id" integer,
  	"alt" varchar,
  	"date" varchar,
  	"github_url" varchar,
  	"live_url" varchar,
  	"demo_url" varchar,
  	"link" varchar,
  	"stars" numeric,
  	"status" "enum_projects_status" DEFAULT 'Draft',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_tag" varchar,
  	"version_category" varchar,
  	"version_image" varchar,
  	"version_image_upload_id" integer,
  	"version_alt" varchar,
  	"version_date" varchar,
  	"version_github_url" varchar,
  	"version_live_url" varchar,
  	"version_demo_url" varchar,
  	"version_link" varchar,
  	"version_stars" numeric,
  	"version_status" "enum__projects_v_version_status" DEFAULT 'Draft',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_projects_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "posts_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"author" varchar,
  	"category" varchar,
  	"date" varchar,
  	"read_time" varchar,
  	"image" varchar,
  	"image_upload_id" integer,
  	"excerpt" varchar,
  	"status" "enum_posts_status" DEFAULT 'Draft',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "posts_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_posts_v_version_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_author" varchar,
  	"version_category" varchar,
  	"version_date" varchar,
  	"version_read_time" varchar,
  	"version_image" varchar,
  	"version_image_upload_id" integer,
  	"version_excerpt" varchar,
  	"version_status" "enum__posts_v_version_status" DEFAULT 'Draft',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_posts_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "certifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"issuer" varchar,
  	"date" varchar,
  	"provider" varchar,
  	"credential_id" varchar,
  	"verification_url" varchar,
  	"link" varchar,
  	"description" varchar,
  	"image" varchar,
  	"image_upload_id" integer,
  	"status" "enum_certifications_status" DEFAULT 'Draft',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_certifications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_issuer" varchar,
  	"version_date" varchar,
  	"version_provider" varchar,
  	"version_credential_id" varchar,
  	"version_verification_url" varchar,
  	"version_link" varchar,
  	"version_description" varchar,
  	"version_image" varchar,
  	"version_image_upload_id" integer,
  	"version_status" "enum__certifications_v_version_status" DEFAULT 'Draft',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "demos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag" varchar,
  	"iframe_url" varchar,
  	"description" varchar,
  	"icon_url" varchar,
  	"icon_url_upload_id" integer,
  	"config" jsonb,
  	"status" "enum_demos_status" DEFAULT 'Draft',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_demos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_tag" varchar,
  	"version_iframe_url" varchar,
  	"version_description" varchar,
  	"version_icon_url" varchar,
  	"version_icon_url_upload_id" integer,
  	"version_config" jsonb,
  	"version_status" "enum__demos_v_version_status" DEFAULT 'Draft',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" varchar,
  	"badge" varchar,
  	"icon_url" varchar,
  	"icon_url_upload_id" integer,
  	"summary" varchar,
  	"body" varchar,
  	"link" varchar,
  	"href" varchar,
  	"link_url" varchar,
  	"status" "enum_services_status" DEFAULT 'Published',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_icon" varchar,
  	"version_badge" varchar,
  	"version_icon_url" varchar,
  	"version_icon_url_upload_id" integer,
  	"version_summary" varchar,
  	"version_body" varchar,
  	"version_link" varchar,
  	"version_href" varchar,
  	"version_link_url" varchar,
  	"version_status" "enum__services_v_version_status" DEFAULT 'Published',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_services_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "service_catalog" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" varchar,
  	"badge" varchar,
  	"icon_url" varchar,
  	"icon_url_upload_id" integer,
  	"summary" varchar,
  	"body" varchar,
  	"link" varchar,
  	"href" varchar,
  	"link_url" varchar,
  	"status" "enum_service_catalog_status" DEFAULT 'Published',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "service_catalog_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_service_catalog_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_icon" varchar,
  	"version_badge" varchar,
  	"version_icon_url" varchar,
  	"version_icon_url_upload_id" integer,
  	"version_summary" varchar,
  	"version_body" varchar,
  	"version_link" varchar,
  	"version_href" varchar,
  	"version_link_url" varchar,
  	"version_status" "enum__service_catalog_v_version_status" DEFAULT 'Published',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_service_catalog_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "experience" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"company" varchar,
  	"period" varchar,
  	"description" varchar,
  	"desc" varchar,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "experience_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_experience_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_role" varchar,
  	"version_company" varchar,
  	"version_period" varchar,
  	"version_description" varchar,
  	"version_desc" varchar,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_experience_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "education" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"school" varchar,
  	"period" varchar,
  	"description" varchar,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "education_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_education_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_degree" varchar,
  	"version_school" varchar,
  	"version_period" varchar,
  	"version_description" varchar,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_education_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "milestones" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"desc" varchar,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_milestones_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_year" varchar,
  	"version_title" varchar,
  	"version_desc" varchar,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"company" varchar,
  	"quote" varchar,
  	"avatar" varchar,
  	"avatar_upload_id" integer,
  	"status" "enum_testimonials_status" DEFAULT 'Draft',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_testimonials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_company" varchar,
  	"version_quote" varchar,
  	"version_avatar" varchar,
  	"version_avatar_upload_id" integer,
  	"version_status" "enum__testimonials_v_version_status" DEFAULT 'Draft',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "languages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"cefr" varchar,
  	"level" numeric,
  	"note" varchar,
  	"flag" varchar,
  	"flag_upload_id" integer,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_languages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_cefr" varchar,
  	"version_level" numeric,
  	"version_note" varchar,
  	"version_flag" varchar,
  	"version_flag_upload_id" integer,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "movies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"year" varchar,
  	"director" varchar,
  	"theme" varchar,
  	"badge" varchar,
  	"border" varchar,
  	"quote" varchar,
  	"image" varchar,
  	"image_upload_id" integer,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_movies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_year" varchar,
  	"version_director" varchar,
  	"version_theme" varchar,
  	"version_badge" varchar,
  	"version_border" varchar,
  	"version_quote" varchar,
  	"version_image" varchar,
  	"version_image_upload_id" integer,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "books" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"author" varchar,
  	"year" varchar,
  	"theme" varchar,
  	"badge" varchar,
  	"border" varchar,
  	"quote" varchar,
  	"desc" varchar,
  	"image" varchar,
  	"image_upload_id" integer,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_books_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_author" varchar,
  	"version_year" varchar,
  	"version_theme" varchar,
  	"version_badge" varchar,
  	"version_border" varchar,
  	"version_quote" varchar,
  	"version_desc" varchar,
  	"version_image" varchar,
  	"version_image_upload_id" integer,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "music" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"artist" varchar,
  	"url" varchar,
  	"url_upload_id" integer,
  	"status" "enum_music_status" DEFAULT 'Active',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_music_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_artist" varchar,
  	"version_url" varchar,
  	"version_url_upload_id" integer,
  	"version_status" "enum__music_v_version_status" DEFAULT 'Active',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "core_stack" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"desc" varchar,
  	"icon" varchar,
  	"icon_upload_id" integer,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "core_stack_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_core_stack_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_desc" varchar,
  	"version_icon" varchar,
  	"version_icon_upload_id" integer,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_core_stack_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cloud_platforms_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"desc" varchar
  );
  
  CREATE TABLE "cloud_platforms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"short_name" varchar,
  	"desc" varchar,
  	"icon" varchar,
  	"icon_upload_id" integer,
  	"status" "enum_cloud_platforms_status" DEFAULT 'exploring',
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_cloud_platforms_v_version_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"desc" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cloud_platforms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_short_name" varchar,
  	"version_desc" varchar,
  	"version_icon" varchar,
  	"version_icon_upload_id" integer,
  	"version_status" "enum__cloud_platforms_v_version_status" DEFAULT 'exploring',
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "skills_radar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon" varchar,
  	"value" numeric,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_skills_radar_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_icon" varchar,
  	"version_value" numeric,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "github_repositories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"language" varchar,
  	"html_url" varchar,
  	"homepage" varchar,
  	"description" varchar,
  	"stars" numeric,
  	"forks" numeric,
  	"position" numeric DEFAULT 1000,
  	"migration_key" varchar,
  	"legacy" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_github_repositories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_language" varchar,
  	"version_html_url" varchar,
  	"version_homepage" varchar,
  	"version_description" varchar,
  	"version_stars" numeric,
  	"version_forks" numeric,
  	"version_position" numeric DEFAULT 1000,
  	"version_migration_key" varchar,
  	"version_legacy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"service_type" varchar,
  	"message" varchar NOT NULL,
  	"date" timestamp(3) with time zone,
  	"status" "enum_messages_status" DEFAULT 'unread',
  	"legacy_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "activity" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"timestamp" timestamp(3) with time zone,
  	"action" varchar,
  	"type" varchar,
  	"legacy_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "analytics_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" varchar NOT NULL,
  	"section" varchar,
  	"visitor" varchar,
  	"metadata" jsonb,
  	"timestamp" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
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
  	"administrators_id" integer,
  	"media_id" integer,
  	"projects_id" integer,
  	"posts_id" integer,
  	"certifications_id" integer,
  	"demos_id" integer,
  	"services_id" integer,
  	"service_catalog_id" integer,
  	"experience_id" integer,
  	"education_id" integer,
  	"milestones_id" integer,
  	"testimonials_id" integer,
  	"languages_id" integer,
  	"movies_id" integer,
  	"books_id" integer,
  	"music_id" integer,
  	"core_stack_id" integer,
  	"cloud_platforms_id" integer,
  	"skills_radar_id" integer,
  	"github_repositories_id" integer,
  	"messages_id" integer,
  	"activity_id" integer,
  	"analytics_events_id" integer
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
  	"administrators_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "portfolio_settings_skills_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"level" varchar,
  	"icon" varchar,
  	"mockup" varchar,
  	"percentage" numeric,
  	"progress" numeric,
  	"desc" varchar
  );
  
  CREATE TABLE "portfolio_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_title" varchar,
  	"site_description" varchar,
  	"site_keywords" varchar,
  	"site_maintenance_mode" boolean,
  	"hero_label" varchar,
  	"availability_status" varchar,
  	"availability_available_from" varchar,
  	"manifesto_title" varchar,
  	"keystats_projects" numeric,
  	"keystats_hours" numeric,
  	"keystats_taught" numeric,
  	"skill_groups" jsonb,
  	"github_username" varchar,
  	"github_repos_offset" numeric,
  	"github_stars_offset" numeric,
  	"legacy" jsonb,
  	"imported_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "portfolio_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_portfolio_settings_v_version_skills_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"level" varchar,
  	"icon" varchar,
  	"mockup" varchar,
  	"percentage" numeric,
  	"progress" numeric,
  	"desc" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_portfolio_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_site_title" varchar,
  	"version_site_description" varchar,
  	"version_site_keywords" varchar,
  	"version_site_maintenance_mode" boolean,
  	"version_hero_label" varchar,
  	"version_availability_status" varchar,
  	"version_availability_available_from" varchar,
  	"version_manifesto_title" varchar,
  	"version_keystats_projects" numeric,
  	"version_keystats_hours" numeric,
  	"version_keystats_taught" numeric,
  	"version_skill_groups" jsonb,
  	"version_github_username" varchar,
  	"version_github_repos_offset" numeric,
  	"version_github_stars_offset" numeric,
  	"version_legacy" jsonb,
  	"version_imported_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_portfolio_settings_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "analytics_summary" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"total_views" numeric,
  	"unique_visitors" numeric,
  	"today_views" numeric,
  	"last_reset" varchar,
  	"sections" jsonb,
  	"visitors" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "administrators_sessions" ADD CONSTRAINT "administrators_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."administrators"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_texts" ADD CONSTRAINT "_projects_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_content" ADD CONSTRAINT "posts_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_texts" ADD CONSTRAINT "posts_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_content" ADD CONSTRAINT "_posts_v_version_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_texts" ADD CONSTRAINT "_posts_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certifications" ADD CONSTRAINT "certifications_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_parent_id_certifications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."certifications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "demos" ADD CONSTRAINT "demos_icon_url_upload_id_media_id_fk" FOREIGN KEY ("icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_demos_v" ADD CONSTRAINT "_demos_v_parent_id_demos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."demos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_demos_v" ADD CONSTRAINT "_demos_v_version_icon_url_upload_id_media_id_fk" FOREIGN KEY ("version_icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_icon_url_upload_id_media_id_fk" FOREIGN KEY ("icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_icon_url_upload_id_media_id_fk" FOREIGN KEY ("version_icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_texts" ADD CONSTRAINT "_services_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_catalog" ADD CONSTRAINT "service_catalog_icon_url_upload_id_media_id_fk" FOREIGN KEY ("icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_catalog_texts" ADD CONSTRAINT "service_catalog_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_catalog_v" ADD CONSTRAINT "_service_catalog_v_parent_id_service_catalog_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_catalog"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_catalog_v" ADD CONSTRAINT "_service_catalog_v_version_icon_url_upload_id_media_id_fk" FOREIGN KEY ("version_icon_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_catalog_v_texts" ADD CONSTRAINT "_service_catalog_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_service_catalog_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience_texts" ADD CONSTRAINT "experience_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_v" ADD CONSTRAINT "_experience_v_parent_id_experience_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experience"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_v_texts" ADD CONSTRAINT "_experience_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_experience_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "education_texts" ADD CONSTRAINT "education_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."education"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_education_v" ADD CONSTRAINT "_education_v_parent_id_education_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."education"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_education_v_texts" ADD CONSTRAINT "_education_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_education_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_milestones_v" ADD CONSTRAINT "_milestones_v_parent_id_milestones_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."milestones"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_avatar_upload_id_media_id_fk" FOREIGN KEY ("avatar_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_avatar_upload_id_media_id_fk" FOREIGN KEY ("version_avatar_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "languages" ADD CONSTRAINT "languages_flag_upload_id_media_id_fk" FOREIGN KEY ("flag_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_languages_v" ADD CONSTRAINT "_languages_v_parent_id_languages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."languages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_languages_v" ADD CONSTRAINT "_languages_v_version_flag_upload_id_media_id_fk" FOREIGN KEY ("version_flag_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "movies" ADD CONSTRAINT "movies_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_movies_v" ADD CONSTRAINT "_movies_v_parent_id_movies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."movies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_movies_v" ADD CONSTRAINT "_movies_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "books" ADD CONSTRAINT "books_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_parent_id_books_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."books"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "music" ADD CONSTRAINT "music_url_upload_id_media_id_fk" FOREIGN KEY ("url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_music_v" ADD CONSTRAINT "_music_v_parent_id_music_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."music"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_music_v" ADD CONSTRAINT "_music_v_version_url_upload_id_media_id_fk" FOREIGN KEY ("version_url_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "core_stack" ADD CONSTRAINT "core_stack_icon_upload_id_media_id_fk" FOREIGN KEY ("icon_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "core_stack_texts" ADD CONSTRAINT "core_stack_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."core_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_core_stack_v" ADD CONSTRAINT "_core_stack_v_parent_id_core_stack_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."core_stack"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_core_stack_v" ADD CONSTRAINT "_core_stack_v_version_icon_upload_id_media_id_fk" FOREIGN KEY ("version_icon_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_core_stack_v_texts" ADD CONSTRAINT "_core_stack_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_core_stack_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cloud_platforms_services" ADD CONSTRAINT "cloud_platforms_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cloud_platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cloud_platforms" ADD CONSTRAINT "cloud_platforms_icon_upload_id_media_id_fk" FOREIGN KEY ("icon_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cloud_platforms_v_version_services" ADD CONSTRAINT "_cloud_platforms_v_version_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cloud_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cloud_platforms_v" ADD CONSTRAINT "_cloud_platforms_v_parent_id_cloud_platforms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cloud_platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cloud_platforms_v" ADD CONSTRAINT "_cloud_platforms_v_version_icon_upload_id_media_id_fk" FOREIGN KEY ("version_icon_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skills_radar_v" ADD CONSTRAINT "_skills_radar_v_parent_id_skills_radar_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skills_radar"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_github_repositories_v" ADD CONSTRAINT "_github_repositories_v_parent_id_github_repositories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."github_repositories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_administrators_fk" FOREIGN KEY ("administrators_id") REFERENCES "public"."administrators"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certifications_fk" FOREIGN KEY ("certifications_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_demos_fk" FOREIGN KEY ("demos_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_catalog_fk" FOREIGN KEY ("service_catalog_id") REFERENCES "public"."service_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experience_fk" FOREIGN KEY ("experience_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_education_fk" FOREIGN KEY ("education_id") REFERENCES "public"."education"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_milestones_fk" FOREIGN KEY ("milestones_id") REFERENCES "public"."milestones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_languages_fk" FOREIGN KEY ("languages_id") REFERENCES "public"."languages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_movies_fk" FOREIGN KEY ("movies_id") REFERENCES "public"."movies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_music_fk" FOREIGN KEY ("music_id") REFERENCES "public"."music"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_core_stack_fk" FOREIGN KEY ("core_stack_id") REFERENCES "public"."core_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cloud_platforms_fk" FOREIGN KEY ("cloud_platforms_id") REFERENCES "public"."cloud_platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_radar_fk" FOREIGN KEY ("skills_radar_id") REFERENCES "public"."skills_radar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_github_repositories_fk" FOREIGN KEY ("github_repositories_id") REFERENCES "public"."github_repositories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_messages_fk" FOREIGN KEY ("messages_id") REFERENCES "public"."messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_activity_fk" FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_analytics_events_fk" FOREIGN KEY ("analytics_events_id") REFERENCES "public"."analytics_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_administrators_fk" FOREIGN KEY ("administrators_id") REFERENCES "public"."administrators"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_settings_skills_tools" ADD CONSTRAINT "portfolio_settings_skills_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."portfolio_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_settings_texts" ADD CONSTRAINT "portfolio_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portfolio_settings_v_version_skills_tools" ADD CONSTRAINT "_portfolio_settings_v_version_skills_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_portfolio_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portfolio_settings_v_texts" ADD CONSTRAINT "_portfolio_settings_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_portfolio_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "administrators_sessions_order_idx" ON "administrators_sessions" USING btree ("_order");
  CREATE INDEX "administrators_sessions_parent_id_idx" ON "administrators_sessions" USING btree ("_parent_id");
  CREATE INDEX "administrators_updated_at_idx" ON "administrators" USING btree ("updated_at");
  CREATE INDEX "administrators_created_at_idx" ON "administrators" USING btree ("created_at");
  CREATE UNIQUE INDEX "administrators_email_idx" ON "administrators" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "projects_image_upload_idx" ON "projects" USING btree ("image_upload_id");
  CREATE INDEX "projects_position_idx" ON "projects" USING btree ("position");
  CREATE UNIQUE INDEX "projects_migration_key_idx" ON "projects" USING btree ("migration_key");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_texts_order_parent" ON "projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_image_upload_idx" ON "_projects_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_projects_v_version_version_position_idx" ON "_projects_v" USING btree ("version_position");
  CREATE INDEX "_projects_v_version_version_migration_key_idx" ON "_projects_v" USING btree ("version_migration_key");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_texts_order_parent" ON "_projects_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "posts_content_order_idx" ON "posts_content" USING btree ("_order");
  CREATE INDEX "posts_content_parent_id_idx" ON "posts_content" USING btree ("_parent_id");
  CREATE INDEX "posts_image_upload_idx" ON "posts" USING btree ("image_upload_id");
  CREATE INDEX "posts_position_idx" ON "posts" USING btree ("position");
  CREATE UNIQUE INDEX "posts_migration_key_idx" ON "posts" USING btree ("migration_key");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts_texts_order_parent" ON "posts_texts" USING btree ("order","parent_id");
  CREATE INDEX "_posts_v_version_content_order_idx" ON "_posts_v_version_content" USING btree ("_order");
  CREATE INDEX "_posts_v_version_content_parent_id_idx" ON "_posts_v_version_content" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_image_upload_idx" ON "_posts_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_posts_v_version_version_position_idx" ON "_posts_v" USING btree ("version_position");
  CREATE INDEX "_posts_v_version_version_migration_key_idx" ON "_posts_v" USING btree ("version_migration_key");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_texts_order_parent" ON "_posts_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "certifications_image_upload_idx" ON "certifications" USING btree ("image_upload_id");
  CREATE INDEX "certifications_position_idx" ON "certifications" USING btree ("position");
  CREATE UNIQUE INDEX "certifications_migration_key_idx" ON "certifications" USING btree ("migration_key");
  CREATE INDEX "certifications_updated_at_idx" ON "certifications" USING btree ("updated_at");
  CREATE INDEX "certifications_created_at_idx" ON "certifications" USING btree ("created_at");
  CREATE INDEX "_certifications_v_parent_idx" ON "_certifications_v" USING btree ("parent_id");
  CREATE INDEX "_certifications_v_version_version_image_upload_idx" ON "_certifications_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_certifications_v_version_version_position_idx" ON "_certifications_v" USING btree ("version_position");
  CREATE INDEX "_certifications_v_version_version_migration_key_idx" ON "_certifications_v" USING btree ("version_migration_key");
  CREATE INDEX "_certifications_v_version_version_updated_at_idx" ON "_certifications_v" USING btree ("version_updated_at");
  CREATE INDEX "_certifications_v_version_version_created_at_idx" ON "_certifications_v" USING btree ("version_created_at");
  CREATE INDEX "_certifications_v_created_at_idx" ON "_certifications_v" USING btree ("created_at");
  CREATE INDEX "_certifications_v_updated_at_idx" ON "_certifications_v" USING btree ("updated_at");
  CREATE INDEX "demos_icon_url_upload_idx" ON "demos" USING btree ("icon_url_upload_id");
  CREATE INDEX "demos_position_idx" ON "demos" USING btree ("position");
  CREATE UNIQUE INDEX "demos_migration_key_idx" ON "demos" USING btree ("migration_key");
  CREATE INDEX "demos_updated_at_idx" ON "demos" USING btree ("updated_at");
  CREATE INDEX "demos_created_at_idx" ON "demos" USING btree ("created_at");
  CREATE INDEX "_demos_v_parent_idx" ON "_demos_v" USING btree ("parent_id");
  CREATE INDEX "_demos_v_version_version_icon_url_upload_idx" ON "_demos_v" USING btree ("version_icon_url_upload_id");
  CREATE INDEX "_demos_v_version_version_position_idx" ON "_demos_v" USING btree ("version_position");
  CREATE INDEX "_demos_v_version_version_migration_key_idx" ON "_demos_v" USING btree ("version_migration_key");
  CREATE INDEX "_demos_v_version_version_updated_at_idx" ON "_demos_v" USING btree ("version_updated_at");
  CREATE INDEX "_demos_v_version_version_created_at_idx" ON "_demos_v" USING btree ("version_created_at");
  CREATE INDEX "_demos_v_created_at_idx" ON "_demos_v" USING btree ("created_at");
  CREATE INDEX "_demos_v_updated_at_idx" ON "_demos_v" USING btree ("updated_at");
  CREATE INDEX "services_icon_url_upload_idx" ON "services" USING btree ("icon_url_upload_id");
  CREATE INDEX "services_position_idx" ON "services" USING btree ("position");
  CREATE UNIQUE INDEX "services_migration_key_idx" ON "services" USING btree ("migration_key");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services_texts_order_parent" ON "services_texts" USING btree ("order","parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_icon_url_upload_idx" ON "_services_v" USING btree ("version_icon_url_upload_id");
  CREATE INDEX "_services_v_version_version_position_idx" ON "_services_v" USING btree ("version_position");
  CREATE INDEX "_services_v_version_version_migration_key_idx" ON "_services_v" USING btree ("version_migration_key");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_texts_order_parent" ON "_services_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "service_catalog_icon_url_upload_idx" ON "service_catalog" USING btree ("icon_url_upload_id");
  CREATE INDEX "service_catalog_position_idx" ON "service_catalog" USING btree ("position");
  CREATE UNIQUE INDEX "service_catalog_migration_key_idx" ON "service_catalog" USING btree ("migration_key");
  CREATE INDEX "service_catalog_updated_at_idx" ON "service_catalog" USING btree ("updated_at");
  CREATE INDEX "service_catalog_created_at_idx" ON "service_catalog" USING btree ("created_at");
  CREATE INDEX "service_catalog_texts_order_parent" ON "service_catalog_texts" USING btree ("order","parent_id");
  CREATE INDEX "_service_catalog_v_parent_idx" ON "_service_catalog_v" USING btree ("parent_id");
  CREATE INDEX "_service_catalog_v_version_version_icon_url_upload_idx" ON "_service_catalog_v" USING btree ("version_icon_url_upload_id");
  CREATE INDEX "_service_catalog_v_version_version_position_idx" ON "_service_catalog_v" USING btree ("version_position");
  CREATE INDEX "_service_catalog_v_version_version_migration_key_idx" ON "_service_catalog_v" USING btree ("version_migration_key");
  CREATE INDEX "_service_catalog_v_version_version_updated_at_idx" ON "_service_catalog_v" USING btree ("version_updated_at");
  CREATE INDEX "_service_catalog_v_version_version_created_at_idx" ON "_service_catalog_v" USING btree ("version_created_at");
  CREATE INDEX "_service_catalog_v_created_at_idx" ON "_service_catalog_v" USING btree ("created_at");
  CREATE INDEX "_service_catalog_v_updated_at_idx" ON "_service_catalog_v" USING btree ("updated_at");
  CREATE INDEX "_service_catalog_v_texts_order_parent" ON "_service_catalog_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "experience_position_idx" ON "experience" USING btree ("position");
  CREATE UNIQUE INDEX "experience_migration_key_idx" ON "experience" USING btree ("migration_key");
  CREATE INDEX "experience_updated_at_idx" ON "experience" USING btree ("updated_at");
  CREATE INDEX "experience_created_at_idx" ON "experience" USING btree ("created_at");
  CREATE INDEX "experience_texts_order_parent" ON "experience_texts" USING btree ("order","parent_id");
  CREATE INDEX "_experience_v_parent_idx" ON "_experience_v" USING btree ("parent_id");
  CREATE INDEX "_experience_v_version_version_position_idx" ON "_experience_v" USING btree ("version_position");
  CREATE INDEX "_experience_v_version_version_migration_key_idx" ON "_experience_v" USING btree ("version_migration_key");
  CREATE INDEX "_experience_v_version_version_updated_at_idx" ON "_experience_v" USING btree ("version_updated_at");
  CREATE INDEX "_experience_v_version_version_created_at_idx" ON "_experience_v" USING btree ("version_created_at");
  CREATE INDEX "_experience_v_created_at_idx" ON "_experience_v" USING btree ("created_at");
  CREATE INDEX "_experience_v_updated_at_idx" ON "_experience_v" USING btree ("updated_at");
  CREATE INDEX "_experience_v_texts_order_parent" ON "_experience_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "education_position_idx" ON "education" USING btree ("position");
  CREATE UNIQUE INDEX "education_migration_key_idx" ON "education" USING btree ("migration_key");
  CREATE INDEX "education_updated_at_idx" ON "education" USING btree ("updated_at");
  CREATE INDEX "education_created_at_idx" ON "education" USING btree ("created_at");
  CREATE INDEX "education_texts_order_parent" ON "education_texts" USING btree ("order","parent_id");
  CREATE INDEX "_education_v_parent_idx" ON "_education_v" USING btree ("parent_id");
  CREATE INDEX "_education_v_version_version_position_idx" ON "_education_v" USING btree ("version_position");
  CREATE INDEX "_education_v_version_version_migration_key_idx" ON "_education_v" USING btree ("version_migration_key");
  CREATE INDEX "_education_v_version_version_updated_at_idx" ON "_education_v" USING btree ("version_updated_at");
  CREATE INDEX "_education_v_version_version_created_at_idx" ON "_education_v" USING btree ("version_created_at");
  CREATE INDEX "_education_v_created_at_idx" ON "_education_v" USING btree ("created_at");
  CREATE INDEX "_education_v_updated_at_idx" ON "_education_v" USING btree ("updated_at");
  CREATE INDEX "_education_v_texts_order_parent" ON "_education_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "milestones_position_idx" ON "milestones" USING btree ("position");
  CREATE UNIQUE INDEX "milestones_migration_key_idx" ON "milestones" USING btree ("migration_key");
  CREATE INDEX "milestones_updated_at_idx" ON "milestones" USING btree ("updated_at");
  CREATE INDEX "milestones_created_at_idx" ON "milestones" USING btree ("created_at");
  CREATE INDEX "_milestones_v_parent_idx" ON "_milestones_v" USING btree ("parent_id");
  CREATE INDEX "_milestones_v_version_version_position_idx" ON "_milestones_v" USING btree ("version_position");
  CREATE INDEX "_milestones_v_version_version_migration_key_idx" ON "_milestones_v" USING btree ("version_migration_key");
  CREATE INDEX "_milestones_v_version_version_updated_at_idx" ON "_milestones_v" USING btree ("version_updated_at");
  CREATE INDEX "_milestones_v_version_version_created_at_idx" ON "_milestones_v" USING btree ("version_created_at");
  CREATE INDEX "_milestones_v_created_at_idx" ON "_milestones_v" USING btree ("created_at");
  CREATE INDEX "_milestones_v_updated_at_idx" ON "_milestones_v" USING btree ("updated_at");
  CREATE INDEX "testimonials_avatar_upload_idx" ON "testimonials" USING btree ("avatar_upload_id");
  CREATE INDEX "testimonials_position_idx" ON "testimonials" USING btree ("position");
  CREATE UNIQUE INDEX "testimonials_migration_key_idx" ON "testimonials" USING btree ("migration_key");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_avatar_upload_idx" ON "_testimonials_v" USING btree ("version_avatar_upload_id");
  CREATE INDEX "_testimonials_v_version_version_position_idx" ON "_testimonials_v" USING btree ("version_position");
  CREATE INDEX "_testimonials_v_version_version_migration_key_idx" ON "_testimonials_v" USING btree ("version_migration_key");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "languages_flag_upload_idx" ON "languages" USING btree ("flag_upload_id");
  CREATE INDEX "languages_position_idx" ON "languages" USING btree ("position");
  CREATE UNIQUE INDEX "languages_migration_key_idx" ON "languages" USING btree ("migration_key");
  CREATE INDEX "languages_updated_at_idx" ON "languages" USING btree ("updated_at");
  CREATE INDEX "languages_created_at_idx" ON "languages" USING btree ("created_at");
  CREATE INDEX "_languages_v_parent_idx" ON "_languages_v" USING btree ("parent_id");
  CREATE INDEX "_languages_v_version_version_flag_upload_idx" ON "_languages_v" USING btree ("version_flag_upload_id");
  CREATE INDEX "_languages_v_version_version_position_idx" ON "_languages_v" USING btree ("version_position");
  CREATE INDEX "_languages_v_version_version_migration_key_idx" ON "_languages_v" USING btree ("version_migration_key");
  CREATE INDEX "_languages_v_version_version_updated_at_idx" ON "_languages_v" USING btree ("version_updated_at");
  CREATE INDEX "_languages_v_version_version_created_at_idx" ON "_languages_v" USING btree ("version_created_at");
  CREATE INDEX "_languages_v_created_at_idx" ON "_languages_v" USING btree ("created_at");
  CREATE INDEX "_languages_v_updated_at_idx" ON "_languages_v" USING btree ("updated_at");
  CREATE INDEX "movies_image_upload_idx" ON "movies" USING btree ("image_upload_id");
  CREATE INDEX "movies_position_idx" ON "movies" USING btree ("position");
  CREATE UNIQUE INDEX "movies_migration_key_idx" ON "movies" USING btree ("migration_key");
  CREATE INDEX "movies_updated_at_idx" ON "movies" USING btree ("updated_at");
  CREATE INDEX "movies_created_at_idx" ON "movies" USING btree ("created_at");
  CREATE INDEX "_movies_v_parent_idx" ON "_movies_v" USING btree ("parent_id");
  CREATE INDEX "_movies_v_version_version_image_upload_idx" ON "_movies_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_movies_v_version_version_position_idx" ON "_movies_v" USING btree ("version_position");
  CREATE INDEX "_movies_v_version_version_migration_key_idx" ON "_movies_v" USING btree ("version_migration_key");
  CREATE INDEX "_movies_v_version_version_updated_at_idx" ON "_movies_v" USING btree ("version_updated_at");
  CREATE INDEX "_movies_v_version_version_created_at_idx" ON "_movies_v" USING btree ("version_created_at");
  CREATE INDEX "_movies_v_created_at_idx" ON "_movies_v" USING btree ("created_at");
  CREATE INDEX "_movies_v_updated_at_idx" ON "_movies_v" USING btree ("updated_at");
  CREATE INDEX "books_image_upload_idx" ON "books" USING btree ("image_upload_id");
  CREATE INDEX "books_position_idx" ON "books" USING btree ("position");
  CREATE UNIQUE INDEX "books_migration_key_idx" ON "books" USING btree ("migration_key");
  CREATE INDEX "books_updated_at_idx" ON "books" USING btree ("updated_at");
  CREATE INDEX "books_created_at_idx" ON "books" USING btree ("created_at");
  CREATE INDEX "_books_v_parent_idx" ON "_books_v" USING btree ("parent_id");
  CREATE INDEX "_books_v_version_version_image_upload_idx" ON "_books_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_books_v_version_version_position_idx" ON "_books_v" USING btree ("version_position");
  CREATE INDEX "_books_v_version_version_migration_key_idx" ON "_books_v" USING btree ("version_migration_key");
  CREATE INDEX "_books_v_version_version_updated_at_idx" ON "_books_v" USING btree ("version_updated_at");
  CREATE INDEX "_books_v_version_version_created_at_idx" ON "_books_v" USING btree ("version_created_at");
  CREATE INDEX "_books_v_created_at_idx" ON "_books_v" USING btree ("created_at");
  CREATE INDEX "_books_v_updated_at_idx" ON "_books_v" USING btree ("updated_at");
  CREATE INDEX "music_url_upload_idx" ON "music" USING btree ("url_upload_id");
  CREATE INDEX "music_position_idx" ON "music" USING btree ("position");
  CREATE UNIQUE INDEX "music_migration_key_idx" ON "music" USING btree ("migration_key");
  CREATE INDEX "music_updated_at_idx" ON "music" USING btree ("updated_at");
  CREATE INDEX "music_created_at_idx" ON "music" USING btree ("created_at");
  CREATE INDEX "_music_v_parent_idx" ON "_music_v" USING btree ("parent_id");
  CREATE INDEX "_music_v_version_version_url_upload_idx" ON "_music_v" USING btree ("version_url_upload_id");
  CREATE INDEX "_music_v_version_version_position_idx" ON "_music_v" USING btree ("version_position");
  CREATE INDEX "_music_v_version_version_migration_key_idx" ON "_music_v" USING btree ("version_migration_key");
  CREATE INDEX "_music_v_version_version_updated_at_idx" ON "_music_v" USING btree ("version_updated_at");
  CREATE INDEX "_music_v_version_version_created_at_idx" ON "_music_v" USING btree ("version_created_at");
  CREATE INDEX "_music_v_created_at_idx" ON "_music_v" USING btree ("created_at");
  CREATE INDEX "_music_v_updated_at_idx" ON "_music_v" USING btree ("updated_at");
  CREATE INDEX "core_stack_icon_upload_idx" ON "core_stack" USING btree ("icon_upload_id");
  CREATE INDEX "core_stack_position_idx" ON "core_stack" USING btree ("position");
  CREATE UNIQUE INDEX "core_stack_migration_key_idx" ON "core_stack" USING btree ("migration_key");
  CREATE INDEX "core_stack_updated_at_idx" ON "core_stack" USING btree ("updated_at");
  CREATE INDEX "core_stack_created_at_idx" ON "core_stack" USING btree ("created_at");
  CREATE INDEX "core_stack_texts_order_parent" ON "core_stack_texts" USING btree ("order","parent_id");
  CREATE INDEX "_core_stack_v_parent_idx" ON "_core_stack_v" USING btree ("parent_id");
  CREATE INDEX "_core_stack_v_version_version_icon_upload_idx" ON "_core_stack_v" USING btree ("version_icon_upload_id");
  CREATE INDEX "_core_stack_v_version_version_position_idx" ON "_core_stack_v" USING btree ("version_position");
  CREATE INDEX "_core_stack_v_version_version_migration_key_idx" ON "_core_stack_v" USING btree ("version_migration_key");
  CREATE INDEX "_core_stack_v_version_version_updated_at_idx" ON "_core_stack_v" USING btree ("version_updated_at");
  CREATE INDEX "_core_stack_v_version_version_created_at_idx" ON "_core_stack_v" USING btree ("version_created_at");
  CREATE INDEX "_core_stack_v_created_at_idx" ON "_core_stack_v" USING btree ("created_at");
  CREATE INDEX "_core_stack_v_updated_at_idx" ON "_core_stack_v" USING btree ("updated_at");
  CREATE INDEX "_core_stack_v_texts_order_parent" ON "_core_stack_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "cloud_platforms_services_order_idx" ON "cloud_platforms_services" USING btree ("_order");
  CREATE INDEX "cloud_platforms_services_parent_id_idx" ON "cloud_platforms_services" USING btree ("_parent_id");
  CREATE INDEX "cloud_platforms_icon_upload_idx" ON "cloud_platforms" USING btree ("icon_upload_id");
  CREATE INDEX "cloud_platforms_position_idx" ON "cloud_platforms" USING btree ("position");
  CREATE UNIQUE INDEX "cloud_platforms_migration_key_idx" ON "cloud_platforms" USING btree ("migration_key");
  CREATE INDEX "cloud_platforms_updated_at_idx" ON "cloud_platforms" USING btree ("updated_at");
  CREATE INDEX "cloud_platforms_created_at_idx" ON "cloud_platforms" USING btree ("created_at");
  CREATE INDEX "_cloud_platforms_v_version_services_order_idx" ON "_cloud_platforms_v_version_services" USING btree ("_order");
  CREATE INDEX "_cloud_platforms_v_version_services_parent_id_idx" ON "_cloud_platforms_v_version_services" USING btree ("_parent_id");
  CREATE INDEX "_cloud_platforms_v_parent_idx" ON "_cloud_platforms_v" USING btree ("parent_id");
  CREATE INDEX "_cloud_platforms_v_version_version_icon_upload_idx" ON "_cloud_platforms_v" USING btree ("version_icon_upload_id");
  CREATE INDEX "_cloud_platforms_v_version_version_position_idx" ON "_cloud_platforms_v" USING btree ("version_position");
  CREATE INDEX "_cloud_platforms_v_version_version_migration_key_idx" ON "_cloud_platforms_v" USING btree ("version_migration_key");
  CREATE INDEX "_cloud_platforms_v_version_version_updated_at_idx" ON "_cloud_platforms_v" USING btree ("version_updated_at");
  CREATE INDEX "_cloud_platforms_v_version_version_created_at_idx" ON "_cloud_platforms_v" USING btree ("version_created_at");
  CREATE INDEX "_cloud_platforms_v_created_at_idx" ON "_cloud_platforms_v" USING btree ("created_at");
  CREATE INDEX "_cloud_platforms_v_updated_at_idx" ON "_cloud_platforms_v" USING btree ("updated_at");
  CREATE INDEX "skills_radar_position_idx" ON "skills_radar" USING btree ("position");
  CREATE UNIQUE INDEX "skills_radar_migration_key_idx" ON "skills_radar" USING btree ("migration_key");
  CREATE INDEX "skills_radar_updated_at_idx" ON "skills_radar" USING btree ("updated_at");
  CREATE INDEX "skills_radar_created_at_idx" ON "skills_radar" USING btree ("created_at");
  CREATE INDEX "_skills_radar_v_parent_idx" ON "_skills_radar_v" USING btree ("parent_id");
  CREATE INDEX "_skills_radar_v_version_version_position_idx" ON "_skills_radar_v" USING btree ("version_position");
  CREATE INDEX "_skills_radar_v_version_version_migration_key_idx" ON "_skills_radar_v" USING btree ("version_migration_key");
  CREATE INDEX "_skills_radar_v_version_version_updated_at_idx" ON "_skills_radar_v" USING btree ("version_updated_at");
  CREATE INDEX "_skills_radar_v_version_version_created_at_idx" ON "_skills_radar_v" USING btree ("version_created_at");
  CREATE INDEX "_skills_radar_v_created_at_idx" ON "_skills_radar_v" USING btree ("created_at");
  CREATE INDEX "_skills_radar_v_updated_at_idx" ON "_skills_radar_v" USING btree ("updated_at");
  CREATE INDEX "github_repositories_position_idx" ON "github_repositories" USING btree ("position");
  CREATE UNIQUE INDEX "github_repositories_migration_key_idx" ON "github_repositories" USING btree ("migration_key");
  CREATE INDEX "github_repositories_updated_at_idx" ON "github_repositories" USING btree ("updated_at");
  CREATE INDEX "github_repositories_created_at_idx" ON "github_repositories" USING btree ("created_at");
  CREATE INDEX "_github_repositories_v_parent_idx" ON "_github_repositories_v" USING btree ("parent_id");
  CREATE INDEX "_github_repositories_v_version_version_position_idx" ON "_github_repositories_v" USING btree ("version_position");
  CREATE INDEX "_github_repositories_v_version_version_migration_key_idx" ON "_github_repositories_v" USING btree ("version_migration_key");
  CREATE INDEX "_github_repositories_v_version_version_updated_at_idx" ON "_github_repositories_v" USING btree ("version_updated_at");
  CREATE INDEX "_github_repositories_v_version_version_created_at_idx" ON "_github_repositories_v" USING btree ("version_created_at");
  CREATE INDEX "_github_repositories_v_created_at_idx" ON "_github_repositories_v" USING btree ("created_at");
  CREATE INDEX "_github_repositories_v_updated_at_idx" ON "_github_repositories_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "messages_legacy_id_idx" ON "messages" USING btree ("legacy_id");
  CREATE INDEX "messages_updated_at_idx" ON "messages" USING btree ("updated_at");
  CREATE INDEX "messages_created_at_idx" ON "messages" USING btree ("created_at");
  CREATE UNIQUE INDEX "activity_legacy_id_idx" ON "activity" USING btree ("legacy_id");
  CREATE INDEX "activity_updated_at_idx" ON "activity" USING btree ("updated_at");
  CREATE INDEX "activity_created_at_idx" ON "activity" USING btree ("created_at");
  CREATE INDEX "analytics_events_timestamp_idx" ON "analytics_events" USING btree ("timestamp");
  CREATE INDEX "analytics_events_updated_at_idx" ON "analytics_events" USING btree ("updated_at");
  CREATE INDEX "analytics_events_created_at_idx" ON "analytics_events" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_administrators_id_idx" ON "payload_locked_documents_rels" USING btree ("administrators_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_certifications_id_idx" ON "payload_locked_documents_rels" USING btree ("certifications_id");
  CREATE INDEX "payload_locked_documents_rels_demos_id_idx" ON "payload_locked_documents_rels" USING btree ("demos_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_service_catalog_id_idx" ON "payload_locked_documents_rels" USING btree ("service_catalog_id");
  CREATE INDEX "payload_locked_documents_rels_experience_id_idx" ON "payload_locked_documents_rels" USING btree ("experience_id");
  CREATE INDEX "payload_locked_documents_rels_education_id_idx" ON "payload_locked_documents_rels" USING btree ("education_id");
  CREATE INDEX "payload_locked_documents_rels_milestones_id_idx" ON "payload_locked_documents_rels" USING btree ("milestones_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_languages_id_idx" ON "payload_locked_documents_rels" USING btree ("languages_id");
  CREATE INDEX "payload_locked_documents_rels_movies_id_idx" ON "payload_locked_documents_rels" USING btree ("movies_id");
  CREATE INDEX "payload_locked_documents_rels_books_id_idx" ON "payload_locked_documents_rels" USING btree ("books_id");
  CREATE INDEX "payload_locked_documents_rels_music_id_idx" ON "payload_locked_documents_rels" USING btree ("music_id");
  CREATE INDEX "payload_locked_documents_rels_core_stack_id_idx" ON "payload_locked_documents_rels" USING btree ("core_stack_id");
  CREATE INDEX "payload_locked_documents_rels_cloud_platforms_id_idx" ON "payload_locked_documents_rels" USING btree ("cloud_platforms_id");
  CREATE INDEX "payload_locked_documents_rels_skills_radar_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_radar_id");
  CREATE INDEX "payload_locked_documents_rels_github_repositories_id_idx" ON "payload_locked_documents_rels" USING btree ("github_repositories_id");
  CREATE INDEX "payload_locked_documents_rels_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("messages_id");
  CREATE INDEX "payload_locked_documents_rels_activity_id_idx" ON "payload_locked_documents_rels" USING btree ("activity_id");
  CREATE INDEX "payload_locked_documents_rels_analytics_events_id_idx" ON "payload_locked_documents_rels" USING btree ("analytics_events_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_administrators_id_idx" ON "payload_preferences_rels" USING btree ("administrators_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "portfolio_settings_skills_tools_order_idx" ON "portfolio_settings_skills_tools" USING btree ("_order");
  CREATE INDEX "portfolio_settings_skills_tools_parent_id_idx" ON "portfolio_settings_skills_tools" USING btree ("_parent_id");
  CREATE INDEX "portfolio_settings_texts_order_parent" ON "portfolio_settings_texts" USING btree ("order","parent_id");
  CREATE INDEX "_portfolio_settings_v_version_skills_tools_order_idx" ON "_portfolio_settings_v_version_skills_tools" USING btree ("_order");
  CREATE INDEX "_portfolio_settings_v_version_skills_tools_parent_id_idx" ON "_portfolio_settings_v_version_skills_tools" USING btree ("_parent_id");
  CREATE INDEX "_portfolio_settings_v_created_at_idx" ON "_portfolio_settings_v" USING btree ("created_at");
  CREATE INDEX "_portfolio_settings_v_updated_at_idx" ON "_portfolio_settings_v" USING btree ("updated_at");
  CREATE INDEX "_portfolio_settings_v_texts_order_parent" ON "_portfolio_settings_v_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(`
   DROP TABLE "administrators_sessions" CASCADE;
  DROP TABLE "administrators" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_texts" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "posts_content" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_texts" CASCADE;
  DROP TABLE "_posts_v_version_content" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_texts" CASCADE;
  DROP TABLE "certifications" CASCADE;
  DROP TABLE "_certifications_v" CASCADE;
  DROP TABLE "demos" CASCADE;
  DROP TABLE "_demos_v" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_texts" CASCADE;
  DROP TABLE "service_catalog" CASCADE;
  DROP TABLE "service_catalog_texts" CASCADE;
  DROP TABLE "_service_catalog_v" CASCADE;
  DROP TABLE "_service_catalog_v_texts" CASCADE;
  DROP TABLE "experience" CASCADE;
  DROP TABLE "experience_texts" CASCADE;
  DROP TABLE "_experience_v" CASCADE;
  DROP TABLE "_experience_v_texts" CASCADE;
  DROP TABLE "education" CASCADE;
  DROP TABLE "education_texts" CASCADE;
  DROP TABLE "_education_v" CASCADE;
  DROP TABLE "_education_v_texts" CASCADE;
  DROP TABLE "milestones" CASCADE;
  DROP TABLE "_milestones_v" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "languages" CASCADE;
  DROP TABLE "_languages_v" CASCADE;
  DROP TABLE "movies" CASCADE;
  DROP TABLE "_movies_v" CASCADE;
  DROP TABLE "books" CASCADE;
  DROP TABLE "_books_v" CASCADE;
  DROP TABLE "music" CASCADE;
  DROP TABLE "_music_v" CASCADE;
  DROP TABLE "core_stack" CASCADE;
  DROP TABLE "core_stack_texts" CASCADE;
  DROP TABLE "_core_stack_v" CASCADE;
  DROP TABLE "_core_stack_v_texts" CASCADE;
  DROP TABLE "cloud_platforms_services" CASCADE;
  DROP TABLE "cloud_platforms" CASCADE;
  DROP TABLE "_cloud_platforms_v_version_services" CASCADE;
  DROP TABLE "_cloud_platforms_v" CASCADE;
  DROP TABLE "skills_radar" CASCADE;
  DROP TABLE "_skills_radar_v" CASCADE;
  DROP TABLE "github_repositories" CASCADE;
  DROP TABLE "_github_repositories_v" CASCADE;
  DROP TABLE "messages" CASCADE;
  DROP TABLE "activity" CASCADE;
  DROP TABLE "analytics_events" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "portfolio_settings_skills_tools" CASCADE;
  DROP TABLE "portfolio_settings" CASCADE;
  DROP TABLE "portfolio_settings_texts" CASCADE;
  DROP TABLE "_portfolio_settings_v_version_skills_tools" CASCADE;
  DROP TABLE "_portfolio_settings_v" CASCADE;
  DROP TABLE "_portfolio_settings_v_texts" CASCADE;
  DROP TABLE "analytics_summary" CASCADE;
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_certifications_status";
  DROP TYPE "public"."enum__certifications_v_version_status";
  DROP TYPE "public"."enum_demos_status";
  DROP TYPE "public"."enum__demos_v_version_status";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_service_catalog_status";
  DROP TYPE "public"."enum__service_catalog_v_version_status";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum_music_status";
  DROP TYPE "public"."enum__music_v_version_status";
  DROP TYPE "public"."enum_cloud_platforms_status";
  DROP TYPE "public"."enum__cloud_platforms_v_version_status";
  DROP TYPE "public"."enum_messages_status";`)
}

