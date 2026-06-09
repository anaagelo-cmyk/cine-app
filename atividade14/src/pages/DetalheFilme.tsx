import { useParams, useNavigate } from 'react-router-dom';
import { FILMES } from '../data/filmes';

function DetalheFilme() {
  // MISSÃO 1
  const { id } = useParams<{ id: string }>();

  // MISSÃO 2
  const navigate = useNavigate();

  // MISSÃO 3
  const filme = FILMES.find(f => f.id === Number(id));

  // MISSÃO 4
  if (!filme) {
    return <p>Filme não encontrado.</p>;
  }

  return (
    <div className="pagina-detalhe">
      {/* MISSÃO 5 */}
      <button onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <div className="detalhe-conteudo">
        <div className="detalhe-capa">🎞️</div>

        <div className="detalhe-info">
          {/* MISSÃO 6 */}
          <h1>{filme.titulo}</h1>

          <p>
            {filme.ano} · {filme.genero} · {filme.duracao} min
          </p>

          <p className="sinopse">
            {filme.sinopse}
          </p>
        </div>
      </div>
    </div>
  );
} // <-- estava faltando esta chave

export default DetalheFilme;