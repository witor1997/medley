import CardProduto from "../CardProduto";
import React, { useState } from "react";





function Tarefa() {

  return ( 
    <div>
      <CardProduto nome="Procurando o seu próximo iPhone? 📱 Temos o iPhone PROMAX em estoque com condições imperdíveis!"
      
      preco="785,00"
       disponivel={true} />
      
      <CardProduto nome="iphone 15 max"
       descricao="DetalhesAcompanha Caixa original cabo USB-C e brindes  capas de silicone  película  vidro " 
       preco="20000" 
       disponivel={false} />

    </div>
  )
}

export default Tarefa;