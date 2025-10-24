import { useState, useEffect, useCallback } from 'react';
import { ImageInfo, MessageType } from '../../types';
import { ImageGallery } from '../../components/imageGalery';
import { Message } from '../../components/messages';
import { Button, Container, Controls, Header, Logo, Title } from './styles';
import {SlideInput} from '../../components/slideInput';
import { Pause, Play } from '@phosphor-icons/react';
import LogoPath from '../../assets/qr_linktree copiar.png';

interface MessageState {
  text: string;
  type: MessageType;
  show: boolean;
}

export const Manager = () => {
  const [images, setImages] = useState<ImageInfo[]>([]);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [message, setMessage] = useState<MessageState>({
    text: '',
    type: 'info',
    show: false
  });

  const showMessage = useCallback((text: string, type: MessageType = 'info') => {
    setMessage({ text, type, show: true });
  }, []);

  const hideMessage = useCallback(() => {
    setMessage(prev => ({ ...prev, show: false }));
  }, []);



  const loadImages = useCallback(async () => {
    try {
      const imageList = await window.api.getImages();


      // Atualiza o estado
      setImages(imageList);
    } catch (error) {
      console.error('Erro ao carregar imagens:', error);
      showMessage('Erro ao carregar imagens', 'error');
    }
  }, [showMessage]);


  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const handleAddImages = async () => {

    const files = await window.api.selectImages();
    console.log('Adicionando imagens:', files);
    if (files.length === 0) return;


    const result = await window.api.addImages(files);

    if (result.success && result.images) {
      showMessage(`${result.images.length} imagem(ns) adicionada(s) com sucesso!`, 'success');
      await loadImages();
    } else {
      showMessage(`Erro ao adicionar imagens: ${result.error}`, 'error');
    }



  };

  const handleDeleteImage = async (imageName: string) => {
    if (!confirm(`Tem certeza que deseja remover a imagem "${imageName}"?`)) {
      return;
    }

    try {
      const result = await window.api.deleteImage(imageName);

      if (result.success) {
        showMessage('Imagem removida com sucesso!', 'success');
        await loadImages();
      } else {
        showMessage(`Erro ao remover imagem: ${result.error}`, 'error');
      }
    } catch (error) {
      console.error('Erro ao remover imagem:', error);
      showMessage('Erro ao remover imagem', 'error');
    }
  };

  const handleSetTimeInterval = async (value: number) => {
    try {
      const newInterval = await window.api.setInterval(Number(value) * 1000);
      showMessage(`Intervalo de tempo definido para ${(newInterval / 1000)} segundos`, 'success');
    } catch (error) {
      console.error('Erro ao definir intervalo de tempo:', error);
      showMessage('Erro ao definir intervalo de tempo', 'error');
    }
  };

  const handleStartCarousel = async () => {
    if (images.length === 0) {
      showMessage('Adicione pelo menos uma imagem para iniciar o carrossel', 'warning');
      return;
    }

    try {
      await window.api.openCarousel();
    } catch (error) {
      console.error('Erro ao abrir carrossel:', error);
      showMessage('Erro ao abrir carrossel', 'error');
    }
  };

  const handelePauseToggle = async () => {
    const pause = await window.api.pause();
    setIsPaused(pause);
    console.log("PAUSE CLICKED", pause);
  }

  return (
    <Container>
      <Header>
        <Title>Gerenciador de Carrossel</Title>
        <Controls>
          <SlideInput onChange={(value) => handleSetTimeInterval(value)} />
          {isPaused ? <Play size={50} onClick={handelePauseToggle} /> : <Pause size={50} onClick={handelePauseToggle} />}
          <Button variant="primary" onClick={handleAddImages}>
            Adicionar Imagens
          </Button>
          <Button variant="success" onClick={handleStartCarousel}>
            Iniciar Carrossel
          </Button>
        </Controls>
      </Header>

      <main>
        <ImageGallery images={images} onDeleteImage={handleDeleteImage} />
      </main>

      {message.show && (
        <Message
        message={message.text}
        type={message.type}
        onClose={hideMessage}
        />
      )}
      <Logo src={LogoPath} alt="Logo" />
    </Container>
  );
};