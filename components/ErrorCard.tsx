import React from 'react';
import { MediaError } from '../types';
import { ExclamationTriangleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

interface ErrorCardProps {
    errorData: MediaError;
    onRetry: () => void;
}

const ErrorCard: React.FC<ErrorCardProps> = ({ errorData, onRetry }) => {
    return (
        <div className="w-full max-w-lg animate-fade-in-up bg-red-900/20 backdrop-blur-md border border-red-500/60 rounded-4xl p-6 text-center shadow-lg shadow-red-500/20">
            <div className="flex flex-col items-center justify-center">
                <ExclamationTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Oops! Something went wrong.</h3>
                <p className="text-red-300/80 mb-1">
                    <span className="font-semibold">Error:</span> {errorData.error}
                </p>
                <p className="text-white/50 break-all text-xs mb-6">
                    URL: {errorData.url}
                </p>
                <button 
                    onClick={onRetry}
                    className="font-heading font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-full px-6 py-3 transition-all duration-300 hover:scale-105 hover:shadow-md hover:shadow-red-500/50 flex items-center justify-center gap-2"
                >
                    <ArrowPathIcon className="w-5 h-5" />
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default ErrorCard;
