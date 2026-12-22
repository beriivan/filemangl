import React from 'react';

interface SidebarSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export const SidebarSearch: React.FC<SidebarSearchProps> = ({ value, onChange }) => (
    <div className='relative'>
        <input
            type='text'
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Prop, config veya konu ara (borderRadius, ACL)..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white focus:outline-none"
        />

        {value ? ( // yazı varsa X düğmesi
            <button
                type="button"
                aria-label="Aramayı temizle"
                title="Aramayı temizle"
                onClick={() => onChange('')} // X'e basınca kutuyu boşalt
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
                    close
                </span>
            </button>
        ) : ( // yazı yoksa büyüteç ikonu
            <span
                className="material-symbols-outlined text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ fontSize: '16px' }}
            >
                search
            </span>
        )}
    </div>
);