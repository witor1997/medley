import { Card, Botao } from "./assets/styled";

export default function CardProduto({ nome, descricao, preco, disponivel }) {
    const handleClick = () => {
        if (disponivel) {
            alert('Produto adicionado ao carrinho!');
        }
    };

    return (
        <Card>
            <h2>{nome}</h2>
            <p>{descricao}</p>
            <p>Preço R$ {preco}</p>
            <Botao disponivel={disponivel} onClick={handleClick} disabled={!disponivel}>
                {disponivel ? 'Adicionar ao carrinho' : 'Indisponível'}
            </Botao>
        </Card>
    );
}
