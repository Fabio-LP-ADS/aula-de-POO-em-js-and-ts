class Drone{
    marca;
    modelo;
    cor;
    helices;
    altitude = 0;
    velocidade = 0;

    constructor (modelo){
        this.modelo = modelo;
        this.cor="rosa";
        this.marca= "Senac";
        this.helices=4;
    }

    decolar(){
        this.altitude = 10;
        console.log(`${this.modelo} decolou! - altitude:) ${this.altitude}m`);

    }
    subir(){
        this.altitude += 5;
    }
    descer(){
        this.altitude -= 5;
    }
    pousar(){
        this.altitude = 0;
        console.log(`${this.modelo} pousou! - Altitude: ${this.altitude}m`);
    }

    acelerar(...args){

        if(args.length === 0){
            this.velocidade +=10;
            console.log(`Velocidade: ${this.velocidade}km/h`)
        } else if (args.length === 1){
            this.velocidade += args [0];
        }else{
            console.log("Parâmetros inválidos!")
        }
        this.velocidade += 10;
        console.log(`Velocidade: ${this.velocidade}km/h`)
    }
    
    //fim da classe

}

const meuDrone = new Drone("a106");

meuDrone.cor = "Laranja";
meuDrone.decolar();
meuDrone.pousar();
console.log(meuDrone.marca);
console.log(meuDrone.cor);

const meuDroneRodizio = new Drone("a105");

meuDroneRodizio.decolar();
meuDroneRodizio.acelerar();
meuDroneRodizio.acelerar(15);
meuDroneRodizio.pousar();

meuDroneRodizio.cor = "Amarelo";
console.log(`Drone do rodizio -${meuDroneRodizio.cor}`);