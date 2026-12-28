export const PORTAL_CONTAINER_CLASS =
  'max-w-[1160px] mx-auto w-full flex flex-col lg:flex-row gap-8 px-4 sm:px-6 py-6';

export const PORTAL_CONTENT_CLASS =
  'flex-1 min-w-0 max-w-[760px] flex flex-col gap-6 text-sm text-slate-300 leading-relaxed';

export const SIDEBAR_CLASS =
  'w-full lg:sticky lg:top-20 self-start shrink-0 rounded-2xl bg-[#0c121e] border border-slate-800/80 p-3.5 flex flex-col gap-3 min-w-0';

export const getPortalRootClass = (isResizing: boolean): string =>
  `w-full flex-1 bg-[#070b12] border-b border-slate-800/80 min-h-[calc(100vh-125px)] ${
    isResizing ? 'select-none cursor-col-resize' : ''
  }`;

export const getResizeHandleClass = (isResizing: boolean): string =>
  `hidden lg:flex w-2 -mx-3 shrink-0 cursor-col-resize items-center justify-center rounded-full transition-colors group ${
    isResizing ? 'bg-blue-500/20' : 'hover:bg-blue-500/15'
  }`;

export const getResizeGripClass = (isResizing: boolean): string =>
  `w-0.5 h-10 rounded-full transition-colors ${
    isResizing ? 'bg-blue-400' : 'bg-slate-700 group-hover:bg-blue-400'
  }`;

export const getSidebarItemClass = (isSelected: boolean): string =>
  `w-full px-3 py-2 rounded-xl text-left text-xs flex items-center gap-2.5 border transition-colors ${
    isSelected
      ? 'bg-blue-600/20 border-blue-500/40 text-blue-300 font-semibold'
      : 'bg-transparent border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
  }`;