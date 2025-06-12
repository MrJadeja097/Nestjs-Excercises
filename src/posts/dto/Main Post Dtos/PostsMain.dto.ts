import { AutoMap } from "@automapper/classes";
import { User } from "src/users/entities/user.entity";

export class PostsMainDto{
        @AutoMap()
        public id:number;
    
        @AutoMap()
        public userId: User
        // public userId: number
    
        @AutoMap()
        public title: string
        
        @AutoMap()
        public body : string
    
        @AutoMap()
        public createdAt : Date
    
        @AutoMap()
        public updatedAt : Date

        // @AutoMap()
        // post : 
}