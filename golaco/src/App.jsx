import { useState } from 'react';
import BarraBusca from './components/BarraBusca.jsx';
import CartaoTime from './components/CartaoTime.jsx';
import PainelTime from './components/PainelTime.jsx';
import Placar from './components/Placar.jsx';
import { buscarTimes, buscarUltimosJogos, buscarProximosJogos } from './utils/api.js';

function App() {
  const [termo, setTermo] = useState('');
  const [resultados, setResultados] = useState([]);
  const [timeSelecionado, setTimeSelecionado] = useState(null);
  const [ultimosJogos, setUltimosJogos] = useState([]);
  const [proximosJogos, setProximosJogos] = useState([]);
  const [buscando, setBuscando] = useState(false);
  const [carregandoJogos, setCarregandoJogos] = useState(false);
  const [erro, setErro] = useState(null);
  const [jaBuscou, setJaBuscou] = useState(false);

  const buscar = async (valor) => {
    if (!valor.trim()) return;
    setTermo(valor);
    setBuscando(true);
    setErro(null);
    setJaBuscou(true);
    setTimeSelecionado(null);
    try {
      const times = await buscarTimes(valor.trim());
      setResultados(times);
      if (times.length > 0) selecionarTime(times[0]);
    } catch (err) {
      setErro(err.message);
      setResultados([]);
    } finally {
      setBuscando(false);
    }
  };

  const selecionarTime = async (time) => {
    setTimeSelecionado(time);
    setCarregandoJogos(true);
    try {
      const [ultimos, proximos] = await Promise.all([
        buscarUltimosJogos(time.idTeam),
        buscarProximosJogos(time.idTeam),
      ]);
      setUltimosJogos(ultimos);
      setProximosJogos(proximos);
    } catch {
      setUltimosJogos([]);
      setProximosJogos([]);
    } finally {
      setCarregandoJogos(false);
    }
  };

  return (
    <div className="app">
      <header className="cabecalho">
        <span className="selo-apito">⚽ DADOS AO VIVO</span>
        <h1 className="titulo-app">Golaço</h1>
        <p className="subtitulo-app">Busque um time e veja escudo, estádio, últimos resultados e próximos jogos.</p>
      </header>

      <BarraBusca valor={termo} onChange={setTermo} onBuscar={buscar} buscando={buscando} />

      {erro && <p className="mensagem-erro">{erro}</p>}

      {jaBuscou && !buscando && resultados.length === 0 && !erro && (
        <p className="mensagem-vazia">Nenhum time encontrado com esse nome. Tente outro termo.</p>
      )}

      {resultados.length > 0 && (
        <div className="conteudo">
          <div className="coluna-resultados">
            {resultados.map((time) => (
              <CartaoTime
                key={time.idTeam}
                time={time}
                selecionado={timeSelecionado?.idTeam === time.idTeam}
                onSelecionar={selecionarTime}
              />
            ))}
          </div>

          {timeSelecionado && (
            <div className="coluna-detalhe">
              <PainelTime time={timeSelecionado} />

              {carregandoJogos ? (
                <p className="mensagem-vazia">Carregando jogos...</p>
              ) : (
                <div className="placares">
                  <Placar titulo="Últimos resultados" eventos={ultimosJogos} vazio="Sem resultados recentes disponíveis." />
                  <Placar titulo="Próximos jogos" eventos={proximosJogos} vazio="Nenhum jogo futuro agendado no momento." />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
