export default function Foto({ item }) {
  if (item.foto) {
    return (
      <div className="foto">
        <img src={item.foto} alt={`Foto de ${item.nome}`} />
      </div>
    );
  }
  return (
    <div className="foto">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
      <span>Sem foto</span>
    </div>
  );
}
