import React from 'react';
import { Loader } from './UILoader';

interface UIExportButtonProps {
    onClick: () => void;
    isLoading: boolean;
}

export const UIExportButton: React.FC<UIExportButtonProps> = ({ onClick, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="flex items-center justify-center space-x-2 min-w-[120px] text-sm text-stone-600 bg-white border border-stone-300 rounded-lg px-3 py-1.5 hover:bg-stone-50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:bg-stone-100 disabled:cursor-wait"
    >
      {isLoading ? (
          <>
            <Loader isButtonLoader={true} className="text-stone-500" />
            <span>Exporting...</span>
          </>
      ) : (
          <>
            <DownloadIcon />
            <span>Export PDF</span>
          </>
      )}
    </button>
  );
};

const DownloadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);