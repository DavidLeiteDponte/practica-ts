export  class glicemia {
    public fecha:string;
    public hora:string;
    public valor:number;
    public motivo:string;

    constructor(  fecha:string, hora:string, valor:number, motivo:string){
        this.fecha=fecha;
        this.hora=hora;
        this.valor=valor;
        this.motivo=motivo;
    }
}