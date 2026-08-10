function linhaResultado(evento) {
  const casa = evento.strHomeTeam;
  const fora = evento.strAwayTeam;
  const golsCasa = evento.intHomeScore;
  const golsFora = evento.intAwayScore;
  const temPlacar = golsCasa !== null && golsCasa !== undefined && golsCasa !== '';

  return (
    <div className="linha-placar" key={evento.idEvent}>
      <span className="placar-data">{evento.dateEvent}</span>
      <div className="placar-confronto">
        <span className="placar-time placar-time-casa">{casa}</span>
        {temPlacar ? (
          <span className="placar-numeros">
            <span className="digito">{golsCasa}</span>
            <span className="digito-sep">×</span>
            <span className="digito">{golsFora}</span>
          </span>
        ) : (
          <span className="placar-horario">{evento.strTime?.slice(0, 5) || 'A definir'}</span>
        )}
        <span className="placar-time placar-time-fora">{fora}</span>
      </div>
    </div>
  );
}

function Placar({ titulo, eventos, vazio }) {
  return (
    <div className="bloco-placar">
      <h3 className="placar-titulo">{titulo}</h3>
      {eventos.length === 0 ? (
        <p className="placar-vazio">{vazio}</p>
      ) : (
        <div className="lista-placar">{eventos.map(linhaResultado)}</div>
      )}
    </div>
  );
}

export default Placar;
