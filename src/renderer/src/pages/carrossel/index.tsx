import { useState, useEffect, useCallback } from 'react';
import { ImageInfo, MessageType } from '../../types';
import { CarouselContainer, EmptyState, Image, Logo, Slide } from './styles';
import { Message } from '@renderer/components/messages';
import LogoPath from '../../assets/qr_linktree copiar.png';

interface MessageState {
  text: string;
  type: MessageType;
  show: boolean;
}

export const Carousel = () => {
  const [images, setImages] = useState<ImageInfo[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionTime, setTransitionTime] = useState<number>(5000);
  const [message, setMessage] = useState<MessageState>({
    text: '',
    type: 'info',
    show: false
  });

  const getTimeInterval = async () => {
    const interval = await window.api.getTimeInterval();
    return interval;
  }

  const handleSetTimeInterval = async (): Promise<number> => {
    try {
    const newInterval = await window.api.getTimeInterval();
    showMessage(`Novo intervalo definido: ${(newInterval / 1000)} segundos`, 'success');
    return newInterval;
    } catch (error) {
      console.error('Erro ao definir intervalo de tempo:', error);
      showMessage('Erro ao definir intervalo de tempo', 'error');
      return transitionTime;
    }
  };

  window.api.on('config-updated', async () => {
    const newInterval = await handleSetTimeInterval();
    showMessage(`Novo intervalo definido: ${(newInterval / 1000)} segundos`, 'success');
  });

  window.api.on('carrossel-paused', (state) => {
    setIsPaused(state);
    showMessage(`Carrossel ${!state ? 'rolando' : 'pausado'}`, 'success');
  });

  window.api.on('images-updated', (newImages) => {
    setImages(newImages);
    showMessage(`Imagens atualizadas: ${newImages.length}`, 'success');
  });


  useEffect(() => {
    const updateTransitionTime = async () => {
      const interval = await getTimeInterval();
      setTransitionTime(interval);
    };

    updateTransitionTime();
  }, []);

  useEffect(() => {
    if (!isPaused && images.length > 0) {
      const intervalId = setInterval(nextImage, transitionTime);
      return () => clearInterval(intervalId);
    } else {
      return;
    }
  }, [transitionTime, isPaused, images.length]);

  useEffect(() => {
    const handleConfigUpdate = async () => {
      const newInterval = await getTimeInterval();
      setTransitionTime(newInterval);
    };
    window.api.on('config-updated', handleConfigUpdate);

    return () => {
      window.api.off('config-updated', handleConfigUpdate);
    };
  }, []);

  const loadImages = useCallback(async () => {
    try {
      const imageList = await window.api.getImages();
      setImages(imageList);
    } catch (error) {
      console.error('Erro ao carregar imagens:', error);
    }
  }, []);


  const nextImage = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
  }, [images.length]);

  const previousImage = useCallback(() => {
    setCurrentIndex(prevIndex =>
      (prevIndex - 1 + images.length) % images.length
    );
  }, [images.length]);

  const closeCarousel = useCallback(() => {
    window.api.closeCarousel();
  }, []);

  const handlePause = useCallback(async () => {
    const pause = await window.api.pause();
    setIsPaused(pause);
    console.log("PAUSE CLICKED", pause);
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowLeft':
        previousImage();
        break;
      case 'ArrowRight':
        nextImage();
        break;
      case 'Escape':
        closeCarousel();
        break;
      case 'p':
        handlePause();
        break;
    }
  }, [previousImage, nextImage, closeCarousel]);

  const showMessage = useCallback((text: string, type: MessageType = 'info') => {
    setMessage({ text, type, show: true });
  }, []);

  const hideMessage = useCallback(() => {
    setMessage(prev => ({ ...prev, show: false }));
  }, []);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);



  if (images.length === 0) {
    return (
      <CarouselContainer>
        <EmptyState>
          <p>Nenhuma imagem disponível</p>
        </EmptyState>
        <Logo src={LogoPath} alt="Logo" />
        {message.show && (
          <Message
            message={message.text}
            type={message.type}
            onClose={hideMessage}
          />
        )}
      </CarouselContainer>
    );
  }

  return (
    <CarouselContainer>
      {images.map((image, index) => (
        <Slide key={image.name} isActive={index === currentIndex}>
          <Image src={`${image.base64}`} alt={image.name} />
        </Slide>
      ))}
      {message.show && (
        <Message
          message={message.text}
          type={message.type}
          onClose={hideMessage}
        />
      )}
    </CarouselContainer>
  );
};