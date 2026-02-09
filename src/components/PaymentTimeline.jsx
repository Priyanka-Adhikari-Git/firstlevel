import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const PaymentTimeline = ({ stages }) => {
    return (
        <div className="relative space-y-8 my-12">
            {/* Vertical Line */}
            <div className="absolute top-4 left-6 bottom-4 w-0.5 bg-slate-200 -z-10" />

            {stages.map((stage, index) => (
                <div key={index} className="relative pl-16 group">
                    {/* Number Indicator */}
                    <div className={`absolute left-0 top-1 w-12 h-12 flex items-center justify-center rounded-xl border-4 border-slate-50 text-base font-bold shadow-sm transition-transform group-hover:scale-105 ${stage.highlight
                            ? 'bg-brand-600 text-white shadow-brand-200'
                            : 'bg-white text-slate-500 border-slate-100'
                        }`}>
                        {index + 1}
                    </div>

                    {/* Content Card */}
                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${stage.highlight
                            ? 'bg-white border-brand-200 shadow-lg shadow-brand-100'
                            : 'bg-slate-50/50 border-slate-200/50 hover:bg-white hover:shadow-md'
                        }`}>
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className={`text-lg font-bold mb-1 ${stage.highlight ? 'text-brand-900' : 'text-slate-900'}`}>{stage.title}</h3>
                                <p className="text-sm text-slate-500 font-medium tracking-wide uppercase">{stage.actor}</p>
                            </div>
                            {stage.highlight && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700">
                                    Key Step
                                </span>
                            )}
                        </div>

                        <p className="text-slate-600 leading-relaxed mb-4">
                            {stage.description}
                        </p>

                        {/* Callout / Sub-steps */}
                        {stage.details && (
                            <div className="bg-slate-100/50 rounded-lg p-4 text-sm text-slate-600 space-y-2">
                                {stage.details.map((detail, i) => (
                                    <div key={i} className="flex gap-2">
                                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                                        <span>{detail}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Status/Delay Info */}
                        {stage.delay_info && (
                            <div className="mt-4 flex items-start gap-2 text-sm text-amber-700 bg-amber-50 rounded-lg p-3">
                                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <p>{stage.delay_info}</p>
                            </div>
                        )}

                        {/* Failure Info */}
                        {stage.failure_info && (
                            <div className="mt-4 flex items-start gap-2 text-sm text-rose-700 bg-rose-50 rounded-lg p-3">
                                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <p>{stage.failure_info}</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PaymentTimeline;
