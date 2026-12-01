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
      ],
    },
    {
      id: "e1c-l2",
      title: "Prática",
      summary: "Quatro programas com entrada, contas e decisões",
      steps: [
        {
          kind: "code",
          title: "Par ou ímpar",
          prompt: "Leia um número inteiro e mostre `Par` ou `Impar`.",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["14"], output: "Par" },
          tests: [
            { inputs: ["14"], expect: "Par" },
            { inputs: ["7"], expect: "Impar" },
            { inputs: ["0"], expect: "Par" },
          ],
          hints: ["Um número é par quando o resto da divisão por 2 é zero: `numero % 2 == 0`."],
          solution: `numero = int(input("Numero: "))
if numero % 2 == 0:
    print("Par")
else:
    print("Impar")`,
        },
        {
          kind: "code",
          title: "Faixa etária",
          prompt: "Leia a idade e mostre `Crianca` (até 11), `Adolescente` (de 12 a 17) ou `Adulto` (18 ou mais).",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["15"], output: "Adolescente" },
          tests: [
            { inputs: ["8"], expect: "Crianca" },
            { inputs: ["12"], expect: "Adolescente" },
            { inputs: ["17"], expect: "Adolescente" },
            { inputs: ["18"], expect: "Adulto" },
          ],
          hints: ["Teste do menor para o maior: `if idade < 12`, depois `elif idade < 18`, e o resto no `else`."],
          solution: `idade = int(input("Idade: "))
if idade < 12:
    print("Crianca")
elif idade < 18:
    print("Adolescente")
else:
    print("Adulto")`,
        },
        {
          kind: "code",
          title: "Desconto progressivo",
          prompt: "Leia o valor da compra. Compras de **300 ou mais** ganham 20% de desconto; de **100 ou mais**, 10%; abaixo disso, nada. Mostre o total a pagar.",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["400"], output: "Total: 320.0" },
          tests: [
            { inputs: ["400"], expect: "Total: 320.0" },
            { inputs: ["300"], expect: "Total: 240.0" },
            { inputs: ["150"], expect: "Total: 135.0" },
            { inputs: ["50"], expect: "Total: 50.0" },
          ],
          hints: ["Teste primeiro o desconto maior (>= 300), depois o menor (>= 100). 20% de desconto é pagar valor * 0.8."],
          solution: `valor = float(input("Valor: "))
if valor >= 300:
    total = valor * 0.8
elif valor >= 100:
    total = valor * 0.9
else:
    total = valor
print("Total:", total)`,
        },
        {
          kind: "code",
          bug: true,
          title: "A média que aprova errado",
          prompt: "O programa deveria calcular a média de duas notas e dizer se o aluno foi aprovado, mas a média sai errada. Ache o problema.",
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
      ],
    },
  ],
  cards: [
    { front: "Entrada, processamento, saída", back: "Ler os dados, fazer contas e decisões, mostrar o resultado." },
    { front: "if / elif / else", back: "Só roda o primeiro bloco cuja condição for verdadeira." },
    { front: "and / or", back: "and: as duas condições; or: basta uma." },
  ],
});
