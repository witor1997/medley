import styled from "@emotion/styled";

export const Card = styled.div`
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    margin: 16px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

export const Botao = styled.button`
    background-color: ${props => props.disponivel ? "#198754" : "#6c757d    git push origin main    git push origin main    git push origin main    git push origin main"};
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: ${props => props.disponivel ? 'pointer' : 'not-allowed'};
    opacity: ${props => props.disponivel ? 1 : 0.7};
    transition: opacity 0.2s ease;

    &:hover {
      opacity: ${props => props.disponivel ? 0.9 : 0.7};
    }
`;

export const Header = styled.header`
    text-align: center;
    font-size: 1.5rem;
    background-color: #6ba8e6;
    padding: 20px;
    margin: 20px;
    border: 1px solid #5eabcf;
    border-radius: 5px;
`;

export const Main = styled.main`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    padding: 0 16px 24px;
`;
   