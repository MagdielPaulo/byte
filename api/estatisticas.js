/*
  GET /api/estatisticas  ->  números da turma, sem nomes de alunos:
  { turmas: [{ nome, alunos, xpMedio, modulos: { m05: { alunos, licoes } }, licoes: { "m05-l1": { concluiram, estrelas } },
               dificeis: [{ passo, tentativas, primeira }] }] }
  Serve para o professor (e para montar atividades) ver o que cada turma mais fez e onde mais erra.
*/
const db = require("./_db");

module.exports = async (req, res) => {
  if (!db.configured()) return db.send(res, 503, { erro: "Banco não conectado" });
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return db.send(res, 405, { erro: "Método não permitido" });
  }
  try {
    const ofs = await db.oficiais();
    const [flat] = await db.pipeline([["HGETALL", db.K.turmas]]);
    const grupos = {};
    for (let i = 0; i < (flat || []).length; i += 2) {
      const c = db.turmaKey(flat[i + 1]);
      const nome = db.oficialDe(c, ofs);
      if (!nome) continue; // só turmas oficiais
      (grupos[nome] = grupos[nome] || []).push(flat[i]);
    }
    const turmas = [];
    for (const nome of Object.keys(grupos)) {
      const chaves = [];
      const membrosL = await db.pipeline(grupos[nome].map((tk) => ["SMEMBERS", db.K.turma(tk)]));
      grupos[nome].forEach((tk, i) => (membrosL[i] || []).forEach((nk) => chaves.push(db.K.aluno(tk, nk))));
      const alunos = {};
      for (let i = 0; i < chaves.length; i += 10) {
        const [vals] = await db.pipeline([["MGET", ...chaves.slice(i, i + 10)]]);
        vals.forEach((v) => {
          if (!v) return;
          const p = JSON.parse(v);
          const nk = db.keyOf(p.name);
          if (!alunos[nk] || (p.updated || 0) > (alunos[nk].updated || 0)) alunos[nk] = p;
        });
      }
      const lista = Object.values(alunos);
      const modulos = {};
      const licoes = {};
      const passos = {};
      lista.forEach((p) => {
        const vistos = new Set();
        Object.entries(p.lessons || {}).forEach(([id, l]) => {
          const L = (licoes[id] = licoes[id] || { concluiram: 0, estrelas: 0 });
          L.concluiram++;
          L.estrelas += Number(l.stars) || 0;
          const m = id.split("-")[0];
          const M = (modulos[m] = modulos[m] || { alunos: 0, licoes: 0 });
          M.licoes++;
          if (!vistos.has(m)) {
            vistos.add(m);
            M.alunos++;
          }
        });
        Object.entries(p.answers || {}).forEach(([k, a]) => {
          const S = (passos[k] = passos[k] || { alunos: 0, tentativas: 0, primeira: 0, ajuda: 0 });
          S.alunos++;
          S.tentativas += Number(a.tries) || 1;
          if (a.status === "ok" && (a.tries || 1) <= 1 && !a.sawAnswer) S.primeira++;
          if (a.status !== "ok" || a.sawAnswer || (a.help && (a.help.hints || a.help.lines))) S.ajuda++;
        });
      });
      Object.values(licoes).forEach((L) => (L.estrelas = Math.round((L.estrelas / L.concluiram) * 10) / 10));
      const dificeis = Object.entries(passos)
        .filter(([, S]) => S.alunos >= 3)
        .map(([k, S]) => ({ passo: k, alunos: S.alunos, tentativasMedia: Math.round((S.tentativas / S.alunos) * 10) / 10, primeira: Math.round((S.primeira / S.alunos) * 100), comAjuda: Math.round((S.ajuda / S.alunos) * 100) }))
        .sort((a, b) => a.primeira - b.primeira || b.tentativasMedia - a.tentativasMedia)
        .slice(0, 15);
      turmas.push({
        nome,
        alunos: lista.length,
        xpMedio: lista.length ? Math.round(lista.reduce((a, p) => a + (Number(p.xp) || 0), 0) / lista.length) : 0,
        modulos,
        licoes,
        dificeis,
      });
    }
    turmas.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    db.send(res, 200, { turmas });
  } catch (e) {
    db.send(res, 500, { erro: String(e.message || e) });
  }
};
