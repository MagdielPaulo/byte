/* Módulo especial · 2º Tech
   Montado a partir do que a turma mais fez (sistemas de banco de dados, escolha de SGBD e SELECT)
   e dos passos em que mais errou (WHERE, ORDER BY e LIMIT). */
CONTENT.push({
  id: "e2t",
  course: "bd",
  especial: { turma: "2º Tech" },
  title: "Bancos de dados e consultas",
  tagline: "Teoria e prática do que a turma mais estudou",
  accent: "violet",
  lessons: [
    {
      id: "e2t-l1",
      title: "Teoria",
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
          kind: "quiz",
          question: "Qual cláusula escolhe quais **linhas** entram no resultado?",
          options: [
            { text: "WHERE", correct: true, why: "O WHERE filtra as linhas pela condição. O SELECT escolhe as colunas." },
            { text: "SELECT", why: "O SELECT escolhe as colunas que aparecem, não as linhas." },
            { text: "ORDER BY", why: "O ORDER BY só muda a ordem das linhas que já passaram pelo filtro." },
            { text: "FROM", why: "O FROM diz de qual tabela os dados vêm." },
          ],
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
      title: "Prática",
      summary: "Dois códigos para encontrar e corrigir o erro",
      steps: [
        {
          kind: "code",
          bug: true,
          title: "Vitrine de armas",
          prompt: "A consulta deveria mostrar **nome** e **preco** das armas, da mais cara para a mais barata, mas tem **2 erros**. Rode, compare com o pedido e corrija.",
          starter: `SELECT nome preco
FROM itens
WHERE tipo = Arma
ORDER BY preco DESC;
`,
          hints: ["Confira a separação entre as colunas e como um texto precisa ser escrito no WHERE."],
          solution: `SELECT nome, preco
FROM itens
WHERE tipo = 'Arma'
ORDER BY preco DESC;`,
        },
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
      ],
    },
  ],
  cards: [
    { front: "SGBD", back: "Software que gerencia o banco de dados: MySQL, PostgreSQL, SQLite." },
    { front: "Ordem do SELECT", back: "SELECT, FROM, WHERE, ORDER BY, LIMIT." },
    { front: "Texto no SQL", back: "Sempre entre aspas simples.", code: `WHERE tipo = 'Arma'` },
  ],
});
