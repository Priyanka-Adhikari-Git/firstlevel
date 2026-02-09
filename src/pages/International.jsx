import React from 'react';
import { Globe, Plane, DollarSign, Clock, Building } from 'lucide-react';
import PaymentTimeline from '../components/PaymentTimeline';

const International = () => {
    const swiftStages = [
        {
            title: "Initiation",
            actor: "You (Sender)",
            description: "You submit a Wire Transfer Request with SWIFT network details (IBAN/SWIFT Code).",
            details: ["Submit Form A2 (India)", "Beneficiary Details"]
        },
        {
            title: "Processing (Domestic)",
            actor: "Your Bank (Sending)",
            description: "Your bank debits your account and performs AML/Fraud checks. Money leaves your country.",
        },
        {
            title: "Settlement (The Chain)",
            actor: "Intermediary Banks",
            description: "Money moves through a chain of 'Correspondent Banks' (Nostro/Vostro accounts).",
            highlight: true,
            delay_info: "Each hop takes time (1-2 days) and may deduct a small 'lifting fee'.",
            failure_info: "Incorrect SWIFT code can cause money to be stuck here for weeks."
        },
        {
            title: "Confirmation",
            actor: "Receiver's Bank",
            description: "The final bank receives funds, converts currency (if needed), and credits the receiver.",
        }
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-orange-50 rounded-2xl mb-4">
                    <Globe className="w-8 h-8 text-orange-600" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">International Payments (SWIFT)</h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                    Moving money across borders is a journey through the correspondent banking network. It's slower, more expensive, but secure.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Clock className="w-4 h-4" /> <span className="text-sm font-medium">Time</span>
                        </div>
                        <div className="font-bold text-slate-900">1 - 5 Days</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <DollarSign className="w-4 h-4" /> <span className="text-sm font-medium">Cost</span>
                        </div>
                        <div className="font-bold text-slate-900">High (₹500+)</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Building className="w-4 h-4" /> <span className="text-sm font-medium">Method</span>
                        </div>
                        <div className="font-bold text-slate-900">Wire / SWIFT</div>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="bg-white rounded-3xl p-6 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-slate-900">The SWIFT Network Journey</h2>
                    <p className="text-slate-500">Why international transfers feel like a black box.</p>
                </div>
                <PaymentTimeline stages={swiftStages} />
            </div>

            {/* Pro Tip */}
            <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0 bg-white p-4 rounded-full shadow-sm">
                    <Plane className="w-8 h-8 text-orange-600" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-orange-900 mb-2">Modern Alternatives</h3>
                    <p className="text-orange-800 leading-relaxed">
                        Apps like Wise or Remitly are faster because they don't actually move money across borders for every transaction.
                        They use local accounts in each country to "swap" money, bypassing the slow SWIFT network.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default International;
