import React from 'react';


interface SidebarFooterProps {
    width: number;
    onResetAndSave: () => void;
}

export const SidebarFooter: React.FC<SidebarFooterProps> = ({ width, onResetAndSave }) => (
    <div className='hidden lg:flex items-center justify-between pt-2 border-t border-slate-800/70 text-[10px] font-mono text-slate-500 mt-auto'>
        <span>Genişlik: {width}px (Sürükle-Boyutlandır)</span>
        <button
            type='button'
            onClick={onResetAndSave}
            className='text-slate-400 hover:text-cyan-400 underline'
        >
            Sıfırla
        </button>
    </div>

);