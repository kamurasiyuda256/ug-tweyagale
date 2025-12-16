import React from 'react';
import { Lock, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';
import { VideoContent } from '../types';

interface PaymentModalProps {
  video: VideoContent;
  onConfirm: () => void;
  onCancel: () => void;
}

const ORDINARY_PAYMENT_LINK = "https://wallet.wearemarz.com/pay/f5bef794-6839-47dd-919b-7c2263f82fcf";
const VIP_PAYMENT_LINK = "https://wallet.wearemarz.com/pay/c0e5cb44-6e9d-46c2-908f-7aff77b284f6";

export const PaymentModal: React.FC<PaymentModalProps> = ({ video, onConfirm, onCancel }) => {
  const paymentUrl = video.tier === 'ORDINARY' ? ORDINARY_PAYMENT_LINK : VIP_PAYMENT_LINK;

  const handleOpenPayment = () => {
    window.open(paymentUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all">
        {/* Header */}
        <div className={`p-6 text-center text-white ${video.tier === 'VIP' ? 'bg-amber-600' : 'bg-indigo-600'}`}>
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-inner ${video.tier === 'VIP' ? 'bg-amber-500' : 'bg-indigo-500'}`}>
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold">Unlock {video.tier} Group</h2>
          <p className="text-indigo-100 mt-1 opacity-90">Pay once to access all {video.tier} videos</p>
        </div>

        {/* Body */}
        <div className="p-8">
          <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-6">
            <div>
              <p className="text-sm text-gray-500">Access Level</p>
              <p className="font-semibold text-gray-800 line-clamp-1">{video.tier} GROUP</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Price</p>
              <p className={`text-xl font-bold ${video.tier === 'VIP' ? 'text-amber-600' : 'text-indigo-600'}`}>
                {video.price.toLocaleString()} UGX
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center mb-6">
             <p className="text-gray-600 text-sm mb-4">Click the button below to pay via Marz Wallet.</p>
             <Button 
               onClick={handleOpenPayment}
               className={`w-full justify-center ${video.tier === 'VIP' ? '!bg-amber-600 hover:!bg-amber-500' : ''}`}
             >
               Pay Now <ExternalLink className="w-4 h-4" />
             </Button>
             <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-gray-400">
               <ShieldCheck className="w-3 h-3" />
               Secure transaction
             </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-sm text-gray-500 mb-2">Already completed the payment?</p>
            <Button 
              onClick={onConfirm} 
              variant="secondary"
              className="w-full justify-center !bg-green-600 hover:!bg-green-500 !text-white"
            >
              <CheckCircle2 className="w-4 h-4" />
              I have completed payment
            </Button>
          </div>

          <Button 
            variant="ghost" 
            onClick={onCancel}
            className="w-full !bg-transparent hover:!bg-gray-100 !text-gray-500"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};