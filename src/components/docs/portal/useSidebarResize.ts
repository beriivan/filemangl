import { useCallback, useEffect, useRef, useState } from 'react';
import {
    SIDEBAR_DEFAULT_WIDTH,
    SIDEBAR_MAX_WIDTH,
    SIDEBAR_MIN_WIDTH,
    SIDEBAR_STORAGE_KEY,
} from './portalConstants';

const readSavedWidth = (): number => {
    try {
        const saved = Number(localStorage.getItem(SIDEBAR_STORAGE_KEY));
        if (!Number.isNaN(saved) && saved >= SIDEBAR_MIN_WIDTH && saved <= SIDEBAR_MAX_WIDTH) {
            return saved;
        }
    } catch {

    }
    return SIDEBAR_DEFAULT_WIDTH;
}
export const useSidebarResize = () => {
    const [sidebarWidth, setSidebarWidth] = useState<number>(readSavedWidth);
    const [isResizing, setIsResizing] = useState<boolean>(false);
    const dragStartRef = useRef<{ startX: number; startWidth: number }>({
        startX: 0,
        startWidth: SIDEBAR_DEFAULT_WIDTH,

    });

    const handleStartResize = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            e.preventDefault();
            dragStartRef.current = { startX: e.clientX, startWidth: sidebarWidth }; 
            setIsResizing(true);
        },
        [sidebarWidth]
    );

    
    const resetWidth = useCallback(() => setSidebarWidth(SIDEBAR_DEFAULT_WIDTH), []);

    const resetWidthAndSave = useCallback(() => {
        setSidebarWidth(SIDEBAR_DEFAULT_WIDTH);
        try {
            localStorage.setItem(SIDEBAR_STORAGE_KEY, String(SIDEBAR_DEFAULT_WIDTH));
        } catch {
            // ignore
        }
    }, []);

    
    useEffect(() => {
        if (!isResizing) return; 

        const onMouseMove = (e: MouseEvent) => {
            const delta = e.clientX - dragStartRef.current.startX; 
            const nextWidth = Math.min(
                SIDEBAR_MAX_WIDTH,
                Math.max(SIDEBAR_MIN_WIDTH, dragStartRef.current.startWidth + delta) 
            ); 
            setSidebarWidth(nextWidth); 
            try {
                localStorage.setItem(SIDEBAR_STORAGE_KEY, String(nextWidth)); 
            } catch {
                
            }
        };

        const onMouseUp = () => setIsResizing(false); 

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);     

        return () => { 
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, [isResizing]);

    
    return { sidebarWidth, isResizing, handleStartResize, resetWidth, resetWidthAndSave };
};   


