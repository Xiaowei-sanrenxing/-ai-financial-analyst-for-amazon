
import React from 'react';
import { Loader } from './UILoader';

interface GenerateButtonProps {
    onClick: () => void;
    isLoading: boolean;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, isLoading }) => {
    return (
        <button 
            onClick={onClick}
            disabled={isLoading}
            className="w-full flex items-center justify-center bg-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:bg-orange-300 disabled:cursor-not-allowed disabled:scale-100"
        >
            {isLoading ? (
                <>
                    <Loader isButtonLoader={true} />
                    <span className="ml-2">分析中... (Analyzing...)</span>
                </>
            ) : (
                <>
                    <SparklesIcon />
                    <span className="ml-2">生成分析报告 (Generate Analysis)</span>
                </>
            )}
        </button>
    );
}

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm8 0a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0V6h-1a1 1 0 110-2h1V3a1 1 0 011-1zM5 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 11a1 1 0 012 0v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1z" clipRule="evenodd" />
    </svg>
)