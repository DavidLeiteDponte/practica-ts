import type {glicemia} from "./glicemia.ts";

export interface IGlicemiaRepository {
    save(valor:glicemia):number;
    findByfecha(fecha:Date):Date;
    findById(valor:glicemia):number;
    update(valor:glicemia):number
    deleteByfecha(fecha:Date):Date;
    deleteById(valor:glicemia):number;
}