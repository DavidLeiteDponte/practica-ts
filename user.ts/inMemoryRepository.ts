import type {user} from "./user.ts";
import type { IUserRepository } from "./UserRpository.ts";

export class inMemoryRepository implements IUserRepository {
    user : user[] = [];

    save(user: user): string {
        this.user.push(user);   
        return 'Usuario guardado exitosamente';
    }
    findUserByEmail(email: string): user | null {
        const foundUser = this.user.find(u => u.email === email);
        return foundUser || null;
    }
    findUserByCedula(cedula: string): user | null {
        const foundUser = this.user.find(u => u.cedula === cedula);
        return foundUser || null;
    }
    updateUser(user: user): string {
        const index = this.user.findIndex(u => u.cedula === user.cedula);
        if (index !== -1) {
            this.user[index] = user;
            return 'Usuario actualizado exitosamente';
        }   
        return 'Usuario no encontrado';
    }
    deleteUser(cedula: string): void {
        this.user = this.user.filter(u => u.cedula !== cedula);
    }
}