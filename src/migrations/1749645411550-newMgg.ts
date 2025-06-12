import { MigrationInterface, QueryRunner } from "typeorm";

export class NewMgg1749645411550 implements MigrationInterface {
    name = 'NewMgg1749645411550'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "gmail" TO "email"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME CONSTRAINT "UQ_4cfb5bd10f9926d7a37474a2944" TO "UQ_e12875dfb3b1d92d7d7c5377e22"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" TO "UQ_4cfb5bd10f9926d7a37474a2944"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "email" TO "gmail"`);
    }

}
