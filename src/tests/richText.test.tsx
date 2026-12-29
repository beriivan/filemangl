import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { RichText } from '../components/docs/ui/RichText';

describe('RichText', () => {
  it('işaretsiz metni olduğu gibi gösterir', () => {
    const { container } = render(<RichText text="Düz metin" />);
    expect(container.innerHTML).toBe('Düz metin');
  });

  it('ters tırnak içini kod, çift yıldız içini kalın gösterir', () => {
    const { container } = render(<RichText text="**FileManGL** için `config` kullanın." />);
    expect(container.innerHTML).toBe(
      '<strong>FileManGL</strong> için <code>config</code> kullanın.'
    );
  });

  it('kod içindeki yıldızı ve HTML etiketini düz yazı sayar', () => {
    const { container } = render(<RichText text="`--uxu-radius-*` ve `<FileManGL />`" />);
    const codes = Array.from(container.querySelectorAll('code'), (code) => code.textContent);
    expect(codes).toEqual(['--uxu-radius-*', '<FileManGL />']);
  });
});
