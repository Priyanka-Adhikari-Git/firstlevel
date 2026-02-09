import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Globe, Zap, Clock } from 'lucide-react';
import PaymentStagesHome from '../components/PaymentStagesHome';

const Home = () => {
    return (
        <div className="space-y-20 md:space-y-32">
            {/* Hero Section */}
            <section className="text-center space-y-8 pt-10 md:pt-20">
                <div className="space-y-4 max-w-3xl mx-auto">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium mb-4 border border-brand-100">
                        <span className="flex h-2 w-2 rounded-full bg-brand-600 mr-2"></span>
                        Simplified for everyone
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
                        Understand how <span className="text-brand-600">money moves</span>.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Demystifying UPI, IMPS, NEFT, and International payments.
                        No jargon, just clear visual timelines of where your money goes.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/upi"
                        className="px-8 py-3.5 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 hover:shadow-xl hover:-translate-y-0.5"
                    >
                        Start with UPI
                    </Link>
                    <a
                        href="#methods"
                        className="px-8 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all hover:border-slate-300"
                    >
                        Explore all methods
                    </a>
                </div>
            </section>

            {/* 4 Stages Section */}
            <section className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">The Universal Payment Flow</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Whether you use Google Pay, Net Banking, or SWIFT, every digital payment goes through these same 4 fundamental stages.
                    </p>
                </div>
                <PaymentStagesHome />
            </section>

            {/* Payment Methods Grid */}
            <section id="methods" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Payment Systems</h2>
                    <p className="text-slate-600">Click below to see the specific timeline for each method.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
                    <MethodCard
                        to="/upi"
                        icon={Smartphone}
                        title="UPI"
                        description="Instant real-time payments using Virtual Payment Addresses. Great for daily transactions."
                        color="text-blue-600"
                        bg="bg-blue-50"
                    />
                    <MethodCard
                        to="/imps"
                        icon={Zap}
                        title="IMPS"
                        description="Immediate Payment Service. Instant inter-bank transfers available 24/7."
                        color="text-amber-600"
                        bg="bg-amber-50"
                    />
                    <MethodCard
                        to="/neft"
                        icon={Clock}
                        title="NEFT"
                        description="National Electronic Funds Transfer. Processed in batches, not instantly."
                        color="text-emerald-600"
                        bg="bg-emerald-50"
                    />
                    <MethodCard
                        to="/international"
                        icon={Globe}
                        title="International (SWIFT)"
                        description="Cross-border payments utilizing the SWIFT network and correspondent banking."
                        color="text-indigo-600"
                        bg="bg-indigo-50"
                    />
                </div>
            </section>
        </div>
    );
};

const MethodCard = ({ to, icon: Icon, title, description, color, bg }) => (
    <Link to={to} className="group relative bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div className={`inline-flex p-3 rounded-xl ${bg} ${color} mb-6`}>
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
            {title}
        </h3>
        <p className="text-slate-600 leading-relaxed mb-6">
            {description}
        </p>
        <div className="flex items-center text-sm font-semibold text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
            View Timeline <ArrowRight className="ml-2 w-4 h-4" />
        </div>
    </Link>
);

export default Home;
