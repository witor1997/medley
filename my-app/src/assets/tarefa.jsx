import CardProduto from "../CardProduto";




function Tarefa() {

  return ( 
    <>
      <CardProduto 
      nome="iphone16promax"
      descricao="Procurando o seu próximo iPhone? 📱 Temos o iPhone PROMAX em estoque com condições imperdíveis!"
     preco="785,00"
       disponivel={true} />
      
      <CardProduto nome="iphone 15 max"
       descricao="DetalhesAcompanha Caixa original cabo USB-C e brindes  capas de silicone  película  vidro " 
       preco="20000" 
       disponivel={false} />

    </>
);}

export default Tarefa;