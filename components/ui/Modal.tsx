import React from 'react';

// Dummy HeroIcon component since we can't import the library
const XMarkIconSolid: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
);


interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
      <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center backdrop-blur-sm" aria-modal="true" role="dialog">
        <div className="bg-dark rounded-lg shadow-xl w-full max-w-md m-4 border border-gray-700 transform transition-all">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-light">{title}</h3>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-light"
            >
              <XMarkIconSolid className="h-6 w-6" />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
  );
};

export default Modal;