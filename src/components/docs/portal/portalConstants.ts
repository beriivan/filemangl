import type { DocSectionId } from '../contracts/docTypes';
export const SIDEBAR_MIN_WIDTH = 240;
export const SIDEBAR_MAX_WIDTH = 560;
export const SIDEBAR_DEFAULT_WIDTH = 340;
export const SIDEBAR_STORAGE_KEY = 'filemangl_docs_sidebar_width';

export const INITIAL_EXPANDED_MODULES: Record<DocSectionId, boolean> = {
    quickstart: true,
    connector_spec: true,
    laravel_backend: false,
    nodejs_backend: false,
    permission_engine: true,
    solid_architecture: false,
    i18n_localization: false,
    testing_automation: false,

};