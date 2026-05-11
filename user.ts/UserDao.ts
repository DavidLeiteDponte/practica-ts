import type { user } from "./user.ts";

export interface IUserDAO {
create(
    user: user,
    cedula:string,
    email:string,
    passwoerd:string
): void;
read(
    cedula: string):void;
update(
    cedula: string,
    email: string,
    password: string,): void;
delete(
    cedula: string): void;
}