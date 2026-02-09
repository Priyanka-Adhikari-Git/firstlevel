import React from 'react';
import { Send, Server, CheckCircle, ArrowRight } from 'lucide-react';

const homeStages = [
    {
        id: 1,
        title: "Initiation",
        description: "You click 'Pay'. Your bank validates balance.",
        icon: Send,
        color: "bg-blue-100 text-blue-600",
        borderColor: "border-blue-200"
    },
    {
        id: 2,
        title: "Processing",
        description: "Money moves through NPCI/Switch to recipient's bank.",
        icon: Server,
        color: "bg-amber-100 text-amber-600",
        borderColor: "border-amber-200"
    },
    {
        id: 3,
        title: "Settlement",
        description: "Banks exchange actual money (often later batches).",
        icon: ArrowRight,
        color: "bg-purple-100 text-purple-600",
        borderColor: "border-purple-200"
    },
    {
        id: 4,
        title: "Confirmation",
        description: "You get the 'Success' SMS/Notification.",
        icon: CheckCircle,
        color: "bg-emerald-100 text-emerald-600",
        borderColor: "border-emerald-200"
    }
];

const PaymentStagesHome = () => {
    return (
        <div className="relative py-12">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[3.5rem] left-0 right-0 h-0.5 bg-slate-200 -z-10 mx-10" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {homeStages.map((stage, index) => (
                    <div key={stage.id} className="relative group">
                        <div className="flex flex-col items-center text-center">
                            {/* Icon Circle */}
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm border ${stage.color} ${stage.borderColor} transition-transform group-hover:scale-110 bg-white z-10`}>
                                <stage.icon className="w-8 h-8" />
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{stage.id}. {stage.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed px-2">
                                {stage.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="inline-block px-4 py-2 bg-slate-100 text-slate-600 text-sm rounded-full border border-slate-200">
                    ℹ️ Most failures happen at <span className="font-semibold text-slate-900">Stage 2</span>
                </p>
            </div>
        </div>
    );
};

export default PaymentStagesHome;
