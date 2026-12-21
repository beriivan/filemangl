import React from 'react';

interface SidebarHeaderProps {
    allExpanded: boolean;
    onToggleExpandAll: () => void;
    onHide: () => void;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({
    allExpanded,
    onToggleExpandAll,
    onHide,
}) => (
    <div className='flex items-center justify-between gap-2'>
        <h3 className='text-sm font-bold text-white flex items-center gap-2'>
            <span
                className='material-symbols-outlined text-blue-400'
                style={{ fontSize: '18px' }}>
                menu_book
            </span>
            <span>FileManGL Dokümantasyonu</span>
        </h3>
        <div className='flex items-center gap-1.5'>
            <button
                type='button'
                onClick={onToggleExpandAll}
                title={allExpanded ? 'Tüm alt menüleri daralt' : 'Tüm alt menüleri aç'}
                className='px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-800 transition'>
                {allExpanded ? 'Daralt' : 'Tümünü Aç'}
            </button>
            <button
                type='button'
                onClick={onHide}
                title='Kenar çubuğunu gizle'
                className="hidden lg:inline-flex p-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition">
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
                    left_panel_close
                </span>
            </button>
        </div>
    </div>
)