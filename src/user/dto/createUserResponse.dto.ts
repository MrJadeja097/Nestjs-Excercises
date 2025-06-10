import { AutoMap } from "@automapper/classes";

export class CreateUserResponseDto{
    @AutoMap()
    id: number;
@AutoMap()
    message: string;
}