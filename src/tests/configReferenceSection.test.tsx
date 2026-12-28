import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ConfigReferenceSection } from '../components/docs/modules/quickstart/ConfigReferenceSection';

describe('ConfigReferenceSection', () => {
  it('arama kutusunun erişilebilir bir adı vardır', () => {
    render(<ConfigReferenceSection />);
    expect(screen.getByRole('textbox', { name: 'Özellik ara' })).toBeTruthy();
  });

  it('yalnızca seçili kategori düğmesini basılı olarak bildirir', () => {
    render(<ConfigReferenceSection />);
    const allButton = screen.getByRole('button', { name: /Tümü/ });
    const themeButton = screen.getByRole('button', { name: /Tema/ });
    expect(allButton.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(themeButton);
    expect(themeButton.getAttribute('aria-pressed')).toBe('true');
    expect(allButton.getAttribute('aria-pressed')).toBe('false');
  });

  it.each([/Tema/, /Depolama/, /Paneller/, /WebGL2/, /Güvenlik/])(
    '%s düğmesindeki sayı listelenen ayar sayısıyla aynıdır',
    (name) => {
      render(<ConfigReferenceSection />);
      const button = screen.getByRole('button', { name });
      fireEvent.click(button);
      const rowCount = screen.getAllByRole('row').length - 1;
      expect(button.textContent).toContain(`(${rowCount})`);
    },
  );
});
