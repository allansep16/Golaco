const SUGESTOES = ['Flamengo', 'Palmeiras', 'Corinthians', 'São Paulo', 'Real Madrid', 'Barcelona'];

function BarraBusca({ valor, onChange, onBuscar, buscando }) {
  return (
    <div className="barra-busca">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onBuscar(valor);
        }}
      >
        <input
          className="input-busca"
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Buscar time (ex: Flamengo, Real Madrid...)"
        />
        <button className="btn-buscar" type="submit" disabled={buscando}>
          {buscando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      <div className="sugestoes">
        {SUGESTOES.map((s) => (
          <button key={s} className="chip-sugestao" onClick={() => onBuscar(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export default BarraBusca;
