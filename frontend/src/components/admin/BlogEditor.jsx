'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bold,
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  FileEdit,
  Heading2,
  Heading3,
  Heading4,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Pilcrow,
  Plus,
  Quote,
  Save,
  Table as TableIcon,
  Trash2,
  Upload,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/api';
import { MarkdownArticle } from '@/components/MarkdownArticle';

function slugPreview(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const LINE_STYLES = [
  { id: 'paragraph', label: 'Normal', icon: Pilcrow, prefix: '' },
  { id: 'h2', label: 'H2', icon: Heading2, prefix: '## ' },
  { id: 'h3', label: 'H3', icon: Heading3, prefix: '### ' },
  { id: 'h4', label: 'H4', icon: Heading4, prefix: '#### ' },
  { id: 'quote', label: 'Zitat', icon: Quote, prefix: '> ' },
];

export function BlogEditor({
  posts = [],
  onChangePosts,
  onSaveCms,
  uploadImageFile,
  saving = false,
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mode, setMode] = useState('write'); // 'write' | 'preview' | 'split'
  const textareaRef = useRef(null);

  const safeIdx = Math.min(selectedIdx, Math.max(0, posts.length - 1));
  const activePost = posts[safeIdx] || null;

  const updateActive = (patch) => {
    if (!activePost) return;
    const next = [...posts];
    next[safeIdx] = { ...activePost, ...patch };
    onChangePosts(next);
  };

  const handleNewPost = () => {
    const ts = Date.now();
    const newPost = {
      id: `post-${ts}`,
      slug: `neuer-beitrag-${ts}`,
      title: 'Neuer Blog-Beitrag',
      date: new Date().toISOString().slice(0, 10),
      excerpt: 'Kurze Zusammenfassung des Beitrags…',
      coverImage: '/images/philosophy-dogs.webp',
      content:
        'Hier steht die Einleitung des Beitrags.\n\n## Zwischenüberschrift\n\nWeiterer Absatz mit **wichtigen Hinweisen** für die Reise mit Hund.',
      published: false,
    };
    onChangePosts([newPost, ...posts]);
    setSelectedIdx(0);
    setMode('write');
  };

  const applyWrap = (before, after = before, placeholder = 'Text') => {
    const el = textareaRef.current;
    if (!el || !activePost) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const text = activePost.content || '';
    const selected = text.slice(start, end) || placeholder;
    const nextText = text.slice(0, start) + before + selected + after + text.slice(end);
    updateActive({ content: nextText });
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  const applyLinePrefix = (prefix) => {
    const el = textareaRef.current;
    if (!el || !activePost) return;
    const pos = el.selectionStart ?? 0;
    const text = activePost.content || '';
    const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
    let lineEnd = text.indexOf('\n', pos);
    if (lineEnd === -1) lineEnd = text.length;
    const rawLine = text.slice(lineStart, lineEnd);
    const stripped = rawLine.replace(/^(#{2,4}\s+|>\s+|[-*]\s+|\d+\.\s+)/, '');
    const nextLine = prefix + stripped;
    const nextText = text.slice(0, lineStart) + nextLine + text.slice(lineEnd);
    updateActive({ content: nextText });
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(lineStart + nextLine.length, lineStart + nextLine.length);
    });
  };

  const insertBlock = (snippet) => {
    const el = textareaRef.current;
    if (!activePost) return;
    const text = activePost.content || '';
    const pos = el ? el.selectionEnd ?? text.length : text.length;
    const prefix = pos > 0 && !text.slice(0, pos).endsWith('\n\n') ? '\n\n' : '';
    const nextText = text.slice(0, pos) + prefix + snippet + '\n\n' + text.slice(pos);
    updateActive({ content: nextText });
  };

  const wordCount = activePost
    ? String(activePost.content || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    : 0;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 180));

  return (
    <div className="space-y-5">
      {/* Top Action Bar & Post Switcher (Campuna-inspired) */}
      <div className="bg-white border border-[#A09048]/35 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0 mr-2">
            Blog-Studio ({posts.length})
          </h2>
          {posts.map((p, idx) => (
            <button
              key={p.id || idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1.5 font-spartan font-bold text-xs border cursor-pointer transition-colors flex items-center gap-1.5 ${
                idx === safeIdx
                  ? 'bg-[#384808] border-[#384808] text-white'
                  : 'bg-[#F4F2E6]/60 border-[#A09048]/35 text-[#384808] hover:bg-[#A09048]/20'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  p.published ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span className="max-w-[180px] truncate">{p.title || 'Ohne Titel'}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleNewPost}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Neuer Beitrag</span>
        </button>
      </div>

      {!activePost ? (
        <div className="bg-white border border-[#A09048]/35 p-10 text-center space-y-3">
          <p className="font-body text-sm text-[#585828] m-0">
            Noch keine Blog-Beiträge vorhanden.
          </p>
          <button
            type="button"
            onClick={handleNewPost}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Ersten Beitrag erstellen</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 8 Columns: WordPress-style Title, Toolbar, Content & Live Preview */}
          <div className="lg:col-span-8 bg-white border border-[#A09048]/35 shadow-sm overflow-hidden">
            {/* Title & Slug Header */}
            <div className="p-5 sm:p-6 border-b border-[#F4F2E6] space-y-3">
              <div>
                <label className="block text-[10px] font-spartan font-bold uppercase tracking-wider text-[#889028] mb-1">
                  Beitrags-Titel
                </label>
                <input
                  type="text"
                  value={activePost.title || ''}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    updateActive({
                      title: nextTitle,
                      slug:
                        !activePost.slug || activePost.slug.startsWith('neuer-beitrag-')
                          ? slugPreview(nextTitle) || activePost.slug
                          : activePost.slug,
                    });
                  }}
                  placeholder="Titel eingeben…"
                  className="w-full h-11 px-3.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 font-spartan font-extrabold text-lg text-[#384808]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-spartan font-bold uppercase tracking-wider text-[#585828] mb-1">
                    URL-Slug (/blog/…)
                  </label>
                  <input
                    type="text"
                    value={activePost.slug || ''}
                    onChange={(e) => updateActive({ slug: slugPreview(e.target.value) })}
                    className="w-full h-9 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs font-mono text-[#384808]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-spartan font-bold uppercase tracking-wider text-[#585828] mb-1">
                    Kurzbeschreibung (Excerpt / Meta)
                  </label>
                  <input
                    type="text"
                    value={activePost.excerpt || ''}
                    onChange={(e) => updateActive({ excerpt: e.target.value })}
                    className="w-full h-9 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs text-[#384808]"
                  />
                </div>
              </div>
            </div>

            {/* Rich Formatting Toolbar + Write/Split/Preview Switcher */}
            <div className="px-4 py-2.5 bg-[#F4F2E6]/70 border-b border-[#A09048]/25 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {LINE_STYLES.map((st) => {
                  const Icon = st.icon;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => applyLinePrefix(st.prefix)}
                      title={st.label}
                      className="inline-flex items-center gap-1 px-2 py-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 text-[11px] font-spartan font-bold cursor-pointer transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{st.label}</span>
                    </button>
                  );
                })}
                <span className="w-px h-5 bg-[#A09048]/35 mx-1" />
                <button
                  type="button"
                  onClick={() => applyWrap('**', '**', 'Fett')}
                  title="Fett (**Text**)"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyWrap('_', '_', 'Kursiv')}
                  title="Kursiv (_Text_)"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyLinePrefix('- ')}
                  title="Aufzählung (- )"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyLinePrefix('1. ')}
                  title="Nummerierte Liste (1. )"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyWrap('[', '](https://dog-camper.de)', 'Link-Text')}
                  title="Link einfügen"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insertBlock(
                      '| Merkmal | Detail |\n| --- | --- |\n| Hunde | 0 € Aufpreis |\n| Führerschein | Klasse B (3,5 t) |',
                    )
                  }
                  title="Tabelle einfügen"
                  className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
                >
                  <TableIcon className="w-3.5 h-3.5" />
                </button>
                <label
                  title="Bild in Artikel einfügen"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] text-[11px] font-spartan font-bold uppercase cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>+ Bild</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      uploadImageFile(f, (url) => {
                        insertBlock(`![Bildbeschreibung](${url})`);
                      });
                    }}
                  />
                </label>
              </div>

              <div className="inline-flex border border-[#A09048]/40 bg-white">
                {[
                  { id: 'write', label: 'Editor', Icon: FileEdit },
                  { id: 'split', label: 'Split', Icon: FileEdit },
                  { id: 'preview', label: 'Vorschau', Icon: Eye },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`px-2.5 py-1 text-[11px] font-spartan font-extrabold uppercase cursor-pointer ${
                      mode === m.id
                        ? 'bg-[#384808] text-white'
                        : 'bg-white text-[#384808] hover:bg-[#F4F2E6]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Editor / Split / Live Preview Area */}
            <div
              className={`grid ${
                mode === 'split' ? 'grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#A09048]/25' : 'grid-cols-1'
              }`}
            >
              {(mode === 'write' || mode === 'split') && (
                <div className="p-4 sm:p-5">
                  <textarea
                    ref={textareaRef}
                    rows={18}
                    value={activePost.content || ''}
                    onChange={(e) => updateActive({ content: e.target.value })}
                    placeholder="Schreibe deinen Blog-Artikel in Markdown (## Überschrift, **fett**, - Liste, ![Alt](Bild))…"
                    className="w-full min-h-[420px] p-3.5 bg-[#F4F2E6]/25 border border-[#A09048]/35 font-body text-sm leading-relaxed text-[#384808] focus:outline-none focus:border-[#384808]"
                  />
                </div>
              )}

              {(mode === 'preview' || mode === 'split') && (
                <div className="p-5 sm:p-6 bg-white max-h-[540px] overflow-y-auto space-y-4">
                  <div className="text-[10px] font-spartan font-extrabold uppercase tracking-widest text-[#889028]">
                    Live-Vorschau
                  </div>
                  <h1 className="font-spartan font-extrabold uppercase text-2xl text-[#384808] m-0">
                    {activePost.title || 'Ohne Titel'}
                  </h1>
                  <MarkdownArticle content={activePost.content} />
                </div>
              )}
            </div>
          </div>

          {/* Right 4 Columns: WordPress-style Publish, Metadata & Cover Image Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#A09048]/35 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#F4F2E6] pb-3">
                <span className="font-spartan font-extrabold uppercase text-xs tracking-wider text-[#384808]">
                  Veröffentlichung
                </span>
                <span
                  className={`px-2.5 py-0.5 text-[11px] font-spartan font-extrabold uppercase ${
                    activePost.published
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {activePost.published ? 'Veröffentlicht' : 'Entwurf'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-[#585828]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#889028]" />
                  {wordCount} Wörter • ~{readingMinutes} Min. Lesezeit
                </span>
                {activePost.published && activePost.slug && (
                  <Link
                    href={`/blog/${activePost.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 font-spartan font-bold uppercase text-[11px] text-[#384808] hover:text-[#889028] no-underline"
                  >
                    <span>Ansehen</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-1">
                  Datum
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#889028] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={activePost.date || ''}
                    onChange={(e) => updateActive({ date: e.target.value })}
                    className="w-full h-9 pl-9 pr-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => updateActive({ published: !activePost.published })}
                  className={`flex-1 h-9 px-3 font-spartan font-extrabold text-xs uppercase border cursor-pointer ${
                    activePost.published
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  }`}
                >
                  {activePost.published ? 'Auf Entwurf setzen' : 'Veröffentlichen'}
                </button>
                <button
                  type="button"
                  onClick={() => onSaveCms?.()}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-4 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? '…' : 'Speichern'}</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#A09048]/35 p-5 space-y-3">
              <span className="block font-spartan font-extrabold uppercase text-xs tracking-wider text-[#384808]">
                Titelbild (Cover)
              </span>
              {activePost.coverImage && (
                <div className="aspect-[16/10] bg-[#172002] border border-[#A09048]/35 overflow-hidden">
                  <img
                    src={resolveMediaUrl(activePost.coverImage)}
                    alt={activePost.title || 'Titelbild'}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={activePost.coverImage || ''}
                  onChange={(e) => updateActive({ coverImage: e.target.value })}
                  placeholder="Cover-Bild URL"
                  className="flex-1 h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-[11px] font-mono min-w-0"
                />
                <label className="inline-flex items-center gap-1 px-3 h-9 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      uploadImageFile(f, (url) => updateActive({ coverImage: url }));
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="bg-white border border-red-200 p-4 flex items-center justify-between">
              <span className="text-xs font-body text-red-800">Beitrag dauerhaft entfernen</span>
              <button
                type="button"
                onClick={() => {
                  const next = posts.filter((_, i) => i !== safeIdx);
                  onChangePosts(next);
                  setSelectedIdx(Math.max(0, safeIdx - 1));
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 border border-red-300 text-red-700 font-spartan font-bold text-xs uppercase cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Löschen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
