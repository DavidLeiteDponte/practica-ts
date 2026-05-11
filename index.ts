let mensage: string = 'Hello word';
console.log(mensage);

console.log('--------')

let number: number = 0;
if(number > 5){
    console.log('eres un tonto');
}else {
    console.log('eres un genio');
}

console.log('--------')

let arreglo: number[] = [1, 2, 3, 4, 5];
console.log( arreglo);

let extincionDinosaurios: number = 76_000_000;
let dinosauriosFavorito: string = 'T-Rex';
let extintos:boolean = true;

let mivariable
mivariable = 'hola';
mivariable=123

console.log('--------')

function suma(a:number, b:number){
    return a + b
}
let sumas = suma(2,3)
console.log(sumas)

console.log('--------')


// clases 
class persona {
    nombre: string;
    apellido: string;
    edad : number;
    carrera: string

    constructor(nombre:string, apellido:string, edad:number,carrera:string){
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.carrera = carrera
    }
    greet (): void{
    console.log(`Hola, mi nombre es ${this.nombre} ${this.apellido} y tengo ${this.edad} años y estudio ${this.carrera}.`)
   }
 }

 const usuario = new persona('David', 'Leite',19,'Informatica')
 usuario.greet()

class cuentaBancaria{
   public titular:string;
   private saldo:number;

   constructor(titular:string, saldo:number){
    this.titular = titular;
    this.saldo = saldo
   }
   public transferencia (cantidad:number): void{
        this.saldo -= cantidad
        console.log(`Se ha transferido ${cantidad} ahora su saldo es de ${this.saldo}`)
   }

   public mostrarSaldo(): void{
    console.log(`El saldo actual de ${this.titular} es : ${this.saldo}`)
   }
}

const cuenta = new cuentaBancaria('David Leite', 5000)
console.log(cuenta.mostrarSaldo());
cuenta.transferencia(2000)
console.log(cuenta.mostrarSaldo())

console.log('--------')
//interface

interface User{
 name:string;
 edad:number;
 email:string;
 constraseña:string;   
 city?:string;
}

const user: User= {
    name:'David',
    edad:19,
    email:'david747',
    constraseña:'12qas'
}

user.city = 'Los Teques';

interface Admin extends User {
    rol :string;
    permisos: string[]; 
}

const administrador: Admin={
    name:'Luis',
    edad:45,
    email:'Luis758',
    constraseña:'74Aaa',
    rol:'admin',
    permisos:['Delete_user','edit_User','Create_User']

}

function greetUser(usurio:User){
    console.log(`hola ${user.name}, bienvenido`)
}

greetUser(user)

console.log('---------------------')

interface insulina{
    id:number;
    name:string;
    tipo:string;
    motivo:string;
    //fecha:date;
    hora:number;
    unidades:number;
}

class registrInsulina implements insulina{
      id:number;
    name:string;
    tipo:string;
    motivo:string;
    //fecha:date;
    hora:number;
    unidades:number;
    
    constructor(id:number, name:string,tipo:string,motivo:string,hora:number,unidades:number){
        this.id=id;
        this.name=name;
        this.tipo=tipo;
        this.motivo=motivo;
        this.hora=hora;
        this.unidades=unidades
    }
}

//InMemoryRepository