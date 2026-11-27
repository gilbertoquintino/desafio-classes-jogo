// Desafio DIO - Escrevendo as classes de um Jogo
// Formação Lógica de Programação - Estruturas de Dados e Objetos
// Conceitos usados: variáveis, operadores, laços de repetição, estruturas de decisão,
// funções, classes e objetos

class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    switch (this.tipo.toLowerCase()) {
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

    let mensagem = "o " + this.tipo + " atacou usando " + ataque;
    console.log(mensagem);
    return mensagem;
  }
}

// Criando os objetos (instâncias da classe Heroi)
let herois = [
  new Heroi("Merlin", 120, "mago"),
  new Heroi("Arthur", 35, "guerreiro"),
  new Heroi("Shaolin", 60, "monge"),
  new Heroi("Hanzo", 28, "ninja"),
];

// Laço de repetição: cada herói ataca
for (let heroi of herois) {
  heroi.atacar();
}
