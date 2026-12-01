/* Módulo especial · 1º C
   Montado a partir do que a turma mais fez (entrada de dados, contas e decisões)
   e dos passos em que mais errou (if/else e input). */
CONTENT.push({
  id: "e1c",
  course: "py",
  especial: { turma: "1º C" },
  title: "Entrada, contas e decisões",
  tagline: "Teoria e prática do que a turma mais estudou",
  accent: "violet",
  lessons: [
    {
      id: "e1c-l1",
      title: "Teoria",
      summary: "input, comparações, if, elif e else",
      steps: [
        {
          kind: "explain",
          title: "Entrada, processamento e saída",
          body: [
            "Quase todo programa segue três etapas: **lê** os dados (input), **processa** (contas e decisões) e **mostra** o resultado (print).",
            "Como o `input` devolve texto, número precisa ser convertido com `int( )` ou `float( )` antes de comparar ou calcular.",
          ],
          code: `valor = float(input("Valor da compra: "))
if valor >= 200:
    print("Frete gratis")
else:
    print("Frete: R$ 25")`,
        },
        {
          kind: "quiz",
          question: "A pessoa digitou 20. O que acontece?",
          code: `idade = input("Idade: ")
if idade >= 18:
    print("Maior de idade")`,
          options: [
            { text: "Dá TypeError", correct: true, why: "idade guarda o texto \"20\". Comparar texto com número usando >= dá TypeError. Falta int( ) em volta do input." },
            { text: "Mostra Maior de idade", why: "Mostraria com `int(input(...))`. Sem converter, a comparação dá erro." },
            { text: "Não mostra nada", why: "Não é que a condição dê falso: o programa para com erro antes." },
            { text: "Dá SyntaxError", why: "A escrita está correta. O erro aparece só ao rodar, por causa do tipo do valor." },
          ],
        },
        {
          kind: "explain",
          title: "if, elif e else",
          body: [
            "O `if` testa a primeira condição. Se ela for falsa, o `elif` testa a próxima. O `else` cobre o que sobrou.",
            "Só **um** dos blocos roda: o primeiro cuja condição for verdadeira. Por isso a ordem dos testes importa.",
          ],
          code: `media = 6.5
if media >= 7:
    print("Aprovado")
elif media >= 5:
    print("Recuperacao")
else:
    print("Reprovado")`,
          run: true,
        },
        {
          kind: "quiz",
          question: "Qual condição confere se a temperatura está entre 18 e 26 graus, incluindo os dois limites?",
          mono: true,
          options: [
            { text: "temp >= 18 and temp <= 26", correct: true, why: "`and` exige as duas condições verdadeiras, e `>=`/`<=` incluem os limites." },
            { text: "temp >= 18 or temp <= 26", why: "Com `or`, basta uma ser verdadeira: 100 graus passaria, porque 100 >= 18." },
            { text: "temp > 18 and temp < 26", why: "Com > e <, os próprios 18 e 26 ficariam de fora." },
            { text: "18 <= temp or 26", why: "`or 26` não compara nada: 26 sozinho é sempre considerado verdadeiro." },
          ],
        },
        {
          kind: "fill",
          prompt: "Complete a regra do frete: compras de 200 reais ou mais não pagam frete.",
          code: `if total __1__ 200__2__
    frete = 0
__3__
    frete = 25`,
          answers: [">=", ":", "else:"],
          bank: [">=", ">", "=", ":", ";", "else:", "elif:"],
          explain: "`>=` inclui o próprio 200. A linha do if termina com dois-pontos, e o caso contrário vem no `else:`, sem condição.",
        },
        {
          kind: "order",
          prompt: "Monte a verificação de senha. Atenção ao recuo das linhas.",
          lines: [`senha = input("Senha: ")`, `if senha == "1234":`, `    print("Acesso liberado")`, `else:`, `    print("Senha incorreta")`],
          extra: [`if senha = "1234":`],
          explain: "Para comparar se é igual, use `==`. Um `=` sozinho guarda valor e, dentro do if, dá SyntaxError.",
        },
        {
          kind: "quiz",
          question: "Qual condição confere se um número é par?",
          mono: true,
          options: [
            { text: "numero % 2 == 0", correct: true, why: "Um número é par quando a divisão por 2 não deixa resto." },
            { text: "numero / 2 == 0", why: "numero / 2 só dá 0 quando o número é 0." },
            { text: "numero % 2 = 0", why: "Um = sozinho guarda valor. Para comparar, use ==." },
            { text: "numero // 2 == 1", why: "Isso só é verdade para 2 e 3." },
          ],
        },
        {
          kind: "quiz",
          question: "A pessoa digitou 12. O que aparece na tela?",
          code: `idade = int(input("Idade: "))
if idade < 12:
    print("Crianca")
elif idade < 18:
    print("Adolescente")
else:
    print("Adulto")`,
          options: [
            { text: "Adolescente", correct: true, why: "12 < 12 é falso, então o if não roda. 12 < 18 é verdadeiro: roda o elif." },
            { text: "Crianca", why: "12 < 12 é falso: o próprio 12 não é menor que 12." },
            { text: "Crianca\nAdolescente", why: "Só um bloco roda: o primeiro com condição verdadeira." },
            { text: "Adulto", why: "O else só roda se todas as condições de cima forem falsas." },
          ],
        },
      ],
    },
    {
      id: "e1c-l2",
      title: "Prática",
      summary: "Dois códigos para encontrar e corrigir o erro",
      steps: [
        {
          kind: "code",
          bug: true,
          title: "A média que aprova errado",
          prompt: "O programa deveria calcular a média de duas notas e dizer se o aluno foi aprovado, mas a média sai errada. Ache o problema e corrija.",
          starter: `n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
media = n1 + n2 / 2
print("Media:", media)
if media >= 7:
    print("Aprovado")
else:
    print("Recuperacao")
`,
          example: { inputs: ["6", "8"], output: "Media: 7.0\nAprovado" },
          tests: [
            { inputs: ["6", "8"], expect: "Media: 7.0\nAprovado" },
            { inputs: ["4", "6"], expect: "Media: 5.0\nRecuperacao" },
          ],
          hints: ["Faça a conta na mão com 6 e 8: o Python divide antes de somar."],
          solution: `n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
media = (n1 + n2) / 2
print("Media:", media)
if media >= 7:
    print("Aprovado")
else:
    print("Recuperacao")`,
        },
        {
          kind: "code",
          bug: true,
          title: "O desconto que nunca chega",
          prompt: "Compras de **300 ou mais** deveriam ganhar 20% de desconto e de **100 ou mais**, 10%. O programa roda, mas quem gasta 400 recebe só 10%. Descubra o motivo e corrija.",
          starter: `valor = float(input("Valor: "))
if valor >= 100:
    total = valor * 0.9
elif valor >= 300:
    total = valor * 0.8
else:
    total = valor
print("Total:", total)
`,
          example: { inputs: ["400"], output: "Total: 320.0" },
          tests: [
            { inputs: ["400"], expect: "Total: 320.0" },
            { inputs: ["300"], expect: "Total: 240.0" },
            { inputs: ["150"], expect: "Total: 135.0" },
            { inputs: ["50"], expect: "Total: 50.0" },
          ],
          hints: ["Com 400, teste as condições na ordem em que estão escritas. Qual é a primeira que dá verdadeiro?"],
          solution: `valor = float(input("Valor: "))
if valor >= 300:
    total = valor * 0.8
elif valor >= 100:
    total = valor * 0.9
else:
    total = valor
print("Total:", total)`,
        },
      ],
    },
  ],
  cards: [
    { front: "Entrada, processamento, saída", back: "Ler os dados, fazer contas e decisões, mostrar o resultado." },
    { front: "if / elif / else", back: "Só roda o primeiro bloco cuja condição for verdadeira." },
    { front: "and / or", back: "and: as duas condições; or: basta uma." },
  ],
});
