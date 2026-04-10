import React from "react";
import { Header, Main } from "./assets/styled";
import CardProduto from "./CardProduto";

const produtos = [
  {
    id: 1,
    nome: "iPhone 16 Pro Max",
    descricao:
      "Procurando o seu próximo iPhone? 📱 Temos o iPhone PROMAX em estoque com condições imperdíveis!",
    preco: "785,00",
    disponivel: true,
  },
  {
    id: 2,
    nome: "iPhone 15 Max",
    descricao:
      "Detalhes: acompanha caixa original, cabo USB-C, brindes, capas de silicone e película de vidro",
    preco: "20.000",
    disponivel: false,
  },
];

function App() {
  return (
    <>
      <Header>
        <h1>LOJA DO MOR</h1>
      </Header>
      <Main>
        {produtos.map((produto) => (
          <CardProduto key={produto.id} {...produto} />
        ))}
      </Main>
    </>
  );
}

export default App;
