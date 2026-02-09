import React from 'react';
import { Landmark, Clock, Calendar, AlertTriangle, ShieldCheck } from 'lucide-react';
import PaymentTimeline from '../components/PaymentTimeline';

const NEFT = () => {
    const neftStages = [
        {
            title: "Initiation",
            actor: "You (Sender)",
            description: "You add a beneficiary (takes 30 mins to activate) and submit a transfer request.",
            details: ["Add Beneficiary", "Wait 30 Mins (One-time)", "Submit Transfer"]
        },
        {
            title: "Processing",
            actor: "Your Bank",
            description: "Your bank debits your account. The transaction does NOT go instantly. It's queued for the next batch.",
            delay_info: "Waiting for next half-hourly batch (e.g., 10:00 AM, 10:30 AM...)"
        },
        {
            title: "Settlement",
            actor: "NEFT Service Center (RBI)",
            description: "RBI clears transactions in batches. All queued transactions are processed together.",
            highlight: true,
            details: ["Batch Processing", "Net Settlement"]
        },
        {
            title: "Confirmation",
            actor: "Beneficiary Bank",
            description: "The receiving bank credits the account. This usually happens within 2 hours of initiation.",
        }
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-purple-50 rounded-2xl mb-4">
                    <Landmark className="w-8 h-8 text-purple-600" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">National Electronic Funds Transfer (NEFT)</h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                    The reliable workhorse of Indian banking. Works in batches, making it perfect for planned payments like rent, salaries, or vendor payments.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Clock className="w-4 h-4" /> <span className="text-sm font-medium">Speed</span>
                        </div>
                        <div className="font-bold text-slate-900">30 mins - 2 hours</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <Calendar className="w-4 h-4" /> <span className="text-sm font-medium">Availability</span>
                        </div>
                        <div className="font-bold text-slate-900">24/7 (Since 2019)</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                            <ShieldCheck className="w-4 h-4" /> <span className="text-sm font-medium">Limit</span>
                        </div>
                        <div className="font-bold text-slate-900">No Limit (mostly)</div>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="bg-white rounded-3xl p-6 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-slate-900">The Batch Process</h2>
                    <p className="text-slate-500">Why NEFT takes longer than UPI/IMPS.</p>
                </div>
                <PaymentTimeline stages={neftStages} />
            </div>

            {/* Why use NEFT */}
            <div className="bg-purple-50 rounded-3xl p-8 border border-purple-100 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0 bg-white p-4 rounded-full shadow-sm">
                    <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-purple-900 mb-2">Why isn't it instant?</h3>
                    <p className="text-purple-700 leading-relaxed">
                        Think of NEFT like a bus service (scheduled departures), while UPI/IMPS is like a taxi (leaves immediately).
                        It's more efficient for the banking system to process huge numbers of transactions in bulk.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NEFT;
