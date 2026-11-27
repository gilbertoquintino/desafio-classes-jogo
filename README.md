# Escrevendo as classes de um Jogo

Desafio de projeto da **DIO**, Formação Lógica de Programação, módulo *Estruturas de Dados e Objetos*.

## Objetivo

Criar uma classe genérica que represente um herói de uma aventura, com as propriedades:

- `nome`
- `idade`
- `tipo` (guerreiro, mago, monge ou ninja)

A classe tem um método `atacar()` que exibe a mensagem `o {tipo} atacou usando {ataque}`, em que o ataque depende do tipo do herói:

| Tipo      | Ataque         |
|-----------|----------------|
| mago      | magia          |
| guerreiro | espada         |
| monge     | artes marciais |
| ninja     | shuriken       |

Se o tipo não estiver na tabela, o herói ataca usando "um ataque desconhecido".

## Saída

```
o {tipo} atacou usando {ataque}
```

## Conceitos usados

- **Classes e objetos**: classe `Heroi` com `constructor` e quatro objetos criados com `new`
- **Funções**: o método `atacar()`
- **Variáveis**: `ataque`, `mensagem` e a lista `herois`
- **Operadores**: concatenação de texto com `+`
- **Estrutura de decisão**: `switch` que escolhe o ataque conforme o tipo
- **Laço de repetição**: `for...of` que faz cada herói da lista atacar

## Como executar

Com o [Node.js](https://nodejs.org) instalado:

```bash
node heroi.js
```

Resultado:

```
o mago atacou usando magia
o guerreiro atacou usando espada
o monge atacou usando artes marciais
o ninja atacou usando shuriken
```
