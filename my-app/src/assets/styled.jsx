import styled from "@emotion/styled";

export const Card = styled.div`
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    margin: 16px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

export const Botao = styled.button`
    background-color: ${props => props.disponivel ? "#198754" : "#6c757d"};
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: ${props => props.disponivel ? 'pointer' : 'not-allowed'};
    opacity: ${props => props.disponivel ? 1 : 0.6};
   `;
export const Header = styled.header`
    text-align: center;
    font-family: Arial, sans-serif;
    background-color: #0e4881;
    padding: 20px;
    margin: 20px;
    border: 1px solid #5eabcf;
    border-radius: 5px;
    `; 
   