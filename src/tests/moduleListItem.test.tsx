import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ModuleListItem } from '../components/docs/portal/ModuleListItem';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const renderItem = (isSelected: boolean) => {
  const onSelect = vi.fn();
  render(<ModuleListItem item={DOC_MODULE_REGISTRY[0]} isSelected={isSelected} onSelect={onSelect} />);
  return { onSelect, button: screen.getByRole('button') };
};

describe('ModuleListItem', () => {
  it('satıra basınca bölümü seçer', () => {
    const { onSelect, button } = renderItem(false);
    fireEvent.click(button);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

    it('kısa adı gösterir', () => {
    expect(renderItem(false).button).toHaveTextContent('Kurulum');
  });

  it('seçili bölümü ekran okuyucuya bildirir', () => {
    expect(renderItem(true).button).toHaveAttribute('aria-current', 'page');
  });

  it('seçili olmayan bölümü işaretlemez', () => {
    expect(renderItem(false).button).not.toHaveAttribute('aria-current');
  });
});
