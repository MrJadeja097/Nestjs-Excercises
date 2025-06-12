import { MigrationInterface, QueryRunner } from "typeorm";

export class NewMgg1749646562150 implements MigrationInterface {
    name = 'NewMgg1749646562150'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "posts" RENAME COLUMN "userId" TO "userIdId"`);
        await queryRunner.query(`ALTER TABLE "posts" ALTER COLUMN "userIdId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "posts" ADD CONSTRAINT "FK_869a05340ed4bc3b904ed040206" FOREIGN KEY ("userIdId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "posts" DROP CONSTRAINT "FK_869a05340ed4bc3b904ed040206"`);
        await queryRunner.query(`ALTER TABLE "posts" ALTER COLUMN "userIdId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "posts" RENAME COLUMN "userIdId" TO "userId"`);
    }

}
