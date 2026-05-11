import type {user} from "./user.ts";
import type { IUserDAO } from "./UserDao.js";

export class inMemoryDAO implements IUserDAO {
create(user: user, cedula: string, email: string, passwoerd: string): void {
    user.cedula = cedula;
    user.email = email;
    user.contraseña = passwoerd;    
}
read(cedula: string): void {
    console.log(`Leyendo usuario con cédula: ${cedula}`);
}
update(cedula: string, email: string, password: string): void {
    console.log(`Actualizando usuario con cédula: ${cedula}, nuevo email: ${email}, nueva contraseña: ${password}`);
}
delete(cedula: string): void {
    console.log(`Eliminando usuario con cédula: ${cedula}`);
}
}