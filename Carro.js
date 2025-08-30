class Carro{
    cor;
    modelo;

    constructor (cor, modelo){

        this.modelo = modelo; 
        this.cor = cor;

    }
}
const meuCarro = new Carro("preto", "opala");

console.log(meuCarro.cor);
console.log(meuCarro.modelo);

const meuCarro1 = new Carro("preto", "320");

console.log(meuCarro1.cor);
console.log(meuCarro1.modelo);