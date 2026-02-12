'use client';

import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Smartphone, Globe, ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';

const PaymentPage = () => {
    const router = useRouter();
    const [selectedMethod, setSelectedMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            alert('Payment Successful! (Mock)');
            router.push('/'); // Go to dashboard/home after payment
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#02040a] text-white font-sans selection:bg-[#A3D861] selection:text-black flex flex-col items-center justify-center p-4">

            {/* Background Effects */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#0395B2] opacity-10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#A3D861] opacity-5 rounded-full blur-[100px]"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>

            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Payment Methods */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-[#0a0f1a] border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Lock className="text-[#A3D861]" size={24} />
                            Secure Checkout
                        </h2>

                        <div className="space-y-4">
                            <label
                                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${selectedMethod === 'card' ? 'bg-white/10 border-[#A3D861]' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
                                onClick={() => setSelectedMethod('card')}
                            >
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'card' ? 'border-[#A3D861]' : 'border-gray-500'}`}>
                                    {selectedMethod === 'card' && <div className="w-2.5 h-2.5 bg-[#A3D861] rounded-full"></div>}
                                </div>
                                <div className="p-2 bg-white/5 rounded-lg"><CreditCard size={24} className="text-white" /></div>
                                <div>
                                    <h3 className="font-semibold text-white">Credit / Debit Card</h3>
                                    <p className="text-xs text-gray-400">Visa, Mastercard, Amex</p>
                                </div>
                            </label>

                            <label
                                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${selectedMethod === 'upi' ? 'bg-white/10 border-[#A3D861]' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
                                onClick={() => setSelectedMethod('upi')}
                            >
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'upi' ? 'border-[#A3D861]' : 'border-gray-500'}`}>
                                    {selectedMethod === 'upi' && <div className="w-2.5 h-2.5 bg-[#A3D861] rounded-full"></div>}
                                </div>
                                <div className="p-2 bg-white/5 rounded-lg"><Smartphone size={24} className="text-white" /></div>
                                <div>
                                    <h3 className="font-semibold text-white">UPI / QR Code</h3>
                                    <p className="text-xs text-gray-400">Google Pay, PhonePe, Paytm</p>
                                </div>
                            </label>

                            <label
                                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${selectedMethod === 'netbanking' ? 'bg-white/10 border-[#A3D861]' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
                                onClick={() => setSelectedMethod('netbanking')}
                            >
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'netbanking' ? 'border-[#A3D861]' : 'border-gray-500'}`}>
                                    {selectedMethod === 'netbanking' && <div className="w-2.5 h-2.5 bg-[#A3D861] rounded-full"></div>}
                                </div>
                                <div className="p-2 bg-white/5 rounded-lg"><Globe size={24} className="text-white" /></div>
                                <div>
                                    <h3 className="font-semibold text-white">Net Banking</h3>
                                    <p className="text-xs text-gray-400">All major banks supported</p>
                                </div>
                            </label>
                        </div>

                        {selectedMethod === 'card' && (
                            <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Card Number</label>
                                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-[#050a14] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#A3D861] transition-colors text-white placeholder:text-gray-600" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Expiry Date</label>
                                        <input type="text" placeholder="MM/YY" className="w-full bg-[#050a14] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#A3D861] transition-colors text-white placeholder:text-gray-600" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">CVC</label>
                                        <input type="text" placeholder="123" className="w-full bg-[#050a14] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#A3D861] transition-colors text-white placeholder:text-gray-600" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Cardholder Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-[#050a14] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#A3D861] transition-colors text-white placeholder:text-gray-600" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-[#0a0f1a] border border-white/10 rounded-2xl p-6 shadow-2xl sticky top-8">
                        <h3 className="text-xl font-bold mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6 pb-6 border-b border-white/10">
                            <div className="flex justify-between items-start">
                                <span className="text-gray-400 text-sm">Course Registration Fee</span>
                                <span className="font-semibold">$499.00</span>
                            </div>
                            <div className="flex justify-between items-start">
                                <span className="text-gray-400 text-sm">Processing Fee</span>
                                <span className="font-semibold">$0.00</span>
                            </div>
                            <div className="flex justify-between items-start text-[#A3D861]">
                                <span className="text-sm">Discount (Welcome Offer)</span>
                                <span className="font-semibold">-$50.00</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-8">
                            <span className="text-lg font-bold">Total</span>
                            <span className="text-2xl font-black text-white">$449.00</span>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="w-full bg-[#A3D861] hover:bg-[#A3D861]/90 text-black font-black text-lg py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(163,216,97,0.39)] hover:shadow-[0_6px_20px_rgba(163,216,97,0.23)] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? (
                                <>Processing...</>
                            ) : (
                                <>Pay Now <ArrowRight size={20} /></>
                            )}
                        </button>

                        <div className="mt-6 flex justify-center gap-4 text-gray-500">
                            <ShieldCheck size={18} />
                            <span className="text-xs font-medium">256-bit SSL Secure Payment</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PaymentPage;
