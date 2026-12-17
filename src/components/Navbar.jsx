function Navbar({ stran, setStran }) {
  const povezave = [
    { id: "domov", naziv: "Domov" },
    { id: "dejavnost", naziv: "Naša dejavnost" },
    { id: "informacije", naziv: "Informacije" },
    { id: "kontakt", naziv: "Kontakt" }
  ];

  return (
    <nav className="navigacija">
      <ul>
        {povezave.map((povezava) => (
          <li key={povezava.id}>
            <button
              type="button"
              className={stran === povezava.id ? "aktivna" : ""}
              aria-current={stran === povezava.id ? "page" : undefined}
              onClick={() => setStran(povezava.id)}
            >
              {povezava.naziv}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;