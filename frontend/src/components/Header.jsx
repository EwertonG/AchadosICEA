export default function Header() {
  return (
    <header>
      <div className="container">
        <a className="logo" href="#">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect width="48" height="48" rx="12" fill="#ffffff" />
            <path d="M15.9 16.3C10.5 11 11 6.5 15.5 6.5" fill="none" stroke="#4b463e" strokeWidth="2.2" strokeLinecap="round" />
            <g transform="translate(-4 -4.6) rotate(40 26 26)">
              <path d="M10 26 17.5 17.5H37a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H17.5z" fill="#9e1c2c" />
              <circle cx="18" cy="26" r="2.4" fill="#ffffff" />
              <path d="M24 23h10M24 29h7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </svg>
          <span>
            Achados ICEA<small>Achados e perdidos · UFOP</small>
          </span>
        </a>
        <nav>
          <a href="#">Início</a>
          <a href="#todos">Todos os itens</a>
          <a href="#cadastrar">Cadastrar</a>
          <a href="#">Entrar</a>
        </nav>
      </div>
    </header>
  );
}
