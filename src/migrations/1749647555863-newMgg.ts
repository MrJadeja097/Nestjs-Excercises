import { MigrationInterface, QueryRunner } from "typeorm";

export class NewMgg1749647555863 implements MigrationInterface {
    name = 'NewMgg1749647555863'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "mobileNo"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "mobileNo" integer NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "mobileNo"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "mobileNo" character varying(10) NOT NULL`);
    }

}
