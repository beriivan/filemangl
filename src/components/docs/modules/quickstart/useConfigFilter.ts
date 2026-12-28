import { useState } from 'react';
import { ALL_CONFIG_PROPERTIES } from './configProperties';
import type { ConfigCategoryFilter } from './quickStartTypes';

export const useConfigFilter = () => {
  const [catFilter, setCatFilter] = useState<ConfigCategoryFilter>('all');
  const [propSearch, setPropSearch] = useState('');

  const filteredProps = ALL_CONFIG_PROPERTIES.filter((item) => {
    const matchCat = catFilter === 'all' || item.category === catFilter;
    const q = propSearch.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.prop.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return { catFilter, setCatFilter, propSearch, setPropSearch, filteredProps };
};
