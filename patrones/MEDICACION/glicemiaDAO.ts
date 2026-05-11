import type { glicemia } from "./glicemia.js";

export interface glicemiaDAO{
    create(
        fecha:string,
        hora:string,
        valor:number,
        motivo:string,
    ):void;
    read(
        fecha:string
    ):void;
    update(
        fecha:string
    ):void;
}