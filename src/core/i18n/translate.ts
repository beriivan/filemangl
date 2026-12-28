import tr from './locales/tr.json';

function lookup(dictionary: object, path: string): string | undefined {
    let current: unknown = dictionary;
    for (const segment of path.split('.')) {
        if (typeof current !== 'object' || current === null)
            return undefined;
        current = (current as Record<string, unknown>)[segment];
    }
    return typeof current === 'string' ? current : undefined;
}

export function translate(dictionary: object, path: string, fallback?: string): string {
    return lookup(dictionary, path) ?? lookup(tr, path) ?? (fallback || path);
}
