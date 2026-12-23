import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { getResizeHandleClass, getResizeGripClass } from './portalStyles';

interface ResizeHandleProps{
    isResizing :boolean;
    onStartResize: (e:React.MouseEvent<HTMLDivElement>) => void;
    onReset: () => void;
}


export const ResizeHandle: React.FC<ResizeHandleProps> = ({ isResizing, onStartResize, onReset }) => {
  const { t } = useI18n();

  return (
    <div
      onMouseDown={onStartResize}
      onDoubleClick={onReset}
      title={t('docs.portal.resizeHint')}
      className={getResizeHandleClass(isResizing)}
    >
      <div className={getResizeGripClass(isResizing)} />
    </div>
  );
};
