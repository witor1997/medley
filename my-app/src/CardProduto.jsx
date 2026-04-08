import { Card, Botao } from "./assets/styled";

 export default function CardProduto(props){
    const handleClick = () => {
        if (props.disponivel) {
            alert('Produto adicionado ao carrinho!');
        }
    };

    return(
        <Card>
            <h2>{props.nome}</h2>
            <p>{props.descricao}</p>
            <p>preço R$ {props.preco}</p>
            <Botao disponivel={props.disponivel} onClick={handleClick} disabled={!props.disponivel}>
                {props.disponivel ? 'adicionar ao carrinho' : 'Indisponível'}
            </Botao>
        </Card>
    );
}
