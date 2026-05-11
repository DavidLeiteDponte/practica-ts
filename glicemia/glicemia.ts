export class glicemia{
    private id: number;
    private idUser: number;
    public valor:number;
    public fecha:Date;
    public hora:Date;
    public motivo:string;

    constructor (valor:number, fecha:Date, hora:Date, motivo:string){
        this.valor=valor;
        this.fecha=fecha;
        this.hora=hora;
        this.motivo=motivo;
    }
}