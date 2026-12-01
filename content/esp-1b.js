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
      ],
    },
    {
      id: "e1b-l2",
      title: "Prática",
      summary: "Quatro programas com variáveis, entrada e contas",
      steps: [
        {
          kind: "code",
          title: "Ficha de cadastro",
          prompt: "Leia o **nome** e a **idade** de uma pessoa e mostre as duas linhas do exemplo.",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["Ana", "16"], output: "Nome: Ana\nDaqui a 5 anos: 21 anos" },
          tests: [
            { inputs: ["Ana", "16"], expect: "Nome: Ana\nDaqui a 5 anos: 21 anos" },
            { inputs: ["Caio", "30"], expect: "Nome: Caio\nDaqui a 5 anos: 35 anos" },
          ],
          hints: ["A idade precisa de `int(input(...))` para a conta `idade + 5` funcionar."],
          solution: `nome = input("Nome: ")
idade = int(input("Idade: "))
print("Nome:", nome)
print("Daqui a 5 anos:", idade + 5, "anos")`,
        },
        {
          kind: "code",
          title: "Conversor de armazenamento",
          prompt: "Leia um tamanho em **MB** e mostre o valor em **GB**. Cada GB tem 1024 MB.",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["2048"], output: "GB: 2.0" },
          tests: [
            { inputs: ["2048"], expect: "GB: 2.0" },
            { inputs: ["512"], expect: "GB: 0.5" },
            { inputs: ["3072"], expect: "GB: 3.0" },
          ],
          hints: ["Leia com float(input(...)) e divida por 1024."],
          solution: `mb = float(input("Tamanho em MB: "))
gb = mb / 1024
print("GB:", gb)`,
        },
        {
          kind: "code",
          bug: true,
          title: "O troco errado",
          prompt: "O programa deveria calcular o troco de uma compra, mas quebra com um erro. Rode, leia a mensagem e conserte.",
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
          title: "Duração do vídeo",
          prompt: "Leia a duração de um vídeo em **minutos** e mostre em horas e minutos. Use `//` e `%`.",
          starter: `# escreva o programa abaixo
`,
          example: { inputs: ["135"], output: "2 h e 15 min" },
          tests: [
            { inputs: ["135"], expect: "2 h e 15 min" },
            { inputs: ["59"], expect: "0 h e 59 min" },
            { inputs: ["180"], expect: "3 h e 0 min" },
          ],
          hints: ["Horas: minutos // 60. Minutos que sobram: minutos % 60."],
          solution: `minutos = int(input("Minutos: "))
horas = minutos // 60
resto = minutos % 60
print(horas, "h e", resto, "min")`,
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
