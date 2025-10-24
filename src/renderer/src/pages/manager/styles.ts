import styled from "styled-components";

export const Container = styled.div`
  max-width: 100%;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;

`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ddd;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
`;

export const Title = styled.h1`
  color: #2c3e50;
  text-align: center;
  line-break: none;
  margin:  10px;
    @media (max-width: 1000px) {
    font-size: 24px;
  }
`;

export const Controls = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
  }
`;

export const Button = styled.button<{ variant?: 'primary' | 'success' }>`
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  background-color: ${props => {
    switch (props.variant) {
      case 'primary': return '#3498db';
      case 'success': return '#27ae60';
      default: return '#95a5a6';
    }
  }};
  color: white;

  &:hover {
    background-color: ${props => {
      switch (props.variant) {
        case 'primary': return '#2980b9';
        case 'success': return '#219653';
        default: return '#7f8c8d';
      }
    }};
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ControlButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
  }
`;

export const Logo = styled.img`
  height: 150px;
  position: fixed;
  bottom: 20px;
  right: 20px;
  border-radius: 10px;
  @media (max-width: 768px) {
    height: 150px;
  }
`;