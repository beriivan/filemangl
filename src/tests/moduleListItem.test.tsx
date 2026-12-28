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

  it('yalnızca seçili bölüm vurgulanır', () => {
    expect(renderItem(true).button).toHaveClass('bg-blue-600/20');
  });

  it('seçili olmayan bölüm vurgulanmaz', () => {
    expect(renderItem(false).button).not.toHaveClass('bg-blue-600/20');
  });
});
