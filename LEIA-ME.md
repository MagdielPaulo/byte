# Byte a Byte

Site para treinar **Python** e **Banco de Dados (SQL)** no navegador: lições curtas em etapas, exercícios corrigidos na hora, XP, níveis, conquistas, revisão de erros e laboratório livre.

É só HTML, CSS e JavaScript. Não precisa instalar nada nem compilar.

## Testar agora no seu computador

Abra o arquivo `index.html` com dois cliques (Chrome ou Edge). Pronto.

## Publicar na Vercel

### Jeito 1: pelo GitHub (sem instalar nada)

1. No GitHub, crie um repositório novo (pode ser público).
2. Na página do repositório, clique em **uploading an existing file** e arraste **tudo que está dentro desta pasta** (index.html, api, assets, content, vendor, ferramentas, LEIA-ME.md). Clique em **Commit changes**.
3. Em vercel.com, clique em **Add New > Project** e importe esse repositório.
4. Em **Framework Preset**, deixe **Other**. Não mude mais nada e clique em **Deploy**.
5. Em um minuto a Vercel mostra o link do site (algo como `byte-a-byte.vercel.app`).

Para atualizar depois, é só enviar os arquivos alterados para o mesmo repositório. A Vercel publica sozinha.

### Jeito 2: pelo terminal

Com o Node.js instalado, dentro desta pasta:

```
npx vercel
npx vercel --prod
```

Na primeira vez ele pede para fazer login (abre o navegador).

## Como funciona com os alunos

- O aluno abre o site e digita o **nome e a turma**. O progresso fica salvo **no navegador daquele computador**.
- No topo da Trilha ele escolhe a disciplina: **Python** ou **Banco de Dados**. Todas as lições ficam abertas, ele pode começar por qualquer uma.
- Em computador compartilhado, a tela inicial não mostra quem já usou o computador: cada aluno digita o próprio nome e turma. No fim, ele clica em **Sair** (no menu da bolinha com a inicial, ou em Perfil). Com o salvamento online ligado, o Sair envia o progresso e apaga a cópia daquele computador.
- No fim da aula, o aluno clica em **Baixar relatório** (na Trilha ou em Perfil e entrega) e te envia o arquivo `.html` (WhatsApp, Classroom, e-mail, pen drive).
- O relatório abre em qualquer navegador e mostra XP, lições, cada resposta (inclusive as erradas) e os códigos escritos.
- O mesmo arquivo serve para o aluno continuar em outro computador: na tela inicial, **Continuar de um arquivo de progresso**.

## Foco da aula (1 a 3 módulos)

Na Área do professor, em **Foco da aula**:

1. Escolha a disciplina e marque de 1 a 3 módulos.
2. Digite a turma (opcional, já vem preenchida para o aluno).
3. Deixe marcado **Mostrar só esses módulos** se quiser esconder o resto da trilha. Desmarcado, o resto fica num item recolhido "Outros módulos".
4. Clique em **Copiar link** e passe para a turma (quadro, grupo, Classroom).

O link fica assim: `https://seusite.vercel.app/?foco=b03,b04&turma=2A&so=1`. Vale **só no dia**: no dia seguinte a trilha volta ao normal sozinha. O link só funciona com o site publicado (abrindo o `index.html` direto do computador ele não serve para os alunos).

## Banco de Dados

- 12 módulos seguindo a ementa: SBD e SGBD, escolha de SGBD, SELECT, chaves primária e estrangeira, criação de tabelas, restrições de integridade, INSERT/UPDATE/DELETE, ALTER TABLE, agrupamentos e estatística (média, mediana, amplitude, histograma com gráfico, amostragem), visões, usuários e permissões, transações e backup.
- O SQL roda de verdade no navegador (SQLite, pelo sql.js). Todos os exemplos usam o banco **Arena Online**: guildas, jogadores, partidas e itens.
- A correção compara o resultado do aluno com o da solução. Ela também roda as consultas com dados extras, então resposta "escrita na mão" (ex.: `WHERE id = 3`) não passa.
- Usuários/GRANT e mysqldump não existem no SQLite: esses temas usam a sintaxe do MySQL em perguntas, lacunas e montagens.
- No **Laboratório**, aba **SQL**: o aluno consulta e altera o banco à vontade, vê as tabelas, gera gráfico de barras, **baixa um backup** `.sql`, **reseta** e **restaura** o backup.

## Salvamento online (opcional)

Sem configurar nada, o site funciona como sempre: progresso no navegador + relatório em arquivo. Ligando um banco na Vercel, o progresso de cada aluno vai sozinho para o servidor:

