import React from 'react';
import { Smartphone, Zap, Clock, ShieldCheck, AlertTriangle } from 'lucide-react';
import PaymentTimeline from '../components/PaymentTimeline';

const UPI = () => {
    const upiStages = [
        {
            title: "Initiation",
            actor: "You (Sender)",
            description: "You scan a QR code or enter a UPI ID and authorize with your PIN.",
            details: ["Enter Amount", "Enter UPI PIN"]
        },
        {
            title: "Processing",
            actor: "Your Bank (PSP)",
            description: "Your bank verifies your balance and the PIN validity.",
            failure_info: "Wrong PIN or Insufficient Funds cause failure here."
        },
        {
            title: "Settlement",
            actor: "NPCI / Switch",
            description: "The National Payments Corporation of India (NPCI) switches the transaction to the receiver's bank.",
            highlight: true,
            delay_info: "If NPCI servers are busy, money can be deducted but not received. Auto-refunds in 24-48hrs."
        },
        {
            title: "Confirmation",
            actor: "Receiver's Bank",
            description: "Money is credited to the receiver's account and both parties get an SMS.",
            details: ["SMS Notification", "App Success Screen"]
        }
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-brand-50 rounded-2xl mb-4">
                    <Smartphone className="w-8 h-8 text-brand-600" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Unified Payments Interface (UPI)</h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                    India's favorite payment method. Built for speed, mobile-first usage, and zero transaction fees for personal use.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Clock className="w-4 h-4" /> <span className="text-sm font-medium">Speed</span>
                        </div>
                        <div className="font-bold text-slate-900">Instant</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Zap className="w-4 h-4" /> <span className="text-sm font-medium">Limit</span>
                        </div>
                        <div className="font-bold text-slate-900">₹1 Lakh / day</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <ShieldCheck className="w-4 h-4" /> <span className="text-sm font-medium">Cost</span>
                        </div>
                        <div className="font-bold text-slate-900">Free</div>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="bg-white rounded-3xl p-6 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-slate-900">The Payment Journey</h2>
                    <p className="text-slate-500">What actually happens in the backend when you tap 'Pay'.</p>
                </div>
                <PaymentTimeline stages={upiStages} />
            </div>

            {/* Common Issues / Footer info */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                    <h3 className="text-lg font-bold text-amber-800 mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" /> Money Deducted but Failed?
                    </h3>
                    <p className="text-amber-700 text-sm leading-relaxed">
                        This usually happens at <strong>Stage 3 (Settlement)</strong>. If the receiving bank doesn't acknowledge the credit quickly, the transaction times out.
                        <br /><br />
                        <strong>Solution:</strong> Wait 48 hours. The system is designed to auto-refund failed transactions.
                    </p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Did you know?</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        UPI handles more transactions daily than many global card networks. It relies on a unique alias (VPA) so you don't have to share bank account numbers.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UPI;
