import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { getPortalCopy } from './portalCopy';
import { getResizeGripClass, getResizeHandleClass } from './portalStyles';

interface ResizeHandleProps {
  isResizing: boolean;
  onStartResize: (e: React.MouseEvent<HTMLDivElement>) => void;
  onReset: () => void;
}

export const ResizeHandle: React.FC<ResizeHandleProps> = ({
  isResizing,
  onStartResize,
  onReset,
}) => {
  const { locale } = useI18n();
  const copy = getPortalCopy(locale);

  return (
    <div
      onMouseDown={onStartResize}
      onDoubleClick={onReset}
      title={copy.resizeHint}
      aria-hidden="true"
      className={getResizeHandleClass(isResizing)}
    >
      <div className={getResizeGripClass(isResizing)} />
    </div>
  );
};
