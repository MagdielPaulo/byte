/* Módulo especial · 1º A
   Montado a partir do que a turma mais fez (decisões, repetição, listas e funções)
   e dos passos em que mais errou (while, acumulador, funções). */
CONTENT.push({
  id: "e1a",
  course: "py",
  especial: { turma: "1º A" },
  title: "Repetição, listas e funções",
  tagline: "Teoria e prática do que a turma mais estudou",
  accent: "violet",
  lessons: [
    {
      id: "e1a-l1",
      title: "Teoria",
      summary: "for, while, acumulador e funções",
      steps: [
        {
          kind: "explain",
          title: "Acumulador",
          body: [
            "Um **acumulador** é uma variável que começa com um valor inicial **antes** do laço e é atualizada **dentro** dele.",
            "É o padrão usado para somar vendas do dia, contar acessos ou calcular a média de notas.",
          ],
          code: `total = 0
for dia in range(1, 4):
    total = total + dia * 100
    print("Dia", dia, "acumulado:", total)`,
          run: true,
        },
        {
          kind: "quiz",
          question: "O que aparece na tela?",
          code: `total = 0
for i in range(1, 4):
    total = total + i
print(total)`,
          options: [
            { text: "6", correct: true, why: "range(1, 4) gera 1, 2 e 3. O total vai de 0 para 1, depois 3, depois 6." },
            { text: "10", why: "Seria 10 se o 4 entrasse na contagem. No range, o segundo número não entra." },
            { text: "3", why: "3 é o último valor de i, não a soma." },
            { text: "1\n3\n6", why: "O print está fora do for (sem recuo), então roda uma vez só, no fim." },
          ],
        },
        {
          kind: "explain",
          title: "while: repetir enquanto for verdade",
          body: [
            "O `while` testa a condição **antes** de cada volta. Enquanto ela for verdadeira, o bloco roda de novo.",
            "Alguma linha dentro do bloco precisa mudar a variável da condição. Se nada mudar, o laço nunca termina (laço infinito).",
          ],
          code: `tentativas = 3
while tentativas > 0:
    print("Tentativas restantes:", tentativas)
    tentativas = tentativas - 1
print("Conta bloqueada")`,
          run: true,
        },
        {
          kind: "order",
          prompt: "Monte o programa: com while, mostre 5, 4, 3, 2, 1 e depois a mensagem Fim.",
          lines: [`n = 5`, `while n > 0:`, `    print(n)`, `    n = n - 1`, `print("Fim")`],
          extra: [`    n = n + 1`],
          explain: "A variável começa em 5, o while testa n > 0 e, dentro do bloco, n diminui 1 a cada volta. A linha `n = n + 1` faria o laço nunca terminar.",
        },
        {
          kind: "explain",
          title: "Funções com return",
          body: [
            "Uma função recebe valores pelos **parâmetros**, faz o cálculo e **devolve** o resultado com `return`.",
            "Quem chamou pode guardar o valor, somar com outro ou mostrar. Com `print` no lugar de `return`, o valor aparece na tela, mas não volta para o programa.",
          ],
          code: `def calcular_desconto(valor):
    return valor * 0.1

preco = 80
print("Desconto:", calcular_desconto(preco))
print("A pagar:", preco - calcular_desconto(preco))`,
          run: true,
        },
        {
          kind: "quiz",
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
        {
          kind: "fill",
          prompt: "Complete a função que devolve o maior de dois números.",
          code: `def maior(a, b):
    if a > b:
        __1__ a
    return __2__`,
          answers: ["return", "b"],
          bank: ["return", "print", "a", "b"],
          explain: "Se a for maior, a função devolve a e termina ali. Se não, chega na última linha e devolve b.",
        },
        {
          kind: "quiz",
          question: "Qual é o problema deste programa?",
          code: `n = 5
while n > 0:
    print(n)
print("Fim")`,
          options: [
            { text: "O laço nunca termina: nada dentro dele muda o n", correct: true, why: "n continua 5 para sempre, então n > 0 nunca fica falso. Falta `n = n - 1` dentro do bloco." },
            { text: "Mostra 5, 4, 3, 2, 1 e depois Fim", why: "Para contar para baixo, alguma linha dentro do while precisaria diminuir o n." },
            { text: "Não mostra nada, porque o while não roda", why: "A condição 5 > 0 é verdadeira, então o bloco roda. O problema é que ele não para." },
            { text: "Dá SyntaxError por falta de else", why: "while não precisa de else. A escrita está correta." },
          ],
        },
        {
          kind: "quiz",
          question: "O que aparece na tela?",
          code: `notas = [7, 5, 9]
for n in notas:
    if n >= 7:
        print(n)`,
          options: [
            { text: "7\n9", correct: true, why: "O for passa por 7, 5 e 9. Só 7 e 9 passam no teste n >= 7." },
            { text: "7\n5\n9", why: "O if filtra: o 5 não é maior ou igual a 7." },
            { text: "9", why: "O 7 também passa, porque >= inclui o próprio 7." },
            { text: "[7, 9]", why: "O print mostra cada número numa linha, não uma lista." },
          ],
        },
      ],
    },
    {
      id: "e1a-l2",
      title: "Prática",
      summary: "Dois códigos para encontrar e corrigir o erro",
      steps: [
        {
          kind: "code",
          bug: true,
          title: "O caixa que esquece as vendas",
          prompt: "O programa deveria somar as **4 vendas** do turno e mostrar o total e a média. Ele roda sem erro, mas o total sai errado. Descubra o que está fora do lugar e corrija.",
          starter: `for i in range(4):
    total = 0
    venda = float(input("Venda: "))
    total = total + venda
print("Total:", total)
print("Media:", total / 4)
`,
          example: { inputs: ["100", "50", "30", "20"], output: "Total: 200.0\nMedia: 50.0" },
          tests: [
            { inputs: ["100", "50", "30", "20"], expect: "Total: 200.0\nMedia: 50.0" },
            { inputs: ["10", "10", "10", "30"], expect: "Total: 60.0\nMedia: 15.0" },
          ],
          hints: ["Rode com o exemplo e veja qual venda aparece no total. Pense em quantas vezes a linha `total = 0` roda."],
          solution: `total = 0
for i in range(4):
    venda = float(input("Venda: "))
    total = total + venda
print("Total:", total)
print("Media:", total / 4)`,
        },
        {
          kind: "code",
          bug: true,
          title: "A função que não devolve",
          prompt: "`maior_valor(lista)` deveria **devolver** o maior número da lista, mas quem chama a função recebe `None`. Encontre o que está faltando e corrija.",
          fn: "maior_valor",
          starter: `def maior_valor(lista):
    maior = lista[0]
    for item in lista:
        if item > maior:
            maior = item
    print(maior)

resultado = maior_valor([3, 9, 2])
print("Maior:", resultado)
`,
          example: { output: "maior_valor([3, 9, 2])     ->  9\nmaior_valor([-5, -2, -8])  ->  -2", calls: true },
          tests: [{ call: "print(maior_valor([3, 9, 2]))\nprint(maior_valor([-5, -2, -8]))\nprint(maior_valor([4]))\nprint(maior_valor([1, 7, 7, 3]))", expect: "9\n-2\n4\n7" }],
          hints: ["Compare mostrar um valor na tela com entregar o valor para quem chamou a função."],
          solution: `def maior_valor(lista):
    maior = lista[0]
    for item in lista:
        if item > maior:
            maior = item
    return maior

resultado = maior_valor([3, 9, 2])
print("Maior:", resultado)`,
        },
      ],
    },
  ],
  cards: [
    { front: "Acumulador", back: "Variável que começa antes do laço e é atualizada dentro dele.", code: `total = 0\nfor v in vendas:\n    total = total + v` },
    { front: "while", back: "Repete enquanto a condição for verdadeira. Algo dentro do bloco precisa mudar a condição." },
    { front: "return", back: "Devolve o valor da função para quem chamou." },
  ],
});
