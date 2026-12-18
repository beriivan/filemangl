import React from 'react';
import { getResizeHandleClass, getResizeGripClass } from './portalStyles';

interface ResizeHandleProps{
    isResizing :boolean;
    onStartResize: (e:React.MouseEvent<HTMLDivElement>) => void;
    onReset: () => void;
}


export const ResizeHandle: React.FC<ResizeHandleProps> = ({ isResizing, onStartResize, onReset }) => (
  <div
    onMouseDown={onStartResize} 
    onDoubleClick={onReset} 
    title="Kenar çubuğu genişliğini ayarlamak için sürükleyin (Çift tık: Sıfırla)"
    className={getResizeHandleClass(isResizing)} 
  >
    <div className={getResizeGripClass(isResizing)} />
  </div>
);