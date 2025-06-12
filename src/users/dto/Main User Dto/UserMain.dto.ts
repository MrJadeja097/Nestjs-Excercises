import { AutoMap } from "@automapper/classes";

export class UserMainDto{
    @AutoMap()
    public id:number;

    @AutoMap()
    public name: string

    @AutoMap()
    public city: string
    
    @AutoMap()
    public mobileNo : string

    @AutoMap()
    public email : string

    @AutoMap()
    public createdAt : Date

    @AutoMap()
    public updatedAt : Date
}