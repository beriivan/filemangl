import type { SupportedLocale } from '../../../core/contracts/types';

const PORTAL_UI_COPY: Record<
  SupportedLocale,
  {
    sidebarTitle: string;
    hideSidebar: string;
    showSidebar: string;
    searchPlaceholder: string;
    clearSearch: string;
    noResults: string;
    prevChapter: string;
    nextChapter: string;
    resizeHint: string;
  }
> = {
  tr: {
    sidebarTitle: 'Dokümantasyon',
    hideSidebar: 'Kenar çubuğunu gizle',
    showSidebar: 'Menüyü Göster',
    searchPlaceholder: 'Konu ara...',
    clearSearch: 'Aramayı temizle',
    noResults: 'Eşleşen bölüm bulunamadı.',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
    resizeHint: 'Genişliği ayarlamak için sürükleyin (Çift tık: Sıfırla)',
  },
  en: {
    sidebarTitle: 'Documentation',
    hideSidebar: 'Hide sidebar',
    showSidebar: 'Show Menu',
    searchPlaceholder: 'Search docs...',
    clearSearch: 'Clear search',
    noResults: 'No matching sections found.',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    resizeHint: 'Drag to resize sidebar (Double-click: Reset)',
  },
  de: {
    sidebarTitle: 'Dokumentation',
    hideSidebar: 'Seitenleiste ausblenden',
    showSidebar: 'Menü anzeigen',
    searchPlaceholder: 'Thema suchen...',
    clearSearch: 'Suche löschen',
    noResults: 'Keine passenden Abschnitte gefunden.',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
    resizeHint: 'Ziehen zum Anpassen (Doppelklick: Zurücksetzen)',
  },
  ru: {
    sidebarTitle: 'Документация',
    hideSidebar: 'Скрыть боковую панель',
    showSidebar: 'Показать меню',
    searchPlaceholder: 'Поиск по разделам...',
    clearSearch: 'Очистить поиск',
    noResults: 'Подходящие разделы не найдены.',
    prevChapter: 'Предыдущий раздел',
    nextChapter: 'Следующий раздел',
    resizeHint: 'Потяните для изменения ширины (Двойной клик: сброс)',
  },
};

export const getPortalCopy = (locale: SupportedLocale) =>
  PORTAL_UI_COPY[locale] ?? PORTAL_UI_COPY.en;