- O aluno entra com **nome e turma**. Em qualquer computador, com o mesmo nome e a mesma turma, o progresso volta. Maiúsculas, acentos e espaços não importam ("2º A", "2A" e "2 a" são a mesma turma).
- Um pontinho no topo mostra o estado: verde = salvo online, amarelo = salvando, vermelho = sem conexão (fica salvo no computador e envia quando a internet voltar).
- Na **Área do professor**, com a sua senha, aparecem as turmas. Clique numa turma para ver a tabela de todos os alunos e as respostas de cada um. O botão **Remover** apaga um aluno (nome digitado errado, por exemplo).
- O relatório em arquivo continua funcionando, como cópia de segurança.
- Fica guardado só nome, turma e progresso nas lições. Quem souber o nome e a turma de um aluno consegue entrar no progresso dele: é o combinado para ficar simples em sala.

### Como ligar (uma vez só, uns 5 minutos)

Os nomes dos botões da Vercel podem mudar um pouco, mas o caminho é este:

1. Entre em vercel.com e abra o projeto do site.
2. Vá na aba **Storage** e clique em **Create Database** (ou **Connect Database**).
3. Escolha **Upstash** e depois **Redis**. Plano **Free**. Região: a mais perto (São Paulo, se aparecer). Confirme.
4. Quando ele perguntar em quais ambientes conectar, deixe todos marcados e confirme. A Vercel cria sozinha as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`; as duas formas funcionam).
5. Vá em **Settings → Environment Variables** e crie a variável **`PROFESSOR_SENHA`** com a senha que você quer usar na Área do professor. Salve.
6. Vá em **Deployments**, clique nos três pontinhos do deploy mais recente e em **Redeploy**.
7. Abra o site: na tela inicial deve aparecer "Seu progresso fica salvo online". Pronto.

Para conferir se o banco está ligado, abra `seusite.vercel.app/api/status`: deve mostrar `{"online":true,"professor":true}`.

O código do servidor fica na pasta `api/` (arquivos pequenos, sem instalar nada).

## Resposta explicada

Nos exercícios de código (Python e SQL), depois que o aluno usa todas as dicas e todas as linhas que dá para revelar, aparece o botão **Ver a resposta explicada**. Ele mostra a solução e, abaixo, uma árvore linha por linha:

- Python: a árvore segue o recuo (o que está dentro do `def`, do `if`, do `for`). Cada linha diz o que faz, e os operadores novos (`%`, `//`, `and`...) ganham uma nota.
- SQL: cada comando se abre nas suas cláusulas (SELECT, FROM, WHERE...) e, no CREATE TABLE, em cada coluna com suas restrições.

Só existe nos exercícios de código. Nas perguntas, lacunas e montagens não tem botão de ver resposta: o aluno tenta de novo (as opções erradas ficam marcadas, então ele sempre chega lá). Ver a resposta não resolve o exercício sozinho: o aluno ainda digita (colar continua bloqueado) e verifica. O exercício vale só 1 XP, volta na Revisão e aparece no relatório e na Área do professor (coluna **Viu resposta**). As explicações são geradas automaticamente a partir da solução; `node ferramentas/verificar-conteudo.js` avisa se alguma linha ficar sem explicação.

## Ranking

Com o salvamento online ligado, o menu **Ranking** abre em **Todas as turmas**:

- **Disputa entre turmas**: as turmas ordenadas pela média de XP por aluno (média, para turma pequena não sair perdendo).
- **Alunos**: todos os alunos de todas as turmas, com a coluna Turma. Dá para ordenar por XP (Geral), por lições de Python ou por lições de Banco de Dados.
- **Minha turma** mostra só a turma do aluno.

Aparece só o primeiro nome e a inicial do sobrenome (Ana Lima → Ana L.), e a tela atualiza sozinha a cada 30 segundos.

## Turmas oficiais

As turmas oficiais são **1º A, 1º B, 1º C e 2º Tech** (dá para mudar na Área do professor, em **Editar**). Com o salvamento online ligado, o aluno escolhe a turma numa lista na tela inicial, em vez de digitar.

Quem digitou a turma de outro jeito antes ("1 info A", "1° A INF", "2 TEC", "2ANO"...) é reconhecido automaticamente: no ranking já aparece na turma certa, e ao entrar de novo passa a ficar salvo na turma oficial. Para arrumar tudo de uma vez, use **Organizar turmas** na Área do professor: ele mostra cada jeito de escrever e para qual turma oficial vai. Turmas que não seguem o padrão (como "Professor" ou "1ANO", sem letra) ficam como "Deixar como está" ou podem ser apagadas ali.


## Módulos especiais (avaliação discreta)

