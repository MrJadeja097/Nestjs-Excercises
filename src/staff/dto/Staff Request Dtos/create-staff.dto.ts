import { AutoMap } from '@automapper/classes';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ActiveRouteEntity } from 'src/active-routes/entities/activeRoute.entity';
import { StaffRole } from 'src/staff/entities/staff.entity';

export class CreateStaffDto {
  @AutoMap()
  @IsInt()
  @IsOptional()
  public id: number;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public firstName: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public lastName: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public mobileNumber: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public email: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public Address: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public city: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  public role: StaffRole;

  @AutoMap()
  public activeRouteDriver: ActiveRouteEntity;

  @AutoMap()
  public activeRouteBackGuard: ActiveRouteEntity;

  @AutoMap()
  public createdAt: Date;

  @AutoMap()
  public updatedAt: Date;
}
