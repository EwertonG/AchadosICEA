import Foto from "./Foto.jsx";
import { nomesStatus, formatarData } from "../data/itens.js";

export default function ItemCard({ item, onClick }) {
  return (
    <button className="card" type="button" onClick={() => onClick(item)}>
      <Foto item={item} />
      <div className="info">
        <h3>{item.nome}</h3>
        <p>
          {item.local} · {formatarData(item.data).slice(0, 5)}
        </p>
        <span className={`tag ${item.status}`}>{nomesStatus[item.status]}</span>
      </div>
    </button>
  );
}
