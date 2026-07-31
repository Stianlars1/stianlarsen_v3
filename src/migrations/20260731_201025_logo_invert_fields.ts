import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_index_list_items" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_index_list_items" ADD COLUMN "invert_dark" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_card_grid_items" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_card_grid_items" ADD COLUMN "image_dark_id" integer;
  ALTER TABLE "pages_blocks_card_grid_items" ADD COLUMN "invert_dark" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_index_list_items" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_index_list_items" ADD COLUMN "invert_dark" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_card_grid_items" ADD COLUMN "invert_light" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_card_grid_items" ADD COLUMN "image_dark_id" integer;
  ALTER TABLE "_pages_v_blocks_card_grid_items" ADD COLUMN "invert_dark" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_card_grid_items" ADD CONSTRAINT "pages_blocks_card_grid_items_image_dark_id_media_id_fk" FOREIGN KEY ("image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_items" ADD CONSTRAINT "_pages_v_blocks_card_grid_items_image_dark_id_media_id_fk" FOREIGN KEY ("image_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_card_grid_items_image_dark_idx" ON "pages_blocks_card_grid_items" USING btree ("image_dark_id");
  CREATE INDEX "_pages_v_blocks_card_grid_items_image_dark_idx" ON "_pages_v_blocks_card_grid_items" USING btree ("image_dark_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_card_grid_items" DROP CONSTRAINT "pages_blocks_card_grid_items_image_dark_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_card_grid_items" DROP CONSTRAINT "_pages_v_blocks_card_grid_items_image_dark_id_media_id_fk";
  
  DROP INDEX "pages_blocks_card_grid_items_image_dark_idx";
  DROP INDEX "_pages_v_blocks_card_grid_items_image_dark_idx";
  ALTER TABLE "pages_blocks_index_list_items" DROP COLUMN "invert_light";
  ALTER TABLE "pages_blocks_index_list_items" DROP COLUMN "invert_dark";
  ALTER TABLE "pages_blocks_card_grid_items" DROP COLUMN "invert_light";
  ALTER TABLE "pages_blocks_card_grid_items" DROP COLUMN "image_dark_id";
  ALTER TABLE "pages_blocks_card_grid_items" DROP COLUMN "invert_dark";
  ALTER TABLE "_pages_v_blocks_index_list_items" DROP COLUMN "invert_light";
  ALTER TABLE "_pages_v_blocks_index_list_items" DROP COLUMN "invert_dark";
  ALTER TABLE "_pages_v_blocks_card_grid_items" DROP COLUMN "invert_light";
  ALTER TABLE "_pages_v_blocks_card_grid_items" DROP COLUMN "image_dark_id";
  ALTER TABLE "_pages_v_blocks_card_grid_items" DROP COLUMN "invert_dark";`)
}
