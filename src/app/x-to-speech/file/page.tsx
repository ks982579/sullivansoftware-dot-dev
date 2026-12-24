'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getTTSSettings } from '@/lib/ttsStore';
import { getShell } from '@/lib/ttsShell';
import TTSSettingsPanel from '@/components/TTSSettingsPanel';
import type { ContentBlock, TextContentBlock } from '@/lib/documents/contentBlocks';
import { extractFromPdf } from '@/lib/documents/extractFromPdf';
import { extractFromText } from '@/lib/documents/extractFromText';
import { ACCEPT, SUPPORTED_FILE_TYPES, isPdfFile, isTextFile } from '@/lib/documents/fileTypes';

// ---------------------------------------------------------------------------
// Bold Focus Reading — bold the first fraction of each word to guide the eye
// ---------------------------------------------------------------------------

// For each word: always bold the first letter, then bold Math.floor(len/3) more.
// Non-alphabetic tokens (spaces, numbers, punctuation) pass through unchanged.
function applyBoldFocus(text: string): React.ReactNode {
    return text.split(/([a-zA-Z]+)/).map((token, i) => {
        if (!/^[a-zA-Z]+$/.test(token)) return token;
        const boldLen = 1 + Math.floor(token.length / 3);
        return (
            <span key={i}>
                <strong className="font-bold">{token.slice(0, boldLen)}</strong>
                {token.slice(boldLen)}
            </span>
        );
    });
}

// ---------------------------------------------------------------------------
// Hoverable TTS wrapper (paragraphs, headings, code)
// ---------------------------------------------------------------------------

function TtsTextBlock({ block, boldFocus, fontSize }: { block: TextContentBlock; boldFocus: boolean; fontSize: number }) {
    const [hovered, setHovered] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const ref = useRef<HTMLElement>(null);
    const active = hovered || speaking;

    async function handleStart() {
        const text = ref.current?.textContent?.trim() ?? '';
        if (!text) return;
        const { voiceId, rate, pitch } = getTTSSettings();
        const shell = await getShell();
        shell.stop();
        shell.speak(text, {
            voiceId: voiceId ?? '',
            speed: rate,
            pitch,
            onStart: () => setSpeaking(true),
            onEnd: () => setSpeaking(false),
            onError: () => setSpeaking(false),
        });
    }

    function handleStop() {
        getShell().then((shell) => shell.stop());
        setSpeaking(false);
    }

    const activeClass = active ? 'speak-outline rounded-lg border-2 px-3 py-1 -mx-3 transition-all duration-150' : 'transition-all duration-150';

    function renderContent() {
        if (block.subtype === 'code') {
            return (
                <pre
                    ref={ref as React.RefObject<HTMLPreElement>}
                    className={`text-xs font-mono bg-code border border-primary/10 rounded p-3 overflow-x-auto whitespace-pre-wrap ${activeClass}`}
                >
                    {block.text}
                </pre>
            );
        }

        if (block.subtype === 'heading') {
            const sizeClass =
                block.headingLevel === 1 ? 'text-xl font-bold text-primary' :
                    block.headingLevel === 2 ? 'text-lg font-semibold text-primary' :
                        'text-base font-semibold text-secondary';
            return (
                <p
                    ref={ref as React.RefObject<HTMLParagraphElement>}
                    className={`${sizeClass} ${activeClass}`}
                >
                    {boldFocus ? applyBoldFocus(block.text) : block.text}
                </p>
            );
        }

        return (
            <p
                ref={ref as React.RefObject<HTMLParagraphElement>}
                className={`leading-relaxed text-text-primary ${activeClass}`}
                style={{ fontSize: `${fontSize}rem` }}
            >
                {boldFocus ? applyBoldFocus(block.text) : block.text}
            </p>
        );
    }

    return (
        <div
            className="relative my-1"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {renderContent()}

            {active && (
                <div className="flex gap-2 mt-1">
                    {!speaking ? (
                        <button
                            onClick={handleStart}
                            className="px-3 py-0.5 text-xs font-semibold rounded border border-speak/60 text-speak bg-speak/10 hover:bg-speak/20 transition-colors"
                        >
                            ▶ Start
                        </button>
                    ) : (
                        <button
                            onClick={handleStop}
                            className="px-3 py-0.5 text-xs font-semibold rounded border border-speak/60 text-speak bg-speak/10 hover:bg-speak/20 transition-colors"
                        >
                            ■ Stop
                        </button>
                    )}
                    {speaking && (
                        <span className="text-xs text-speak self-center animate-pulse">speaking…</span>
                    )}
                </div>
            )}
        </div>
    );
}


