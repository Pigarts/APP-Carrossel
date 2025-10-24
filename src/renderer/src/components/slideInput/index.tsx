import  { useState } from 'react';
import { Container, Input, Label } from './styles';

interface SlideInputProps {
    value?: number;
    onChange?: (value: number) => void;
}

export const SlideInput = ({

    value: controlledValue,
    onChange,

}: SlideInputProps ) => {
    const [internalValue, setInternalValue] = useState<number>(5);
    
    const currentValue = controlledValue !== undefined ? controlledValue : internalValue;
    
    const handleChange = (e:number) => {
       const newValue = e;
        if (controlledValue === undefined) {
            setInternalValue(newValue);
        }
        onChange?.(newValue);
    };

    return (
        <Container>
            <Label>Tempo de tela: (SEGUNDOS):</Label>
            <Input
                type="number"
                value={currentValue}
                onChange={(e) => {
                    console.log('Valor alterado:', typeof(e.target.value));
                    if (e.target.value === '' || Number(e.target.value) < 1) {
                        handleChange(1);
                        return;
                    } else {
                        handleChange(Number(e.target.value));
                    }
                }}
                max={60}
                defaultValue={5}
                min={1}
                placeholder='tempo de exibição(SEGUNDOS)'
                />
        </Container>
     
    );
};

export default SlideInput;