import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterStaffTaleForNamingConventions1750162719206 implements MigrationInterface {
    name = 'AlterStaffTaleForNamingConventions1750162719206'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "train_entity" DROP CONSTRAINT "FK_a70b8148c0172d91f3233f010ee"`);
        await queryRunner.query(`ALTER TABLE "train_entity" RENAME COLUMN "activeRoute_id" TO "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "station_entity" ADD "isDeleted" boolean NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "raillines" ADD "isDeleted" boolean NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "staff_entity" ADD "isDeleted" boolean NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "active_route_entity" ADD "isDeleted" boolean NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "train_entity" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "train_entity" ADD "isDeleted" boolean NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "train_entity" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "train_entity" ADD "isDeleted" integer`);
        await queryRunner.query(`ALTER TABLE "active_route_entity" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "staff_entity" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "raillines" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "station_entity" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "train_entity" RENAME COLUMN "isDeleted" TO "activeRoute_id"`);
        await queryRunner.query(`ALTER TABLE "train_entity" ADD CONSTRAINT "FK_a70b8148c0172d91f3233f010ee" FOREIGN KEY ("activeRoute_id") REFERENCES "active_route_entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
