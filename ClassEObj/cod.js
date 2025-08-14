const prompt = require('prompt-sync')();

class Heroi{
    constructor(nome, tipo){
        this.nome = nome;
        this.tipo = tipo.toLowerCase();
    }

    atacar(){
        let ataque = "";

        switch (this.tipo){
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque desconhecido";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Entrada de dados pelo usuário
const nome = prompt("Digite o nome do herói: ");
const tipo = prompt("Digite o tipo do herói (mago, guerreiro, monge, ninja): ");

const heroi = new Heroi(nome, tipo);
heroi.atacar();
