function Footer({ nome, onToggleDev }) {
  return (
    <footer style={{ backgroundColor: "#eee", padding: "1rem", textAlign: "center" }}>
      <p>Desenvolvedor: {nome}</p>
      <button onClick={onToggleDev}>Alterar Dev</button>
    </footer>
  );
}

export default Footer;