Cada turma oficial tem um módulo só dela, montado a partir das estatísticas de uso (o que a turma mais fez e os passos em que mais errou). Para o aluno ele aparece numa seção própria, **Especial**, no menu de cima (só para quem é dessa turma), separada das trilhas de Python e Banco de Dados e sem a palavra avaliação.

| Turma | Módulo | Arquivo |
|---|---|---|
| 1º A | Repetição, listas e funções | `content/esp-1a.js` |
| 1º B | Variáveis, entrada e contas | `content/esp-1b.js` |
| 1º C | Entrada, contas e decisões | `content/esp-1c.js` |
| 2º Tech | Consultas SQL e Python (misto: teoria de Banco de Dados, teoria de Python e 1 código de cada) | `content/esp-2t.js` |

- Duas lições: **Teoria** (explicações com quiz, completar e ordenar) e depois **Prática** (2 códigos com erro para o aluno encontrar e corrigir).
- Regras mais duras: 1 dica por código, sem revelar linhas, sem resposta explicada e sem "Comparar com uma solução". Quando o aluno erra uma questão, o site só diz que está errado: não explica, não marca a lacuna nem a linha errada.
- Só o aluno da turma certa vê e abre o módulo. O professor confere pelos links na área do professor.
- **Nota sugerida (0 a 10)** na coluna *Especial* da tabela, no CSV e no detalhe do aluno (botão "Ver respostas", que é só seu, na área do professor): 1 ponto por exercício certo de primeira e sem dica, 0,5 se resolveu depois de errar ou com a dica, 0 se pulou ou não fez. Conta a primeira resolução; refazer na revisão não muda a nota. O aluno não vê a nota.
- Para trocar o módulo de uma turma, edite o arquivo dela. O campo `especial: { turma: "1º A" }` diz para qual turma ele vale. Num módulo misto, os passos da outra linguagem levam `lang: "py"` (ou `lang: "sql"`).

## Exercícios de código: sem colar

- No editor dos exercícios, **colar está desativado** (Ctrl+V, botão direito e arrastar). Copiar continua funcionando. O laboratório e os exemplos das explicações aceitam colar normalmente.
- Quando o aluno trava, ele tem duas ajudas, e cada uma tira XP do exercício:
  - **Dica** (−2 XP): as dicas aparecem uma de cada vez.
  - **Revelar uma linha** (−3 XP): mostra uma linha da solução para ele ler e digitar. O limite é metade das linhas que faltam, então ele nunca recebe o exercício inteiro.
- A solução completa só aparece depois que o aluno passa nos testes, para comparar.
- As ajudas usadas e as tentativas de colar ficam guardadas mesmo se ele recarregar a página, e aparecem no relatório e na tabela do professor.

## Área do professor

Entre em `seusite/#/professor`, ou clique em **Área do professor**, discreto no fim da tela inicial e no menu da bolinha com a inicial. Com o salvamento online ligado, a área inteira pede a senha `PROFESSOR_SENHA`. Selecione ou arraste vários relatórios de uma vez: aparece uma tabela com turma, lições de Python e de Banco de Dados, ajudas usadas e tentativas de colar, com filtro por turma, o botão **Ver respostas** de cada aluno e **Baixar planilha (CSV)** para abrir no Excel ou Google Planilhas. Os arquivos são lidos só no seu navegador.

## Mudar o conteúdo

- Lições de Python: `content/m01.js` até `content/m10.js`. Banco de Dados: `content/bd01.js` até `content/bd12.js` (os dados do banco Arena ficam em `content/bd00-dados.js`). Cada lição é uma lista de etapas:
  - `explain`: explicação, com código opcional que o aluno pode rodar (`run: true`)
  - `quiz`: pergunta com opções; cada opção tem o `why` que aparece quando o aluno escolhe
  - `fill`: completar lacunas `__1__`, `__2__` com opções do `bank`
  - `order`: montar o código na ordem (`extra` são linhas pegadinha)
  - `code`: em Python, exercício com `tests` (entradas do input e saída esperada) e `solution`. Em SQL, só a `solution`: a correção compara os resultados (use `check` para conferir o banco depois de INSERT/UPDATE/CREATE, e `probes` para testar restrições)
- Depois de mexer no conteúdo, rode `node ferramentas/verificar-conteudo.js`: ele confere todas as respostas e roda todas as soluções.
- Nome do site: no começo de `assets/app.js` (`SITE`) e no `<title>` do `index.html`.
- Cores: `assets/style.css`.

O Python do navegador é o Skulpt (licença MIT, em `vendor/SKULPT-LICENSE.txt`). O SQL é o sql.js (licença MIT).
