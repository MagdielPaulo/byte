/* Módulo especial · 1º B
   Montado a partir do que a turma mais fez (primeiros comandos, variáveis, entrada e contas)
   e dos passos em que mais errou (tipos de dados e problemas com contas). */
CONTENT.push({
  id: "e1b",
  course: "py",
  especial: { turma: "1º B" },
  title: "Variáveis, entrada e contas",
  tagline: "Teoria e prática do que a turma mais estudou",
  accent: "violet",
  lessons: [
    {
      id: "e1b-l1",
      title: "Teoria",
      summary: "Tipos de dados, input e operadores",
      steps: [
        {
          kind: "explain",
          title: "Tipos de dados",
          body: [
            "Toda variável guarda um valor de algum **tipo**. Os três mais usados:",
            "`int` para números inteiros, `float` para números com casas decimais e `str` para texto, sempre entre aspas.",
          ],
          table: {
            head: ["Valor", "Tipo", "Exemplo de uso"],
            rows: [
              ["16", "int", "idade, quantidade de itens"],
              ["1.75", "float", "altura, preço, nota"],
              ['"Ana"', "str", "nome, e-mail, CEP"],
            ],
          },
          code: `idade = 16
preco = 4.50
nome = "Ana"
print(nome, "tem", idade, "anos")`,
          run: true,
        },
        {
          kind: "quiz",
          question: "O que aparece na tela?",
          code: `a = "5"
b = "3"
print(a + b)`,
          options: [
            { text: "53", correct: true, why: "Com aspas, 5 e 3 são texto. O + com textos junta um no fim do outro." },
            { text: "8", why: "Seria 8 sem as aspas. Entre aspas, são textos, e o + junta." },
            { text: "Dá erro", why: "Juntar dois textos com + é permitido. Erro seria juntar texto com número." },
            { text: "5 3", why: "O + junta sem espaço. Quem coloca espaço é a vírgula no print." },
          ],
        },
        {
          kind: "explain",
          title: "O input sempre devolve texto",
          body: [
            "Tudo o que a pessoa digita chega como `str`, mesmo que seja um número.",
            "Para fazer conta, converta: `int(input(...))` para inteiro e `float(input(...))` para número com casas decimais.",
          ],
          code: `idade = int(input("Idade: "))
print("Ano que vem:", idade + 1)`,
        },
        {
          kind: "quiz",
          question: "A pessoa digitou 15. O que acontece?",
          code: `idade = input("Idade: ")
print(idade + 1)`,
          options: [
            { text: "Dá TypeError", correct: true, why: "idade guarda o texto \"15\". Somar texto com número dá TypeError. Falta o int( ) em volta do input." },
            { text: "Mostra 16", why: "Mostraria 16 com `int(input(...))`. Sem converter, idade é texto." },
            { text: "Mostra 151", why: "Seria assim com `idade + \"1\"`: texto com texto. Com o número 1, dá erro." },
            { text: "Mostra 15", why: "A linha do print nem chega a mostrar nada: ela para com erro." },
          ],
        },
        {
          kind: "explain",
          title: "Operadores",
          body: ["Além de `+ - * /`, dois operadores aparecem muito em problemas reais:"],
          table: {
            head: ["Operador", "Faz", "Exemplo", "Resultado"],
            rows: [
              ["/", "divisão", "10 / 4", "2.5"],
              ["//", "divisão inteira", "10 // 4", "2"],
              ["%", "resto da divisão", "10 % 4", "2"],
              ["( )", "muda a ordem das contas", "(2 + 3) * 4", "20"],
            ],
          },
          code: `print(2 + 3 * 4)
print((2 + 3) * 4)
print(135 // 60, "horas e", 135 % 60, "minutos")`,
          run: true,
        },
        {
          kind: "fill",
          prompt: "Complete a média de duas notas. Cuidado com a ordem das contas.",
          code: `n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
media = (__1__ + n2) __2__ 2
print("Media:", media)`,
          answers: ["n1", "/"],
          bank: ["n1", "n2", "/", "//", "*"],
          explain: "Os parênteses fazem a soma acontecer antes da divisão. `/` é a divisão comum; `//` cortaria as casas decimais da média.",
        },
        {
          kind: "order",
          prompt: "Monte o programa que divide a conta da internet entre os moradores da casa.",
          lines: [`total = float(input("Valor da conta: "))`, `pessoas = int(input("Pessoas: "))`, `parte = total / pessoas`, `print("Cada um paga:", parte)`],
          extra: [`pessoas = input("Pessoas: ")`],
          explain: "Primeiro os dois valores lidos e convertidos, depois a conta e por último o resultado. Sem o int( ), pessoas seria texto e a divisão daria erro.",
        },
        {
          kind: "quiz",
          question: "O que aparece na tela?",
          code: `print(17 // 5, 17 % 5)`,
          options: [
            { text: "3 2", correct: true, why: "17 dividido por 5 dá 3 inteiro (//) e sobra 2 (%)." },
            { text: "3.4 2", why: "3.4 seria com / . O // corta as casas decimais." },
            { text: "3 0.4", why: "O % mostra o resto da divisão, que é 2, não a parte decimal." },
            { text: "85 12", why: "// e % são divisão inteira e resto, não multiplicação e soma." },
          ],
        },
        {
          kind: "quiz",
          question: "Qual linha lê a quantidade de itens já como número inteiro?",
          mono: true,
          options: [
            { text: 'qtd = int(input("Quantidade: "))', correct: true, why: "O input lê o texto e o int( ) converte o texto para número inteiro." },
            { text: 'qtd = input(int("Quantidade: "))', why: "Aqui o int( ) tenta converter a pergunta, não a resposta. Dá ValueError." },
            { text: 'qtd = input("Quantidade: ")', why: "Sem conversão, qtd fica como texto." },
            { text: 'int qtd = input("Quantidade: ")', why: "Python não declara o tipo antes do nome. Isso dá SyntaxError." },
          ],
        },
      ],
    },
    {
      id: "e1b-l2",
      title: "Prática",
      summary: "Dois códigos para encontrar e corrigir o erro",
      steps: [
        {
          kind: "code",
          bug: true,
          title: "O troco errado",
          prompt: "O programa deveria calcular o troco de uma compra, mas quebra com um erro. Rode, leia a mensagem e descubra o que está faltando.",
          starter: `compra = float(input("Valor da compra: "))
pago = input("Valor pago: ")
troco = pago - compra
print("Troco:", troco)
`,
          example: { inputs: ["12.5", "20"], output: "Troco: 7.5" },
          tests: [
            { inputs: ["12.5", "20"], expect: "Troco: 7.5" },
            { inputs: ["30", "50"], expect: "Troco: 20.0" },
          ],
          hints: ["Compare as duas primeiras linhas: uma delas converte o valor digitado e a outra não."],
          solution: `compra = float(input("Valor da compra: "))
pago = float(input("Valor pago: "))
troco = pago - compra
print("Troco:", troco)`,
        },
        {
          kind: "code",
          bug: true,
          title: "Ficha de cadastro quebrada",
          prompt: "O programa lê nome e idade e deveria mostrar as duas linhas do exemplo, mas a última linha dá erro. Leia a mensagem e corrija.",
          starter: `nome = input("Nome: ")
idade = int(input("Idade: "))
print("Nome:", nome)
print("Daqui a 5 anos: " + idade + 5 + " anos")
`,
          example: { inputs: ["Ana", "16"], output: "Nome: Ana\nDaqui a 5 anos: 21 anos" },
          tests: [
            { inputs: ["Ana", "16"], expect: "Nome: Ana\nDaqui a 5 anos: 21 anos" },
            { inputs: ["Caio", "30"], expect: "Nome: Caio\nDaqui a 5 anos: 35 anos" },
          ],
          hints: ["O + não junta texto com número. Veja como a linha do nome separa as partes do print."],
          solution: `nome = input("Nome: ")
idade = int(input("Idade: "))
print("Nome:", nome)
print("Daqui a 5 anos:", idade + 5, "anos")`,
        },
      ],
    },
  ],
  cards: [
    { front: "int, float, str", back: "Inteiro, número com casas decimais e texto." },
    { front: "input", back: "Sempre devolve texto. Para fazer conta, use int( ) ou float( )." },
    { front: "// e %", back: "Divisão inteira e resto da divisão.", code: `print(135 // 60, 135 % 60)` },
  ],
});
