import styled from 'styled-components'

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

`
export const Label = styled.label`
    font-size: 14px;
    margin-bottom: 8px;
    text-align: center;
`;

export const Input = styled.input`
    text-align: center;
    border: 2px solid #e1e5e9;
    border-radius: 8px;
    font-size: 16px;
    background-color: #fff;
    transition: all 0.2s ease;
    width: 100px;
    height: 30px;
    color: #181818;
    
    &:focus {
        outline: none;
        border-color: #007acc;
        box-shadow: 0 0 0 3px rgba(0, 122, 204, 0.1);
    }
    
    &:disabled {
        background-color: #f5f5f5;
        color: #999;
        cursor: not-allowed;
    }
`

export const ErrorMessage = styled.span`
    color: #dc2626;
    font-size: 12px;
    margin-top: 4px;
`