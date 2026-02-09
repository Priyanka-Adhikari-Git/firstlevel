import React from 'react';
import { Heart, Info } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
            <div className="bg-brand-50 h-20 w-20 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
                <Info className="h-10 w-10 text-brand-600" />
            </div>

            <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">About firstlevel.in</h1>

            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light">
                We built this platform to demystify the Indian payments ecosystem.
                Millions of transactions happen every day, but few understand what happens behind the scenes.
            </p>

            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 text-left">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Our Mission</h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                    To provide simple, jargon-free explanations of financial technologies so that everyone can transact with confidence.
                </p>

                <h2 className="text-lg font-bold text-slate-900 mb-4">Disclaimer</h2>
                <p className="text-slate-600 leading-relaxed">
                    This website is a personal educational project. We are not affiliated with NPCI, any bank, or financial institution.
                    Information provided here is based on public knowledge and may change. Always verify with your official bank channels.
                </p>
            </div>
        </div>
    );
};

export default About;
