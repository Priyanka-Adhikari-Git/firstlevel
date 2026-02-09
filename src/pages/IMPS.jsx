import React from 'react';
import { RefreshCcw, Zap, Shield, AlertCircle, Clock, Banknote } from 'lucide-react';
import PaymentTimeline from '../components/PaymentTimeline';

const IMPS = () => {
    const impsStages = [
        {
            title: "Initiation",
            actor: "You (Sender)",
            description: "You enter the Beneficiary Account Number + IFSC Code (or MMID) and confirm via OTP.",
            details: ["Enter Account + IFSC", "OTP Verification"]
        },
        {
            title: "Processing",
            actor: "Your Bank",
            description: "Your bank debits your account and sends the instruction to the IMPS Switch.",
        },
        {
            title: "Settlement",
            actor: "IMPS Switch (NPCI)",
            description: "The switch instantly routes money to the beneficiary bank. Available 24/7/365.",
            highlight: true,
            delay_info: "Rarely fails, but if the switch is down, money is refunded instantly."
        },
        {
            title: "Confirmation",
            actor: "Beneficiary Bank",
            description: "The receiving bank credits the account and sends a reference number (RRN).",
            details: ["Instant Credit", "SMS Confirmation with RRN"]
        }
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-indigo-50 rounded-2xl mb-4">
                    <RefreshCcw className="w-8 h-8 text-indigo-600" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Immediate Payment Service (IMPS)</h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                    The backbone of instant inter-bank transfers. Works 24/7, even on bank holidays, making it perfect for urgent transfers.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Clock className="w-4 h-4" /> <span className="text-sm font-medium">Speed</span>
                        </div>
                        <div className="font-bold text-slate-900">Real-time</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Zap className="w-4 h-4" /> <span className="text-sm font-medium">Limit</span>
                        </div>
                        <div className="font-bold text-slate-900">up to ₹5 Lakhs</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Banknote className="w-4 h-4" /> <span className="text-sm font-medium">Cost</span>
                        </div>
                        <div className="font-bold text-slate-900">₹2.5 - ₹15 (+GST)</div>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="bg-white rounded-3xl p-6 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-slate-900">The Payment Journey</h2>
                    <p className="text-slate-500">Why IMPS is different from NEFT and RTGS.</p>
                </div>
                <PaymentTimeline stages={impsStages} />
            </div>

            {/* Use Case */}
            <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100 text-center">
                <h3 className="text-xl font-bold text-indigo-900 mb-2">When to use IMPS?</h3>
                <p className="text-indigo-700 max-w-2xl mx-auto">
                    Use IMPS when the amount is higher than your UPI limit (usually &gt; ₹1 Lakh) but you still need the money to reach instantly.
                    It creates an immediate reference number (RRN) which is useful for tracking.
                </p>
            </div>
        </div>
    );
};

export default IMPS;
