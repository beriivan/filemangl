

export const PORTAL_CONTENT_CLASS = 
  'flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-x-hidden overflow-y-auto flex flex-col gap-6 text-sm text-slate-300 leading-relaxed';

export const SIDEBAR_CLASS = 
  'w-full lg:shrink-0 bg-[#080d16] border-b lg:border-b-0 border-slate-800 p-4 flex flex-col gap-3 min-w-0';

export const getPortalRootClass = (isResizing: boolean): string => 
  `w-full flex-1 bg-[#0c121e] border-b border-slate-800 flex flex-col lg:flex-row min-h-[calc(100vh-125px)] ${
    isResizing ? 'select-none cursor-col-resize' : ''
  }`;

export const getResizeHandleClass = (isResizing: boolean): string => 
  `hidden lg:flex w-2 shrink-0 cursor-col-resize items-center justify-center border-r border-slate-800 transition-colors group ${
    isResizing ? 'bg-blue-500/40 border-blue-500' : 'bg-[#080d16] hover:bg-blue-500/25'
  }`;

export const getResizeGripClass = (isResizing: boolean): string => 
  `w-0.5 h-10 rounded-full transition-colors ${
    isResizing ? 'bg-blue-400' : 'bg-slate-700 group-hover:bg-blue-400'
  }`;