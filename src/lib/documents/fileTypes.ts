interface SupportedFileType {
    extension: string;
    label: string;
}

export const SUPPORTED_FILE_TYPES: readonly SupportedFileType[] = [
    { extension: 'pdf', label: 'PDF' },
    { extension: 'txt', label: 'Plain Text' },
    { extension: 'md', label: 'Markdown' },
];

// Extensions are listed too because some browsers report .md files as text/plain
export const ACCEPT = '.pdf,.txt,.md,application/pdf,text/plain,text/markdown,text/x-markdown';

export function isTextFile(file: File): boolean {
    return (
        file.type === 'text/plain' ||
        file.type === 'text/markdown' ||
        file.type === 'text/x-markdown' ||
        file.name.endsWith('.txt') ||
        file.name.endsWith('.md')
    );
}

export function isPdfFile(file: File): boolean {
    return file.type === 'application/pdf' || file.name.endsWith('.pdf');
}
