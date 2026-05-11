import type { user } from "./user.ts";

export interface IUserRepository {
    save(user:user):string;
    findUserByEmail(email:string):user | null;
    findUserByCedula(cedula:string):user | null;
    updateUser(user:user):string;
    deleteUser(cedula:string):void;
   
}