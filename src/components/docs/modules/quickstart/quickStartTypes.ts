export type ConfigCategoryFilter =
  | 'all'
  | 'storage'
  | 'theme'
  | 'ui'
  | 'webgl'
  | 'security';

export interface ConfigPropertyDocRow {
  prop: string;
  category: Exclude<ConfigCategoryFilter, 'all'>;
  type: string;
  defaultVal: string;
  description: string;
}
