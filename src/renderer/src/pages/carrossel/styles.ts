import styled from 'styled-components';
export const CarouselContainer = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Slide = styled.div<{ isActive: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: ${props => props.isActive ? 1 : 0};
    transition: opacity 1.5s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;


export const EmptyState = styled.div`
  color: white;
  font-size: 24px;
  text-align: center;
`;

export const Logo = styled.img`
  position: fixed;
  top: 20px;
  left: 20px;
  height: 200px;
  @media (max-width: 768px) {
    height: 100px;
  }
`;