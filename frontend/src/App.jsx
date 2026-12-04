import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ItemCard from "./components/ItemCard.jsx";
import ItemDetalhes from "./components/ItemDetalhes.jsx";
import { itens } from "./data/itens.js";

const MAX_RECENTES = 8;

const recentes = [...itens].sort((a, b) => b.data.localeCompare(a.data)).slice(0, MAX_RECENTES);

export default function App() {
  const [itemAberto, setItemAberto] = useState(null);

  return (
    <>
      <Header />

      <main className="container">
        <section className="intro">
          <h1>Perdeu alguma coisa no campus?</h1>
          <p>Veja os objetos encontrados no ICEA ou cadastre o que você perdeu.</p>
          <form className="busca" onSubmit={(e) => e.preventDefault()}>
            <input type="search" placeholder="Procurar item (ex.: garrafa, chave, fone)" aria-label="Procurar item" />
            <button className="botao-principal" type="submit">Buscar</button>
          </form>
        </section>

        <section>
          <div className="titulo-secao">
            <h2>Itens recentes</h2>
          </div>
          <div className="itens">
            {recentes.length ? (
              recentes.map((item) => <ItemCard key={item.id} item={item} onClick={setItemAberto} />)
            ) : (
              <p className="vazio">Nenhum item encontrado.</p>
            )}
          </div>
          <div className="ver-todos">
            <a className="botao botao-contorno" href="#todos">
              Ver todos os itens ({itens.length})
            </a>
          </div>
        </section>

        <section className="chamada" id="cadastrar">
          <h2>Perdeu ou achou algo?</h2>
          <p>Cadastre o item para ajudar a devolvê-lo ao dono.</p>
          <a className="botao botao-principal" href="#">Perdi um item</a>
          <a className="botao botao-secundario" href="#">Achei um item</a>
        </section>
      </main>

      <ItemDetalhes item={itemAberto} onFechar={() => setItemAberto(null)} />

      <Footer />
    </>
  );
}
