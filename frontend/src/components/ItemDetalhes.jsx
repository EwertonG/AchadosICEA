import { useEffect, useRef } from "react";
import Foto from "./Foto.jsx";
import { nomesStatus, formatarData } from "../data/itens.js";

export default function ItemDetalhes({ item, onFechar }) {
  const janela = useRef(null);

  useEffect(() => {
    if (item && !janela.current.open) janela.current.showModal();
    if (!item && janela.current.open) janela.current.close();
  }, [item]);

  return (
    <dialog
      ref={janela}
      aria-labelledby="detalhe-nome"
      onClose={onFechar}
      onClick={(e) => e.target === janela.current && janela.current.close()}
    >
      {item && (
        <div className="detalhe">
          <Foto item={item} />
          <div className="texto">
            <button className="fechar" type="button" aria-label="Fechar" onClick={() => janela.current.close()}>
              ×
            </button>
            <span className={`tag ${item.status}`}>{nomesStatus[item.status]}</span>
            <h2 id="detalhe-nome">{item.nome}</h2>
            <p className="descricao">{item.descricao}</p>
            <dl>
              <dt>Categoria</dt><dd>{item.categoria}</dd>
              <dt>Local</dt><dd>{item.local}</dd>
              <dt>Data</dt><dd>{formatarData(item.data)}</dd>
              <dt>Retirada</dt><dd>{item.retirada}</dd>
            </dl>
            {item.status !== "devolvido" && (
              <button className="botao-principal" type="button">
                {item.status === "perdido" ? "Encontrei este item" : "É meu! Quero recuperar"}
              </button>
            )}
            <p className="aviso">Para retirar, leve um documento com foto.</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
