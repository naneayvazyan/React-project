import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import Icon from './Icon';

interface ModalProps {
    children: React.ReactNode;
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    title?: string;
    className?: string;
}

const modalRoot = document.getElementById('portal-root') as HTMLElement;

export const Modal: React.FC<ModalProps> = ({ children, isOpen, setIsOpen, title, className = '' }) => {
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen || !modalRoot) return null;

    return ReactDOM.createPortal(
        <div className='fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 backdrop-blur-sm'>
            <div className={`bg-gray-950 w-full max-w-[600px] rounded-lg px-[26px] pt-4 pb-5 shadow-xl flex flex-col gap-[27px] ${className} border border-[#808080] border-opacity-[0.17]`}>
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-white ">{title}</h2>
                    <Icon
                        name="Close"
                        className="text-gray-450 cursor-pointer"
                        onClick={() => setIsOpen(false)}
                    />
                </div>
                <div>{children}</div>
            </div>
        </div>,
        modalRoot,
    );
};
