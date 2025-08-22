import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export default function SuccessModal({ isOpen, onClose, title, message }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-mystical-midnight border border-mystical-gold/50 rounded-2xl max-w-md text-center">
        <div className="text-green-400 text-5xl mb-4">
          <i className="fas fa-check-circle"></i>
        </div>
        <h3 className="text-2xl font-serif font-bold text-mystical-gold mb-4">{title}</h3>
        <p className="text-mystical-cream/80 mb-6">{message}</p>
        <button 
          onClick={onClose}
          className="bg-gradient-to-r from-mystical-gold to-mystical-accent text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300"
          data-testid="button-close-success-modal"
        >
          Fermer
        </button>
      </DialogContent>
    </Dialog>
  );
}
