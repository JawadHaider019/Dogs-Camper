'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bold,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  Eye,
  FileEdit,
  Heading2,
  Heading3,
  Heading4,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Pilcrow,
  Plus,
  Quote,
  Save,
  Search,
  Send,
  Sparkles,
  Table as TableIcon,
  Trash2,
  Upload,
  X,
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

const STYLE_OPTIONS = [
  { id: 'paragraph', label: 'Normaler Text', shortLabel: 'Paragraph', icon: Pilcrow, prefix: '' },
  { id: 'h2', label: 'Überschrift 2 (H2)', shortLabel: 'H2', icon: Heading2, prefix: '## ' },
  { id: 'h3', label: 'Überschrift 3 (H3)', shortLabel: 'H3', icon: Heading3, prefix: '### ' },
  { id: 'h4', label: 'Überschrift 4 (H4)', shortLabel: 'H4', icon: Heading4, prefix: '#### ' },
  { id: 'quote', label: 'Zitat / Zitatblock', shortLabel: 'Zitat', icon: Quote, prefix: '> ' },
];

const BLOG_SNIPPETS = [
  {
    id: 'tip',
    label: 'Tipp-Box',
    content: '> **Dog-Camper Tipp:** Achte bei der Reiseplanung auf hundefreundliche Stellplätze mit Schatten und Wasserzugang.',
  },
  {
    id: 'checklist',
    label: 'Packliste für Hunde',
    content:
      '### Packliste für deinen Hund\n\n- EU-Heimtierausweis & Impfpass\n- Ausreichend gewohntes Futter & Leckerlis\n- Hundesicherung für die Fahrt (im Dog-Camper inklusive)\n- Lieblingsspielzeug & Kuscheldecke',
  },
  {
    id: 'comparison',
    label: 'Vergleichstabelle',
    content:
      '| Kriterium | Einzelbetten-Modelle | Crossover Allrad |\n| --- | --- | --- |\n| Führerschein | Klasse B (3,5 t) | Klasse C1 (bis 7,5 t) |\n| Hunde-Aufpreis | 0 € (inklusive) | 0 € (inklusive) |\n| Ausstattung | Komplett reisefertig | Komplett + Allrad 4x4 |',
  },
];

const COVER_PRESETS = [
  { url: '/images/live/fellnasenposing.webp', label: 'Hund im Camper' },
  { url: '/images/live/about-dogs.webp', label: 'Hunde im Grünen' },
  { url: '/images/live/einzelbetten-1.webp', label: 'Einzelbetten am Strand' },
  { url: '/images/live/action-cross.webp', label: 'Action Cross am See' },
  { url: '/images/live/crossover.webp', label: 'Crossover 4x4' },
  { url: '/images/live/station.webp', label: 'Dog-Camper Station' },
];

function detectLineStyle(textarea) {
  if (!textarea) return 'paragraph';
  const pos = textarea.selectionStart || 0;
  const text = textarea.value || '';
  const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
  let lineEnd = text.indexOf('\n', pos);
  if (lineEnd === -1) lineEnd = text.length;
  const currentLine = text.substring(lineStart, lineEnd).trimStart();
  if (currentLine.startsWith('#### ')) return 'h4';
  if (currentLine.startsWith('### ')) return 'h3';
  if (currentLine.startsWith('## ')) return 'h2';
  if (currentLine.startsWith('>')) return 'quote';
  return 'paragraph';
}