// ---------------------------------------------------------------------------
// Page card — gates bold-focus spans to pages near the viewport so the DOM
// stays lean for textbooks with 100+ pages.
//
// FUTURE: second-pass optimisation — when boldFocus is off, pages still all
// render their full block list. For very large documents a further improvement
// would be to render a placeholder <div> at the page's measured height until
// the card enters the observer buffer, then swap in the real content. This
// keeps the scrollbar accurate while dropping ~97% of DOM nodes for off-screen
// pages. Deferred until needed.
// ---------------------------------------------------------------------------

function PageCard({
    pageNum,
    pageBlocks,
    sourceType,
    boldFocus,
    fontSize,
}: {
    pageNum: number;
    pageBlocks: ContentBlock[];
    sourceType: 'pdf' | 'text' | null;
    boldFocus: boolean;
    fontSize: number;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [nearViewport, setNearViewport] = useState(false);

    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setNearViewport(entry.isIntersecting),
            { rootMargin: '600px' },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Only generate bold-focus spans for pages that are in or near the viewport.
    // Off-screen pages render plain text: same layout, a fraction of the nodes.
    const effectiveBoldFocus = boldFocus && nearViewport;

    return (
        <div ref={cardRef} className="bg-paper rounded-lg border-2 border-primary/20 p-6 shadow-sm">
            {sourceType === 'pdf' && (
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-primary/10">
                    <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                        Page {pageNum}
                    </span>
                    <span className="text-xs text-text-secondary">
                        {pageBlocks.length} block{pageBlocks.length !== 1 ? 's' : ''}
                    </span>
                </div>
            )}

            {pageBlocks.length === 0 ? (
                <p className="text-xs text-text-secondary italic">No extractable content on this page.</p>
            ) : (
                <div className="space-y-1">
                    {pageBlocks.map((block) => {
                        if (block.type === 'image') {
                            return (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    key={block.id}
                                    src={block.src}
                                    alt="PDF image"
                                    className="max-w-full rounded border border-primary/10 my-2"
                                />
                            );
                        }
                        return <TtsTextBlock key={block.id} block={block} boldFocus={effectiveBoldFocus} fontSize={fontSize} />;
                    })}
                </div>
            )}
        </div>
    );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function FileToSpeechPage() {
    const [blocks, setBlocks] = useState<ContentBlock[]>([]);
    const [numPages, setNumPages] = useState(0);
    const [fileName, setFileName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    // 'pdf' shows per-page cards; 'text' shows a single card with no page header
    const [sourceType, setSourceType] = useState<'pdf' | 'text' | null>(null);

    const [boldFocus, setBoldFocus] = useState(false);
    const [fontSize, setFontSize] = useState(1);

    // Paste panel state
    const [pasteOpen, setPasteOpen] = useState(false);
    const [pasteText, setPasteText] = useState('');

    const handleFile = useCallback(async (file: File) => {
        if (!isPdfFile(file) && !isTextFile(file)) {
            setError(`Unsupported file type. Accepted: ${SUPPORTED_FILE_TYPES.map((t) => t.label).join(', ')}.`);
            return;
        }
        setError('');
        setLoading(true);
        setFileName(file.name);
        setBlocks([]);
        try {
            if (isPdfFile(file)) {
                const buffer = await file.arrayBuffer();
                const { blocks: extracted, numPages: pages } = await extractFromPdf(buffer);
                setBlocks(extracted);
                setNumPages(pages);
                setSourceType('pdf');
            } else {
                const text = await file.text();
                const { blocks: extracted, numPages: pages } = extractFromText(text);
                setBlocks(extracted);
                setNumPages(pages);
                setSourceType('text');
            }
        } catch (e) {
            setError(`Failed to parse file: ${e instanceof Error ? e.message : String(e)}`);
        } finally {
            setLoading(false);
        }
    }, []);

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    }

    function handleDrop(e: React.DragEvent) {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    }

    function handlePasteLoad() {
        const trimmed = pasteText.trim();
        if (!trimmed) return;
        const { blocks: extracted, numPages: pages } = extractFromText(trimmed);
        setBlocks(extracted);
        setNumPages(pages);
        setSourceType('text');
        setFileName('');
        setError('');
    }

    const pages = Array.from({ length: numPages }, (_, i) => ({
        pageNum: i + 1,
        blocks: blocks.filter((b) => b.pageNum === i + 1),
    }));

    return (
        <main className="min-h-screen bg-background page-grid py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="neon-title text-4xl font-bold text-primary mb-2">File to Speech</h1>
                    <p className="text-text-secondary text-sm">
                        Import a document — hover any block to reveal audio controls. All processing happens in your browser.
                    </p>
                </div>

                <TTSSettingsPanel />

                {/* Reading controls — Bold Focus toggle + paragraph font size */}
                <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-1">
                    <div className="flex items-center gap-3">
                        <button
                            role="switch"
                            aria-checked={boldFocus}
                            onClick={() => setBoldFocus((v) => !v)}
                            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus:outline-none ${boldFocus ? 'bg-primary' : 'bg-primary/20'}`}
                        >
                            <span className={`inline-block h-3 w-3 transform rounded-full bg-paper shadow transition-transform ${boldFocus ? 'translate-x-5' : 'translate-x-1'}`} />
                        </button>
                        <span className="text-sm text-text-secondary">Bold Focus Reading</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <label htmlFor="font-size-input" className="text-sm text-text-secondary whitespace-nowrap">
                            Font Size
                        </label>
                        <input
                            id="font-size-input"
                            type="number"
                            min={1}
                            max={10}
                            step={0.1}
                            value={fontSize}
                            onChange={(e) => {
                                const v = parseFloat(e.target.value);
                                if (!isNaN(v)) setFontSize(Math.min(10, Math.max(1, v)));
                            }}
                            className="w-20 rounded border border-primary/20 bg-background text-text-primary text-sm px-2 py-0.5 focus:outline-none focus:border-primary"
                        />
                        <span className="text-xs text-text-secondary">rem</span>
                    </div>
                </div>

                {/* Drop zone */}
                <div
                    className="mb-4 rounded-lg border-2 border-dashed border-primary/30 bg-paper p-8 text-center transition-colors hover:border-primary/60"
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                >
                    <p className="text-text-secondary text-sm mb-1">
                        Drag &amp; drop a file here, or click to browse
                    </p>
                    <p className="text-xs text-text-secondary mb-4">
                        Supported file types:{' '}
                        {SUPPORTED_FILE_TYPES.map((t) => (
                            <span key={t.extension} className="font-medium text-text-secondary">{t.label}</span>
                        )).reduce<React.ReactNode[]>((acc, el, i) => (i === 0 ? [el] : [...acc, ', ', el]), [])}
                    </p>
                    <label className="cursor-pointer inline-block px-6 py-2 bg-primary text-on-primary font-semibold rounded-lg shadow hover:shadow-md transition-shadow text-sm">
                        Choose File
                        <input type="file" accept={ACCEPT} className="hidden" onChange={handleInputChange} />
                    </label>
                    {fileName && (
                        <p className="mt-3 text-xs text-text-secondary">
                            Loaded: <span className="font-medium text-primary">{fileName}</span>
                        </p>
                    )}
                </div>

                {/* Paste text — collapsible */}
                <div className="mb-8 rounded-lg border-2 border-primary/20 bg-paper overflow-hidden">
                    <button
                        onClick={() => setPasteOpen((o) => !o)}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-text-secondary hover:bg-primary/5 transition-colors"
                    >
                        <span>📋 Paste Text</span>
                        <span className="text-xs text-text-secondary">{pasteOpen ? '▲ collapse' : '▼ expand'}</span>
                    </button>

                    {pasteOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-primary/10">
                            <textarea
                                value={pasteText}
                                onChange={(e) => setPasteText(e.target.value)}
                                placeholder="Paste any text here — paragraphs separated by blank lines will become individual TTS blocks…"
                                rows={8}
                                className="w-full rounded border border-primary/20 bg-background text-text-primary text-sm px-3 py-2 focus:outline-none focus:border-accent-blue resize-y font-mono"
                            />
                            <div className="flex justify-end mt-2">
                                <button
                                    onClick={handlePasteLoad}
                                    disabled={!pasteText.trim()}
                                    className="px-5 py-2 bg-primary text-on-primary text-sm font-semibold rounded-lg shadow hover:shadow-md transition-shadow disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    Load
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {error && (
                    <div className="mb-6 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
                        {error}
                    </div>
                )}

                {loading && (
                    <div className="text-center py-12 text-text-secondary text-sm animate-pulse">
                        Extracting content… (loading WASM on first use)
                    </div>
                )}

                {!loading && pages.length > 0 && (
                    <div className="space-y-6">
                        {pages.map(({ pageNum, blocks: pageBlocks }) => (
                            <PageCard
                                key={pageNum}
                                pageNum={pageNum}
                                pageBlocks={pageBlocks}
                                sourceType={sourceType}
                                boldFocus={boldFocus}
                                fontSize={fontSize}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
