/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { DEFAULT_FILE_MANAGER_CONFIG } from '../core/config/defaultConfig';

const files = import.meta.glob<string>('../../docs/{tr,en}/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const pageNames = ['UPLOAD', 'FOLDERS', 'PREVIEW', 'PERMISSIONS'];

function readPage(lang: 'tr' | 'en', name: string): string {
  const text = files[`../../docs/${lang}/${name}.md`] ?? '';
  return text.replace(/\r\n/g, '\n');
}

function getExample(page: string): string {
  const code = page.match(/```tsx\n([\s\S]*?)\n```/)?.[1] ?? '';
  return code.replace(/ *\/\/.*$/gm, '');
}

function getSettings(page: string): string[] {
  return [...page.matchAll(/^\| `([a-z]\w+)` \|/gm)].map((match) => match[1]);
}

describe.each(pageNames)('%s kullanım sayfası', (name) => {
  const en = readPage('en', name);
  const tr = readPage('tr', name);

  it('iki dilde de var', () => {
    expect(tr).not.toBe('');
    expect(en).not.toBe('');
  });

  it('örnek kod iki dilde aynı ve en fazla 15 satır', () => {
    expect(getExample(tr)).not.toBe('');
    expect(getExample(tr)).toBe(getExample(en));
    expect(getExample(tr).split('\n').length).toBeLessThanOrEqual(15);
  });

  it('tablodaki ayarlar gerçekten var', () => {
    expect(getSettings(tr).length).toBeGreaterThan(0);
    expect(getSettings(tr)).toEqual(getSettings(en));
    getSettings(tr).forEach((setting) => {
      expect(DEFAULT_FILE_MANAGER_CONFIG).toHaveProperty(setting);
    });
  });
});
