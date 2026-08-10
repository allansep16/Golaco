function CartaoTime({ time, selecionado, onSelecionar }) {
  return (
    <button className={`cartao-time ${selecionado ? 'cartao-time-ativo' : ''}`} onClick={() => onSelecionar(time)}>
      {time.strBadge ? (
        <img src={time.strBadge} alt={`Escudo do ${time.strTeam}`} className="badge-time" />
      ) : (
        <div className="badge-placeholder">{time.strTeam?.[0]}</div>
      )}
      <div className="cartao-time-info">
        <span className="cartao-time-nome">{time.strTeam}</span>
        <span className="cartao-time-liga">{time.strLeague || time.strCountry}</span>
      </div>
    </button>
  );
}

export default CartaoTime;
