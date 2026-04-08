import React from "react";
import Tarefa from "./assets/tarefa";
import { Header } from "./assets/styled"; // Importando o seu componente estilizado
import CardProduto from "./CardProduto"; // Importando o Card que contém o botão


function App() {
  return (
    <>
      
      <Header>
        <h1>LOJA DO MOR</h1>
      </Header>
      
      <CardProduto />
      <Tarefa />

    </>
  );
}

export default App;
