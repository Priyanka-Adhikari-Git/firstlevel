import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-6">
                    <div className="flex items-center space-x-2 text-slate-500 text-sm font-medium">
                        <span>Made with</span>
                        <Heart className="h-4 w-4 text-rose-500 fill-current animate-pulse" />
                        <span>for financial literacy in India</span>
                    </div>

                    <div className="h-px w-12 bg-slate-200" />

                    <p className="text-center text-xs text-slate-400 max-w-lg leading-relaxed">
                        firstlevel.in is an educational project. We do not process payments, access bank accounts, or store personal data.
                        All information is for educational purposes only.
                    </p>
                    <p className="text-center text-xs text-slate-400">
                        &copy; {new Date().getFullYear()} firstlevel.in. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
