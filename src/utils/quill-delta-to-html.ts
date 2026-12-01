import { parseNewsDescription, registerAppFormats } from './news-description';

export const quillDeltaToHtml = (delta: string | object | null | undefined): string => {
    if (!delta) return '';

    // Only use Quill on the client side
    if (typeof window === 'undefined') {
        // Server-side: return plain text or string representation
        if (typeof delta === 'string') {
            try {
                const parsed = JSON.parse(delta);
                if (Array.isArray(parsed)) {
                    // Extract text from Delta format manually
                    return parsed
                        .map((item: { insert?: string }) => item.insert || '')
                        .join('');
                }
                return delta;
            } catch {
                return delta;
            }
        }
        return String(delta);
    }

    try {
        // Same parsing as the editor: app colors (#AARRGGBB) become CSS colors and
        // legacy plain-text descriptions keep their **bold**.
        const ops = parseNewsDescription(
            typeof delta === 'string' ? delta : JSON.stringify(delta)
        );
        const QuillModule = require('quill');
        const Quill = QuillModule.default || QuillModule;
        registerAppFormats(Quill);
        const tempDiv = document.createElement('div');
        const quill = new Quill(tempDiv);
        quill.setContents(ops);
        return quill.root.innerHTML;
    } catch (error) {
        console.error('Error converting Quill Delta to HTML:', error);
        return typeof delta === 'string' ? delta : JSON.stringify(delta);
    }
};
