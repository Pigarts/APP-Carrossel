import { createContext, useContext, useState, useCallback, useLayoutEffect } from "react";

interface CarouselContextType {
    currentIndex: number;
    isPaused: boolean;
    nextImage: () => void;
    previousImage: () => void;
    imagesLength: number;
    handlePause: () => Promise<void>;
}

const CarouselContext = createContext<CarouselContextType | undefined>(undefined);

export const CarouselProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const handlePause = async () => {
        const state = await window.api.pause();
        setIsPaused(state);
    }

    const [imagesLength, setImagesLength] = useState(0); // Você pode ajustar isso conforme necessário
    const getImagesLength = async () => {
        const length = await window.api.getImages();
        setImagesLength(length.length);
    };
    
    const nextImage = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % imagesLength);
        console.log("NEXT");
    }, [imagesLength]);

    const previousImage = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex - 1 + imagesLength) % imagesLength);
        console.log("BACK");
    }, [imagesLength]);

    useLayoutEffect(() => {
        getImagesLength();
    }, []);

    return (
        <CarouselContext.Provider value={{ currentIndex, isPaused, nextImage, previousImage, handlePause, imagesLength }}>
            {children}
        </CarouselContext.Provider>
    );
};

export const useCarousel = () => {
    const context = useContext(CarouselContext);
    if (!context) throw new Error("useCarousel deve ser usado dentro de CarouselProvider");
    return context;
};