export function BlogEditor({
  posts = [],
  onChangePosts,
  onSaveCms,
  uploadImageFile,
  saving = false,
}) {
  const [view, setView] = useState('list'); // 'list' | 'editor'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'published' | 'draft'
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mode, setMode] = useState('write'); // 'write' | 'split' | 'preview'
  const [currentStyle, setCurrentStyle] = useState('paragraph');
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [snippetMenuOpen, setSnippetMenuOpen] = useState(false);
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkLabel, setLinkLabel] = useState('');
  const [linkUrl, setLinkUrl] = useState('https://dog-camper.de');
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [coverPresetsOpen, setCoverPresetsOpen] = useState(false);

  const textareaRef = useRef(null);
  const styleDropdownRef = useRef(null);
  const snippetDropdownRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (styleDropdownRef.current && !styleDropdownRef.current.contains(e.target)) {
        setStyleMenuOpen(false);
      }
      if (snippetDropdownRef.current && !snippetDropdownRef.current.contains(e.target)) {
        setSnippetMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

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
      coverImage: '/images/live/fellnasenposing.webp',
      content:
        'Hier steht die Einleitung des Beitrags.\n\n## Zwischenüberschrift\n\nWeiterer Absatz mit **wichtigen Hinweisen** für deinen Urlaub mit Hund.',
      published: false,
    };
    onChangePosts([newPost, ...posts]);
    setSelectedIdx(0);
    setMode('write');
    setView('editor');
  };

  const handleOpenPost = (idx) => {
    setSelectedIdx(idx);
    setMode('write');
    setView('editor');
  };

  const handleDeletePost = (idx) => {
    const next = posts.filter((_, i) => i !== idx);
    onChangePosts(next);
    if (view === 'editor') {
      setView('list');
    }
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
      setCurrentStyle(detectLineStyle(el));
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

  const insertCustomTable = () => {
    const r = Math.max(2, Math.min(12, Number(tableRows) || 3));
    const c = Math.max(2, Math.min(8, Number(tableCols) || 3));
    const header = '| ' + Array.from({ length: c }, (_, i) => `Spalte ${i + 1}`).join(' | ') + ' |';
    const divider = '| ' + Array.from({ length: c }, () => '---').join(' | ') + ' |';
    const body = Array.from(
      { length: r - 1 },
      (_, ri) => '| ' + Array.from({ length: c }, (_, ci) => `Wert ${ri + 1}.${ci + 1}`).join(' | ') + ' |',
    ).join('\n');
    insertBlock(`${header}\n${divider}\n${body}`);
    setTableModalOpen(false);
  };

  const insertCustomLink = () => {
    const label = linkLabel.trim() || 'Mehr erfahren';
    const url = linkUrl.trim() || 'https://dog-camper.de';
    insertBlock(`[${label}](${url})`);
    setLinkModalOpen(false);
    setLinkLabel('');
  };

  const filteredPosts = posts
    .map((p, idx) => ({ post: p, idx }))
    .filter(({ post }) => {
      if (statusFilter === 'published' && !post.published) return false;
      if (statusFilter === 'draft' && post.published) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          (post.title || '').toLowerCase().includes(q) ||
          (post.slug || '').toLowerCase().includes(q) ||
          (post.excerpt || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

  // ===========================================================================
  // VIEW 1: ALL BLOGS LIST / EMPTY STATE (Campuna-style)
  // ===========================================================================
  if (view === 'list' || !activePost) {
    return (
      <div className="space-y-5">
        <div className="bg-white border border-[#A09048]/35 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-[#384808] m-0">
              Alle Blog-Beiträge ({posts.length})
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#585828] m-0 mt-1">
              Verwalte alle Artikel, Entwürfe und Ratgeber für deinen Dog-Camper Blog.
            </p>
          </div>
          <button
            type="button"
            onClick={handleNewPost}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Neuen Beitrag erstellen</span>
          </button>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white border border-[#A09048]/35 p-12 sm:p-16 text-center space-y-4">
            <div className="w-14 h-14 mx-auto bg-[#F4F2E6] border border-[#A09048]/40 flex items-center justify-center text-[#384808]">
              <BookOpen className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                Noch keine Blog-Beiträge vorhanden
              </h3>
              <p className="font-body text-sm text-[#585828] m-0">
                Erstelle deinen ersten Blog-Artikel im WordPress-Style Editor.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewPost}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Ersten Beitrag erstellen</span>
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#A09048]/35 overflow-hidden">
            {/* Search & Status Filter */}
            <div className="p-4 border-b border-[#F4F2E6] bg-[#F4F2E6]/35 flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="w-4 h-4 text-[#889028] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Beiträge durchsuchen…"
                  className="w-full h-9 pl-9 pr-3 bg-white border border-[#A09048]/35 text-xs"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {[
                  { id: 'all', label: `Alle (${posts.length})` },
                  {
                    id: 'published',
                    label: `Veröffentlicht (${posts.filter((p) => p.published).length})`,
                  },
                  {
                    id: 'draft',
                    label: `Entwürfe (${posts.filter((p) => !p.published).length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`px-3 py-1.5 font-spartan font-bold text-xs uppercase cursor-pointer border ${
                      statusFilter === f.id
                        ? 'bg-[#384808] border-[#384808] text-white'
                        : 'bg-white border-[#A09048]/35 text-[#384808]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts List */}
            {filteredPosts.length === 0 ? (
              <div className="p-10 text-center text-sm font-body text-[#585828]">
                Keine passenden Beiträge gefunden.
              </div>
            ) : (
              <div className="divide-y divide-[#F4F2E6]">
                {filteredPosts.map(({ post, idx }) => (
                  <div
                    key={post.id || idx}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F4F2E6]/35 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <div className="w-20 h-14 bg-[#172002] border border-[#A09048]/35 overflow-hidden shrink-0">
                        {post.coverImage && (
                          <img
                            src={resolveMediaUrl(post.coverImage)}
                            alt={post.title || 'Cover'}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-spartan font-extrabold uppercase ${
                              post.published
                                ? 'bg-emerald-100 text-emerald-900'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {post.published ? 'Veröffentlicht' : 'Entwurf'}
                          </span>
                          <span className="text-[11px] font-mono text-[#889028]">
                            /blog/{post.slug}
                          </span>
                          {post.date && (
                            <span className="text-[11px] text-[#585828]">• {post.date}</span>
                          )}
                        </div>
                        <h3 className="font-spartan font-extrabold text-base text-[#384808] m-0 truncate">
                          {post.title || 'Ohne Titel'}
                        </h3>
                        {post.excerpt && (
                          <p className="font-body text-xs text-[#585828] m-0 line-clamp-1">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {post.published && post.slug && (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-3 py-2 bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] font-spartan font-bold text-xs uppercase no-underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenPost(idx)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase cursor-pointer"
                      >
                        <FileEdit className="w-3.5 h-3.5" />
                        <span>Bearbeiten</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePost(idx)}
                        className="p-2 bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 cursor-pointer"
                        title="Löschen"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ===========================================================================
  // VIEW 2: CAMPUNA-STYLE WORDPRESS BLOG EDITOR
  // ===========================================================================
  const wordCount = String(activePost.content || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 180));
  const currentStyleObj =
    STYLE_OPTIONS.find((s) => s.id === currentStyle) || STYLE_OPTIONS[0];
  const CurrentStyleIcon = currentStyleObj.icon;

  return (
    <div className="space-y-4">
      {/* WordPress Top Action Bar (Campuna-identical) */}
      <div className="bg-white border border-[#A09048]/35 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setView('list')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] hover:bg-[#A09048]/25 border border-[#A09048]/40 text-[#384808] font-spartan font-extrabold text-xs uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Alle Beiträge</span>
          </button>
          <span
            className={`px-2.5 py-1 text-[11px] font-spartan font-extrabold uppercase ${
              activePost.published
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-100 text-amber-900'
            }`}
          >
            {activePost.published ? 'Veröffentlicht' : 'Entwurf'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F4F2E6] hover:bg-[#A09048]/25 border border-[#A09048]/40 text-[#384808] font-spartan font-bold text-xs uppercase cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Vorschau</span>
          </button>
          <button
            type="button"
            onClick={() => {
              updateActive({ published: false });
              onSaveCms?.();
            }}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#F4F2E6] border border-[#A09048]/45 text-[#384808] font-spartan font-bold text-xs uppercase cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Als Entwurf speichern</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const nextPosts = [...posts];
              nextPosts[safeIdx] = { ...activePost, published: true };
              onChangePosts(nextPosts);
              onSaveCms?.(nextPosts);
            }}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{activePost.published ? 'Aktualisieren' : 'Veröffentlichen'}</span>
          </button>
        </div>
      </div>

      {/* Main 12-Col WordPress Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 8 Columns: Title, Permalink, Rich Toolbar & Canvas */}
        <div className="lg:col-span-8 bg-white border border-[#A09048]/35 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#F4F2E6] space-y-3">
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
              placeholder="Beitragstitel hier eingeben…"
              className="w-full px-3 py-2.5 bg-[#F4F2E6]/35 border border-[#A09048]/35 font-spartan font-extrabold text-xl sm:text-2xl text-[#384808]"
            />

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#585828]">
              <span className="font-spartan font-bold uppercase text-[11px] text-[#889028]">
                Permalink:
              </span>
              <span className="font-mono text-[#585828]">/blog/</span>
              <input
                type="text"
                value={activePost.slug || ''}
                onChange={(e) => updateActive({ slug: slugPreview(e.target.value) })}
                className="flex-1 min-w-[180px] h-7 px-2 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs font-mono text-[#384808]"
              />
            </div>
          </div>

          {/* Campuna Rich Formatting Toolbar */}
          <div className="px-4 py-2.5 bg-[#F4F2E6]/75 border-b border-[#A09048]/25 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Line Style Dropdown */}
              <div className="relative" ref={styleDropdownRef}>
                <button
                  type="button"
                  onClick={() => setStyleMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-[#A09048]/35 text-[#384808] text-xs font-spartan font-bold cursor-pointer"
                >
                  <CurrentStyleIcon className="w-3.5 h-3.5 text-[#889028]" />
                  <span>{currentStyleObj.shortLabel}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {styleMenuOpen && (
                  <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-[#A09048]/45 shadow-xl z-30 py-1">
                    {STYLE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            applyLinePrefix(opt.prefix);
                            setStyleMenuOpen(false);
                          }}
                          className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-[#F4F2E6] bg-white border-0 cursor-pointer"
                        >
                          <Icon className="w-4 h-4 text-[#889028] shrink-0" />
                          <span className="font-spartan font-bold text-xs text-[#384808]">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <span className="w-px h-5 bg-[#A09048]/35" />

              <button
                type="button"
                onClick={() => applyWrap('**', '**', 'Fett')}
                title="Fett"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyWrap('_', '_', 'Kursiv')}
                title="Kursiv"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyLinePrefix('- ')}
                title="Aufzählung"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyLinePrefix('1. ')}
                title="Nummerierte Liste"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <ListOrdered className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLinkModalOpen(true)}
                title="Link einfügen"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <LinkIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTableModalOpen(true)}
                title="Tabelle einfügen"
                className="p-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/30 cursor-pointer"
              >
                <TableIcon className="w-3.5 h-3.5" />
              </button>

              {/* Snippets / Bausteine Dropdown */}
              <div className="relative" ref={snippetDropdownRef}>
                <button
                  type="button"
                  onClick={() => setSnippetMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/35 text-[11px] font-spartan font-bold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#A09048]" />
                  <span>Bausteine</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {snippetMenuOpen && (
                  <div className="absolute left-0 top-full mt-1 w-52 bg-white border border-[#A09048]/45 shadow-xl z-30 py-1">
                    {BLOG_SNIPPETS.map((sn) => (
                      <button
                        key={sn.id}
                        type="button"
                        onClick={() => {
                          insertBlock(sn.content);
                          setSnippetMenuOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-xs font-spartan font-bold text-[#384808] hover:bg-[#F4F2E6] bg-white border-0 cursor-pointer"
                      >
                        {sn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <label
                title="Bild in Artikel hochladen"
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
                { id: 'write', label: 'Editor' },
                { id: 'split', label: 'Split' },
                { id: 'preview', label: 'Vorschau' },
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

          {/* Writing & Preview Canvas */}
          <div
            className={`grid ${
              mode === 'split'
                ? 'grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#A09048]/25'
                : 'grid-cols-1'
            }`}
          >
            {(mode === 'write' || mode === 'split') && (
              <div className="p-4 sm:p-5">
                <textarea
                  ref={textareaRef}
                  rows={20}
                  value={activePost.content || ''}
                  onClick={() => setCurrentStyle(detectLineStyle(textareaRef.current))}
                  onKeyUp={() => setCurrentStyle(detectLineStyle(textareaRef.current))}
                  onChange={(e) => {
                    updateActive({ content: e.target.value });
                    setCurrentStyle(detectLineStyle(e.target));
                  }}
                  placeholder="Schreibe deinen Blog-Artikel in Markdown…"
                  className="w-full min-h-[460px] p-4 bg-[#F4F2E6]/20 border border-[#A09048]/30 font-body text-sm leading-relaxed text-[#384808] focus:outline-none focus:border-[#384808]"
                />
              </div>
            )}

            {(mode === 'preview' || mode === 'split') && (
              <div className="p-5 sm:p-6 bg-white max-h-[560px] overflow-y-auto space-y-4">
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

        {/* Right 4 Columns: WordPress Inspector Panels */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#A09048]/35 p-5 space-y-3.5">
            <div className="font-spartan font-extrabold uppercase text-xs tracking-wider text-[#384808] border-b border-[#F4F2E6] pb-2.5">
              Veröffentlichung &amp; Details
            </div>

            <div className="flex items-center justify-between text-xs text-[#585828]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#889028]" />
                {wordCount} Wörter • ~{readingMinutes} Min.
              </span>
              {activePost.published && activePost.slug && (
                <Link
                  href={`/blog/${activePost.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 font-spartan font-bold uppercase text-[11px] text-[#384808] no-underline"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-1">
                Veröffentlichungsdatum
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
          </div>

          <div className="bg-white border border-[#A09048]/35 p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-spartan font-extrabold uppercase text-xs tracking-wider text-[#384808]">
                Kurzbeschreibung (SEO)
              </span>
              <span className="text-[10px] text-[#889028] font-bold">
                {(activePost.excerpt || '').length} / 160
              </span>
            </div>
            <textarea
              rows={3}
              value={activePost.excerpt || ''}
              onChange={(e) => updateActive({ excerpt: e.target.value })}
              placeholder="Kurze Zusammenfassung für Übersicht & Google…"
              className="w-full p-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs text-[#384808]"
            />
          </div>

          <div className="bg-white border border-[#A09048]/35 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-spartan font-extrabold uppercase text-xs tracking-wider text-[#384808]">
                Beitragsbild (Cover)
              </span>
              <button
                type="button"
                onClick={() => setCoverPresetsOpen((o) => !o)}
                className="inline-flex items-center gap-1 text-[10px] font-spartan font-bold uppercase text-[#889028] bg-transparent border-0 cursor-pointer"
              >
                <ImageIcon className="w-3 h-3" />
                <span>Vorlagen</span>
              </button>
            </div>

            {activePost.coverImage && (
              <div className="aspect-[16/10] bg-[#172002] border border-[#A09048]/35 overflow-hidden">
                <img
                  src={resolveMediaUrl(activePost.coverImage)}
                  alt={activePost.title || 'Cover'}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {coverPresetsOpen && (
              <div className="grid grid-cols-3 gap-1.5">
                {COVER_PRESETS.map((pr) => (
                  <button
                    key={pr.url}
                    type="button"
                    onClick={() => {
                      updateActive({ coverImage: pr.url });
                      setCoverPresetsOpen(false);
                    }}
                    title={pr.label}
                    className="aspect-[16/10] overflow-hidden border border-[#A09048]/40 p-0 cursor-pointer"
                  >
                    <img src={pr.url} alt={pr.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <input
                type="text"
                value={activePost.coverImage || ''}
                onChange={(e) => updateActive({ coverImage: e.target.value })}
                placeholder="Cover-URL"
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
            <span className="text-xs font-body text-red-800">Beitrag löschen</span>
            <button
              type="button"
              onClick={() => handleDeletePost(safeIdx)}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 border border-red-300 text-red-700 font-spartan font-bold text-xs uppercase cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Löschen</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table Insert Modal */}
      {tableModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#A09048]/50 p-6 w-full max-w-sm space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-spartan font-extrabold uppercase text-sm text-[#384808] m-0">
                Tabelle einfügen
              </h4>
              <button
                type="button"
                onClick={() => setTableModalOpen(false)}
                className="p-1 bg-transparent border-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                  Zeilen
                </label>
                <input
                  type="number"
                  min={2}
                  max={12}
                  value={tableRows}
                  onChange={(e) => setTableRows(e.target.value)}
                  className="w-full h-9 px-3 border border-[#A09048]/40 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                  Spalten
                </label>
                <input
                  type="number"
                  min={2}
                  max={8}
                  value={tableCols}
                  onChange={(e) => setTableCols(e.target.value)}
                  className="w-full h-9 px-3 border border-[#A09048]/40 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTableModalOpen(false)}
                className="px-4 py-2 bg-[#F4F2E6] text-[#384808] font-spartan font-bold text-xs uppercase border-0 cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                type="button"
                onClick={insertCustomTable}
                className="px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase border-0 cursor-pointer"
              >
                Einfügen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Insert Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#A09048]/50 p-6 w-full max-w-sm space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-spartan font-extrabold uppercase text-sm text-[#384808] m-0">
                Link einfügen
              </h4>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="p-1 bg-transparent border-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                  Link-Text
                </label>
                <input
                  type="text"
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                  placeholder="z. B. Zur Fahrzeugvorstellung"
                  className="w-full h-9 px-3 border border-[#A09048]/40 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                  Ziel-URL
                </label>
                <input
                  type="text"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://dog-camper.de/..."
                  className="w-full h-9 px-3 border border-[#A09048]/40 text-xs font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="px-4 py-2 bg-[#F4F2E6] text-[#384808] font-spartan font-bold text-xs uppercase border-0 cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                type="button"
                onClick={insertCustomLink}
                className="px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase border-0 cursor-pointer"
              >
                Einfügen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Article Preview Modal */}
      {previewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8">
          <div className="bg-white border border-[#A09048]/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 space-y-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setPreviewModalOpen(false)}
              className="sticky top-0 float-right p-2 bg-[#172002] text-white border-0 cursor-pointer"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-[#F4F2E6] border border-[#A09048]/40 font-spartan font-bold text-[11px] uppercase text-[#384808]">
                {activePost.date || 'Vorschau'}
              </span>
              <h1 className="font-spartan font-extrabold uppercase text-3xl text-[#384808] m-0">
                {activePost.title || 'Ohne Titel'}
              </h1>
              {activePost.excerpt && (
                <p className="font-body text-base text-[#585828] m-0">{activePost.excerpt}</p>
              )}
            </div>
            {activePost.coverImage && (
              <div className="border border-[#A09048]/35 overflow-hidden bg-[#172002]">
                <img
                  src={resolveMediaUrl(activePost.coverImage)}
                  alt={activePost.title || 'Cover'}
                  className="w-full max-h-[380px] object-cover"
                />
              </div>
            )}
            <MarkdownArticle content={activePost.content} />
          </div>
        </div>
      )}
    </div>
  );
}
