import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Card } from './Card.js';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = 'md',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative z-10 w-full ${maxWidthClasses[maxWidth]} transition-all transform animate-in fade-in-0 zoom-in-95 duration-200`}
      >
        <Card variant="glass" padding="none" className="overflow-hidden shadow-2xl border border-outline-variant">
          <div className="px-6 py-5 border-b border-surface-container-highest/80 flex items-center justify-between bg-surface-container-low/50">
            <div>
              <h3 className="text-lg font-bold text-on-surface tracking-tight">{title}</h3>
              {description && (
                <p className="text-xs text-on-surface-variant mt-0.5">{description}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">{children}</div>
        </Card>
      </div>
    </div>
  );
};
