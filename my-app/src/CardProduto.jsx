import React from "react";
  
 import styled from "@emotion/styled";

 // card utilizado para exibir as informações do produto

 const Card = styled.div`
 text-align: center;
 font-family: Arial, sans-serif;
 background-color: #f8f9fa;
    padding: 20px;
    margin: 20px;
    border: 1px solid #5eabcf;
    border-radius: 5px;
 `;


const Botao = styled.button`
    background-color: ${props => props.disponivel ? "#198754" : "#6c757d"};
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: ${props => props.disponivel ? "pointer" : "not-allowed"};
    opacity: ${props => props.disponivel ? 1 : 0.6};
`;


 export default function CardProduto(props){
    return(
        <Card>
            <h2>{props.nome}</h2>
            <p>{props.descricao}</p>
            <p>preço R$ {props.preco}</p>
            <Botao disponivel={props.disponivel}>
                {props.disponivel ? 'adicionar ao carrinho' : 'Indisponível'}
            </Botao>
        </Card>
    );
}