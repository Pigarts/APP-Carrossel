import React from 'react';
import styled from 'styled-components';
import { ImageInfo } from '../types';

interface ImageCardProps {
  image: ImageInfo;
  onDelete: (imageName: string) => void;
}

const Card = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }
`;

const ImagePreview = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ImageInfoContainer = styled.div`
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ImageName = styled.span`
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 70%;
`;

const DeleteButton = styled.button`
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #c0392b;
  }
`;

export const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete }) => {
  const handleDelete = () => {
    onDelete(image.name);
  };

  return (
    <Card className="fade-in">
      <ImagePreview src={`${image.base64}`} alt={image.name} />
      <ImageInfoContainer>
        <ImageName title={image.name}>{image.name}</ImageName>
        <DeleteButton onClick={handleDelete}>
          Remover
        </DeleteButton>
      </ImageInfoContainer>
    </Card>
  );
};