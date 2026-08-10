function PainelTime({ time }) {
  return (
    <div className="painel-detalhe">
      <div className="detalhe-cabecalho">
        {time.strBadge ? (
          <img src={time.strBadge} alt={`Escudo do ${time.strTeam}`} className="badge-grande" />
        ) : (
          <div className="badge-placeholder badge-placeholder-grande">{time.strTeam?.[0]}</div>
        )}
        <div>
          <h2 className="detalhe-nome">{time.strTeam}</h2>
          <p className="detalhe-liga">{time.strLeague} — {time.strCountry}</p>
        </div>
      </div>

      <div className="detalhe-fatos">
        <div className="fato">
          <span className="fato-label">Estádio</span>
          <span className="fato-valor">{time.strStadium || '—'}</span>
        </div>
        <div className="fato">
          <span className="fato-label">Fundado em</span>
          <span className="fato-valor">{time.intFormedYear || '—'}</span>
        </div>
        <div className="fato">
          <span className="fato-label">Capacidade</span>
          <span className="fato-valor">
            {time.intStadiumCapacity ? Number(time.intStadiumCapacity).toLocaleString('pt-BR') : '—'}
          </span>
        </div>
      </div>

      {time.strDescriptionPT || time.strDescriptionEN ? (
        <p className="detalhe-descricao">
          {(time.strDescriptionPT || time.strDescriptionEN || '').slice(0, 420)}
          {(time.strDescriptionPT || time.strDescriptionEN || '').length > 420 ? '…' : ''}
        </p>
      ) : null}
    </div>
  );
}

export default PainelTime;
