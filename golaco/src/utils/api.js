const BASE = 'https://www.thesportsdb.com/api/v1/json/123';

export async function buscarTimes(nome) {
  const res = await fetch(`${BASE}/searchteams.php?t=${encodeURIComponent(nome)}`);
  if (!res.ok) throw new Error('Não foi possível buscar agora. Tente de novo em instantes.');
  const dados = await res.json();
  return dados.teams || [];
}

export async function buscarUltimosJogos(idTime) {
  const res = await fetch(`${BASE}/eventslast.php?id=${idTime}`);
  if (!res.ok) throw new Error('Não foi possível carregar os últimos jogos.');
  const dados = await res.json();
  return dados.results || [];
}

export async function buscarProximosJogos(idTime) {
  const res = await fetch(`${BASE}/eventsnext.php?id=${idTime}`);
  if (!res.ok) throw new Error('Não foi possível carregar os próximos jogos.');
  const dados = await res.json();
  return dados.events || [];
}
