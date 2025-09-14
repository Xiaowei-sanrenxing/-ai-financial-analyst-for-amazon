
import React from 'react';

interface AccordionItemProps {
  title: string;
  sectionId: number;
  isOpen: boolean;
  setIsOpen: (id: number) => void;
  children: React.ReactNode;
  icon: React.ReactNode;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, sectionId, isOpen, setIsOpen, children, icon }) => {
  const toggleOpen = () => {
    setIsOpen(isOpen ? 0 : sectionId);
  };

  return (
    <div className="border border-stone-200/80 rounded-xl overflow-hidden transition-all duration-300">
      <button 
        onClick={toggleOpen}
        className="w-full flex justify-between items-center p-4 text-left font-semibold text-stone-700 bg-stone-50/50 hover:bg-stone-100/70"
      >
        <div className="flex items-center space-x-3">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${isOpen ? 'bg-orange-100 text-orange-600' : 'bg-stone-200 text-stone-500'}`}>
            {icon}
          </div>
          <span>{title}</span>
        </div>
        <ChevronDownIcon isOpen={isOpen} />
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 bg-white border-t border-stone-200/60">
          {children}
        </div>
      </div>
    </div>
  );
};

const ChevronDownIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

export const BriefcaseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
    </svg>
);

export const FactoryIcon: React.FC = () => <span className="font-bold text-sm">1</span>;
export const CoinsIcon: React.FC = () => <span className="font-bold text-sm">2</span>;
export const HandCoinsIcon: React.FC = () => <span className="font-bold text-sm">3</span>;
export const PercentIcon: React.FC = () => <span className="font-bold text-sm">4</span>;
