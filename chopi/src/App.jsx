import { useState } from "react";
import Header from "./componentes/Header";
import Main from "./componentes/Main";
import Footer from "./componentes/Footer";

function App() {
  const [nome, setNome] = useState("Romário");
  const [headerColor, setHeaderColor] = useState("blue");

  const devs = [
    { nome: "Romário", color: "blue" },
    { nome: "Cecília", color: "green" },
  ];

  const toggleDev = () => {
    const nextDev = nome === devs[0].nome ? devs[1] : devs[0];
    setNome(nextDev.nome);
    setHeaderColor(nextDev.color);
  };

  return (
    <div>
      <Header color={headerColor} />
      <Main />
      <Footer nome={nome} onToggleDev={toggleDev} />
    </div>
  );
}

export default App;
