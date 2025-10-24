import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { MessageType } from '@renderer/types';

interface MessageProps {
  message: string;
  type: MessageType;
  duration?: number;
  onClose: () => void;
}

const MessageContainer = styled.div<{ type: MessageType; isclosing: boolean }>`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 20px;
  border-radius: 5px;
  color: white;
  font-weight: 600;
  z-index: 1000;
  animation: ${props => props.isclosing ? 'slideOut 0.3s ease' : 'slideIn 0.3s ease'};
  background-color: ${props => {
    switch (props.type) {
      case 'success': return '#27ae60';
      case 'error': return '#e74c3c';
      case 'warning': return '#f39c12';
      case 'info': return '#3498db';
      default: return '#3498db';
    }
  }};
`;

export const Message: React.FC<MessageProps> = ({ 
  message, 
  type, 
  duration = 3000, 
  onClose 
}) => {
  const [isclosing, setIsclosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsclosing(true);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <MessageContainer type={type} isclosing={isclosing}>
      {message}
    </MessageContainer>
  );
};