import React from 'react';
import styled from 'styled-components';
import { ImageInfo } from '../types';
import { ImageCard } from './imageCard';

interface ImageGalleryProps {
  images: ImageInfo[];
  onDeleteImage: (imageName: string) => void;
}

const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #7f8c8d;
  
  p {
    margin-bottom: 10px;
  }
`;

export const ImageGallery: React.FC<ImageGalleryProps> = ({ 
  images, 
  onDeleteImage 
}) => {
  if (images.length === 0) {
    return (
      <EmptyState>
        <p>Nenhuma imagem adicionada ainda.</p>
        <p>Clique em "Adicionar Imagens" para começar.</p>
        <p></p>
        <p>Na janela do carrossel, é preciso pressionar "F11" para entrar em tela cheia.</p>
      </EmptyState>
    );
  }

  return (
    <GalleryContainer>
      {images.map((image) => (
        <ImageCard
          key={image.name}
          image={image}
          onDelete={onDeleteImage}
        />
      ))}
    </GalleryContainer>
  );
};