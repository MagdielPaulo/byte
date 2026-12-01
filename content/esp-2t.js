/* Módulo especial · 2º Tech (misto: Banco de Dados e Python)
   Montado a partir do que a turma mais fez:
   Banco de Dados: sistemas de banco de dados, escolha de SGBD e SELECT;
   Python: primeiros comandos, variáveis, entrada de dados e funções.
   Passos com mais erros: WHERE com OR, ORDER BY com LIMIT e a montagem de funções.
   Passos de Python levam lang: "py" porque o módulo é da disciplina de Banco de Dados. */
CONTENT.push({
  id: "e2t",
  course: "bd",
  especial: { turma: "2º Tech", areas: "Banco de Dados e Python" },
  title: "Consultas SQL e Python",
  tagline: "Teoria e prática do que a turma mais estudou nas duas disciplinas",
  accent: "violet",
  lessons: [
    {
      id: "e2t-l1",
      title: "Teoria · Banco de Dados",
      summary: "SGBD, tabelas e a estrutura do SELECT",
      steps: [
        {
          kind: "explain",
          title: "Banco, SGBD e tabelas",
          body: [
            "Um **banco de dados** é um conjunto organizado de dados. O **SGBD** é o software que guarda esses dados e responde às consultas, como MySQL, PostgreSQL e SQLite.",
            "Num banco relacional os dados ficam em **tabelas**: cada **linha** é um registro e cada **coluna** é uma informação desse registro.",
          ],
          table: {
            head: ["Termo", "No banco da loja"],
            rows: [
              ["Tabela", "itens"],
              ["Linha (registro)", "um item: Espada Longa, Arma, Comum, 120"],
              ["Coluna (campo)", "preco"],
              ["Chave primária", "id, que nunca se repete"],
            ],
          },
        },
        {
          kind: "quiz",
          question: "Qual destes é um SGBD?",
          options: [
            { text: "PostgreSQL", correct: true, why: "PostgreSQL é um sistema que gerencia bancos de dados: guarda, protege e consulta os dados." },
            { text: "SQL", why: "SQL é a linguagem usada para conversar com o SGBD, não o sistema em si." },
            { text: "Uma planilha de notas", why: "Uma planilha pode guardar dados, mas não é um sistema gerenciador de banco de dados." },
            { text: "A tabela jogadores", why: "A tabela é onde os dados ficam, dentro do banco. O SGBD é o software que a gerencia." },
          ],
        },
        {
          kind: "explain",
          title: "A estrutura do SELECT",
          body: [
            "As cláusulas seguem sempre esta ordem. Só `SELECT` e `FROM` são obrigatórias:",
            "`SELECT` quais colunas · `FROM` qual tabela · `WHERE` quais linhas · `ORDER BY` em que ordem · `LIMIT` quantas linhas.",
          ],
          code: `SELECT nome, preco
FROM itens
WHERE tipo = 'Arma'
ORDER BY preco DESC
LIMIT 2;`,
          run: true,
        },
        {
          kind: "fill",
          prompt: "Complete a consulta: jogadores com mais de 1000 pontos, do maior para o menor.",
          code: `SELECT nick, pontos
FROM jogadores
__1__ pontos > 1000
__2__ pontos DESC;`,
          answers: ["WHERE", "ORDER BY"],
          bank: ["WHERE", "ORDER BY", "GROUP BY", "LIMIT", "FROM"],
          explain: "WHERE filtra as linhas com mais de 1000 pontos e ORDER BY ... DESC ordena do maior para o menor.",
        },
        {
          kind: "order",
          prompt: "Monte a consulta: nome e preço dos itens de raridade Raro, do mais caro para o mais barato.",
          lines: ["SELECT nome, preco", "FROM itens", "WHERE raridade = 'Raro'", "ORDER BY preco DESC;"],
          extra: ["WHERE raridade == Raro"],
          explain: "No SQL a igualdade é um `=` só, e texto vai entre aspas simples. A ordem das cláusulas é sempre SELECT, FROM, WHERE, ORDER BY.",
        },
        {
          kind: "quiz",
          question: "Qual consulta mostra os itens de raridade **Raro** ou **Epico**?",
          mono: true,
          options: [
            { text: "SELECT nome FROM itens WHERE raridade = 'Raro' OR raridade = 'Epico';", correct: true, why: "Com OR, a linha entra se tiver qualquer uma das duas raridades." },
            { text: "SELECT nome FROM itens WHERE raridade = 'Raro' AND raridade = 'Epico';", why: "Com AND, o item precisaria ser Raro e Épico ao mesmo tempo. Não volta nenhuma linha." },
            { text: "SELECT nome FROM itens WHERE raridade = 'Raro' OR 'Epico';", why: "Cada lado do OR precisa ser uma comparação completa: raridade = 'Epico'." },
            { text: "SELECT nome FROM itens ORDER BY raridade = 'Raro', 'Epico';", why: "ORDER BY só ordena. Quem filtra é o WHERE." },
          ],
        },
        {
          kind: "quiz",
          question: "O que faz o `LIMIT 5` no fim de uma consulta?",
          options: [
            { text: "Mostra no máximo 5 linhas do resultado", correct: true, why: "LIMIT corta o resultado. Junto com ORDER BY, serve para montar um top 5." },
            { text: "Mostra só as 5 primeiras colunas", why: "Quem escolhe colunas é o SELECT." },
            { text: "Filtra as linhas com valor menor que 5", why: "Filtro por valor é com WHERE." },
            { text: "Ordena os 5 maiores valores", why: "LIMIT não ordena. Para pegar os maiores, precisa de ORDER BY ... DESC antes." },
          ],
        },
      ],
    },
    {
      id: "e2t-l2",
      title: "Teoria · Python",
      summary: "Variáveis, input e funções",
      steps: [
        {
          kind: "explain",
          lang: "py",
          title: "Variáveis, tipos e input",
          body: [
            "Uma variável guarda um valor de algum tipo: `int` (inteiro), `float` (com casas decimais) ou `str` (texto, entre aspas).",
            "O `input` sempre devolve **texto**. Para fazer conta, converta com `int( )` ou `float( )`.",
          ],
          code: `nome = input("Nome: ")
idade = int(input("Idade: "))
print(nome, "faz", idade + 1, "anos no ano que vem")`,
        },
        {
          kind: "quiz",
          lang: "py",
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
          kind: "quiz",
          lang: "py",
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
          lang: "py",
          title: "Funções com return",
          body: [
            "Uma função recebe valores pelos **parâmetros**, faz o cálculo e **devolve** o resultado com `return`.",
            "Com `print` no lugar de `return`, o valor aparece na tela, mas quem chamou a função recebe `None`.",
          ],
          code: `def calcular_desconto(valor):
    return valor * 0.1

preco = 80
print("A pagar:", preco - calcular_desconto(preco))`,
          run: true,
        },
        {
          kind: "order",
          lang: "py",
          prompt: "Monte o programa: uma função que devolve a área de um retângulo e uma chamada que mostra a área de 3 por 4.",
          lines: ["def area(base, altura):", "    return base * altura", "print(area(3, 4))"],
          extra: ["    print(base * altura)"],
          explain: "Primeiro a função é definida com def e, dentro dela, o return devolve o resultado. Depois, fora da função (sem recuo), vem a chamada. Com print dentro da função, a chamada mostraria None.",
        },
        {
          kind: "quiz",
          lang: "py",
          question: "O que aparece na tela?",
          code: `def taxa(valor):
    return valor * 0.1

print(taxa(50) + 5)`,
          options: [
            { text: "10.0", correct: true, why: "taxa(50) devolve 5.0 e o print soma mais 5: 10.0." },
            { text: "5.0", why: "5.0 é o que a função devolve. O print ainda soma 5." },
            { text: "55", why: "A função não devolve o valor original: devolve 10% dele." },
            { text: "Dá erro, porque a função não tem print", why: "Não precisa de print dentro da função: o return entrega o valor para o print de fora." },
          ],
        },
      ],
    },
    {
      id: "e2t-l3",
      title: "Prática",
      summary: "Dois códigos para encontrar e corrigir o erro: um SQL e um Python",
      steps: [
        {
          kind: "code",
          bug: true,
          title: "O pódio invertido",
          prompt: "A consulta deveria mostrar **nick** e **pontos** dos **3 jogadores com mais pontos**. Ela roda sem erro, mas o resultado está errado. Descubra o que está faltando e corrija.",
          starter: `SELECT nick, pontos
FROM jogadores
ORDER BY pontos
LIMIT 3;
`,
          hints: ["Olhe os pontos que apareceram: são os maiores ou os menores?"],
          solution: `SELECT nick, pontos
FROM jogadores
ORDER BY pontos DESC
LIMIT 3;`,
        },
        {
          kind: "code",
          lang: "py",
          bug: true,
          title: "O total que some",
          prompt: "O programa lê o preço e a quantidade e deveria mostrar o total da compra, mas aparece `Total: None`. Encontre o que está faltando na função e corrija.",
          starter: `def calcular_total(preco, quantidade):
    total = preco * quantidade

preco = float(input("Preco: "))
qtd = int(input("Quantidade: "))
print("Total:", calcular_total(preco, qtd))
`,
          example: { inputs: ["12.5", "4"], output: "Total: 50.0" },
          tests: [
            { inputs: ["12.5", "4"], expect: "Total: 50.0" },
            { inputs: ["3", "3"], expect: "Total: 9.0" },
          ],
          hints: ["A função calcula o total, mas será que entrega esse valor para quem chamou?"],
          solution: `def calcular_total(preco, quantidade):
    total = preco * quantidade
    return total

preco = float(input("Preco: "))
qtd = int(input("Quantidade: "))
print("Total:", calcular_total(preco, qtd))`,
        },
      ],
    },
  ],
  cards: [
    { front: "SGBD", back: "Software que gerencia o banco de dados: MySQL, PostgreSQL, SQLite." },
    { front: "Ordem do SELECT", back: "SELECT, FROM, WHERE, ORDER BY, LIMIT." },
    { front: "input", back: "Sempre devolve texto. Para fazer conta, use int( ) ou float( )." },
    { front: "return", back: "Devolve o valor da função para quem chamou. Sem return, a função devolve None." },
  ],
});
