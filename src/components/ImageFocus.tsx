import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface ImageFocusProps{
    src: string;
    alt: string;
    className?: string;
}

const ImageFocus: React.FC<ImageFocusProps> = ({src, alt, className = ''}) => {
    const [isFocused, setIsFocused] = useState(false);
    const thumbRef = useRef<HTMLImageElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if(event.key === 'Escape'){
                setIsFocused(false);
            }
        }

        const thumb = thumbRef.current;

        if(isFocused == true){
            closeRef.current?.focus();
            window.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        else{
            document.body.style.overflow = 'unset';
        }

        return() => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
            if (isFocused) thumb?.focus();
        }
    }, [isFocused]);
    
    return(
        <>
            <img
                ref={thumbRef}
                src={src}
                alt={alt}
                role="button"
                tabIndex={0}
                aria-label={`Ampliar: ${alt}`}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setIsFocused(true) } }}
                onClick={() => setIsFocused(true)}
                className={`${className} cursor-pointer hover:opacity-90 transition-opacity`}
                loading="lazy"
             />

             {/* Portal: o overlay precisa sair do carrossel. Ancestrais com transform fazem o position:fixed
                 se prender a eles (e não à tela), e o foco abria só dentro da div do carrossel. */}
             {isFocused && createPortal(
                <>
                    <div onClick={() => setIsFocused(false)}
                        onPointerDown={(e) => e.stopPropagation()}
                        onPointerUp={(e) => e.stopPropagation()}
                        role="dialog" aria-modal="true" aria-label={alt}
                        className="fixed inset-0 z-200 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm transition-opacity"
                    >
                        <button ref={closeRef} onClick={(e) => { e.stopPropagation();
                                                setIsFocused(false)
                                }}
                                className="absolute top-4 right-4 text-white text-4xl cursor-pointer hover:text-gray-300 transition-colors"
                                aria-label="Fechar imagem ampliada"
                        >
                            <X size={32} />
                        </button>
                        <img
                            src={src}
                            alt={alt}
                            onClick={(e) => e.stopPropagation()}
                            className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                        />
                    </div>
                </>,
                document.body
             )}
        </>

    )
}

export default ImageFocus;