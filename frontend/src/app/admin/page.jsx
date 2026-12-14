'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { siteContent } from '@/data/content';
import {
  BookOpen,
  Car,
  Check,
  Euro,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { getApiBase, resolveMediaUrl } from '@/lib/api';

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

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [cms, setCms] = useState(null);
  const [activeTab, setActiveTab] = useState('texts');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  useEffect(() => {
    fetch(`${getApiBase()}/api/auth/session`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetch(`${getApiBase()}/api/cms`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => setCms(d));
  }, [authenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch(`${getApiBase()}/api/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword('');
    } else {
      const data = await res.json().catch(() => ({}));
      setLoginError(data.error || 'Anmeldung fehlgeschlagen.');
    }
  };

  const handleLogout = async () => {
    await fetch(`${getApiBase()}/api/auth/login`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setAuthenticated(false);
    setCms(null);
  };

  const saveCms = async (nextCms = cms) => {
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await fetch(`${getApiBase()}/api/cms`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextCms),
      });
      if (res.ok) {
        const json = await res.json();
        setCms(json.data);
        setStatusMsg('Änderungen gespeichert und sofort live!');
        setTimeout(() => setStatusMsg(''), 3500);
      } else {
        setStatusMsg('Fehler beim Speichern.');
      }
    } finally {
      setSaving(false);
    }
  };

  const uploadImageFile = async (file, onSuccess) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(`${getApiBase()}/api/upload`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setUploadedUrl(data.url);
        onSuccess?.(data.url);
        setStatusMsg('Bild verkleinert, komprimiert & hochgeladen!');
      } else {
        setStatusMsg(data.error || 'Upload fehlgeschlagen.');
      }
    } finally {
      setUploading(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#172002] text-white flex items-center justify-center p-6">
        <p className="font-spartan font-bold uppercase tracking-wider text-sm text-[#A09048]">
          Lade Verwaltung…
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#172002] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-[#A09048]/45 p-7 sm:p-9 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <img
              src={siteContent.brand.logo}
              alt="Dog-Camper"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="font-spartan font-extrabold uppercase text-2xl text-[#384808] m-0">
                Dog-Camper Admin
              </h1>
              <p className="font-body text-xs text-[#585828] m-0">
                Geschützter Verwaltungsbereich
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-spartan font-bold text-xs uppercase tracking-wider text-[#384808] mb-1.5"
              >
                E-Mail-Adresse
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@dog-camper.de"
                className="w-full h-11 px-3.5 bg-[#F4F2E6]/60 border border-[#A09048]/45 text-[#384808] font-body text-sm focus:outline-none focus:border-[#384808]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-spartan font-bold text-xs uppercase tracking-wider text-[#384808] mb-1.5"
              >
                Passwort
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Admin-Passwort eingeben"
                className="w-full h-11 px-3.5 bg-[#F4F2E6]/60 border border-[#A09048]/45 text-[#384808] font-body text-sm focus:outline-none focus:border-[#384808]"
              />
            </div>

            {loginError && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-2 m-0">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-11 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Anmelden
            </button>
          </form>

          <div className="pt-4 border-t border-[#F4F2E6] text-center">
            <Link
              href="/"
              className="font-spartan font-bold text-xs uppercase tracking-wider text-[#889028] hover:text-[#384808] no-underline"
            >
              ← Zurück zur Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'texts', label: 'Texte', Icon: FileText },
    { id: 'vehicles', label: 'Fahrzeuge', Icon: Car },
    { id: 'pricing', label: 'Preise', Icon: Euro },
    { id: 'reviews', label: 'Kundenstimmen', Icon: MessageSquareQuote },
    { id: 'blog', label: 'Blog', Icon: BookOpen },
    { id: 'images', label: 'Bilder', Icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen bg-[#F4F2E6]/50 text-[#384808] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#172002] text-white border-b border-[#A09048]/40 px-4 sm:px-8 py-3.5">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 bg-white rounded-lg p-1 grid place-items-center shrink-0">
              <img
                src={siteContent.brand.logo}
                alt="Dog-Camper"
                className="w-7 h-7 object-contain"
              />
            </span>
            <div>
              <div className="font-spartan font-extrabold uppercase text-sm sm:text-base leading-none">
                Dog-Camper Verwaltung
              </div>
              <div className="text-[11px] text-[#A09048]">
                Texte, Fahrzeuge, Preise, Bewertungen &amp; Blog
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-3 py-2 bg-[#384808] border border-[#A09048]/40 text-white hover:bg-[#A09048] hover:text-[#172002] font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline"
            >
              Website ansehen
            </Link>

            <button
              type="button"
              onClick={() => saveCms()}
              disabled={saving || !cms}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#A09048] hover:bg-white text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Speichere…' : 'Speichern'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Abmelden"
              className="p-2 bg-transparent border border-[#A09048]/40 text-[#F4F2E6] hover:bg-white/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Status Banner */}
      {statusMsg && (
        <div className="bg-[#384808] text-white px-4 py-2.5 text-center font-spartan font-bold text-xs uppercase tracking-wider">
          <Check className="w-4 h-4 inline mr-1.5 text-[#A09048]" />
          {statusMsg}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-[#A09048]/30">
          {tabs.map((tab) => {
            const Icon = tab.Icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 font-spartan font-extrabold text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#384808] border-[#384808] text-white'
                    : 'bg-white border-[#A09048]/40 text-[#384808] hover:bg-[#A09048]/20'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#A09048]' : 'text-[#889028]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {!cms ? (
          <p className="font-body text-sm text-[#585828]">Lade Inhalte…</p>
        ) : (
          <>
            {/* 1. TEXTE */}
            {activeTab === 'texts' && (
              <div className="bg-white border border-[#A09048]/35 p-6 sm:p-8 space-y-5">
                <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                  Seiten-Texte &amp; Kontaktdaten bearbeiten
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    ['heroHeadlineLine1', 'Hero Überschrift — Zeile 1'],
                    ['heroHeadlineLine2', 'Hero Überschrift — Zeile 2'],
                    ['heroSubheadline', 'Hero Unterzeile'],
                    ['welcomeHeadline', 'Willkommen Überschrift'],
                    ['abverkaufHeadline', 'Abverkauf Überschrift'],
                    ['abverkaufDesc', 'Abverkauf Beschreibung'],
                    ['aboutHeadline', 'Über uns Überschrift'],
                    ['contactPhone', 'Telefonnummer'],
                    ['contactEmail', 'E-Mail-Adresse'],
                  ].map(([key, label]) => (
                    <div key={key} className={key.includes('Desc') ? 'md:col-span-2' : ''}>
                      <label className="block font-spartan font-bold text-xs uppercase tracking-wider text-[#384808] mb-1">
                        {label}
                      </label>
                      {key.includes('Desc') || key.includes('Subheadline') ? (
                        <textarea
                          rows={3}
                          value={cms.texts?.[key] || ''}
                          onChange={(e) =>
                            setCms({ ...cms, texts: { ...cms.texts, [key]: e.target.value } })
                          }
                          className="w-full p-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm font-body text-[#384808]"
                        />
                      ) : (
                        <input
                          type="text"
                          value={cms.texts?.[key] || ''}
                          onChange={(e) =>
                            setCms({ ...cms, texts: { ...cms.texts, [key]: e.target.value } })
                          }
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm font-body text-[#384808]"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. FAHRZEUGE */}
            {activeTab === 'vehicles' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                    Fahrzeuge verwalten ({cms.vehicles.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const newId = `fahrzeug-${Date.now()}`;
                      setCms({
                        ...cms,
                        vehicles: [
                          ...cms.vehicles,
                          {
                            id: newId,
                            shortTitle: 'Neues Fahrzeug',
                            title: 'Dog-Camper Neues Modell',
                            subtitle: 'Kompakt & hundefreundlich',
                            badge: 'Neu • Klasse B',
                            license: 'Klasse B (3,5 t)',
                            sleeps: '2 Personen & Hund',
                            pricePerNight: '149,- €',
                            minDays: 'ab 7 Tage',
                            bookingWidgetUrl: '',
                            calendarSummary: 'Voll ausgestatteter Dog-Camper.',
                            introHeading: 'Highlights',
                            introText: 'Beschreibung des neuen Fahrzeugs.',
                            coreSpecs: ['Platz für 2 Personen & Hund'],
                            comfortHeading: 'Komfort',
                            comfortItems: ['Markise', 'Küche komplett'],
                            dogEquipment: ['Trinknapf & Fressnapf'],
                            importantNote: '',
                            tags: ['Hund kostenlos'],
                            images: ['/images/philosophy-dogs.webp'],
                            visible: true,
                          },
                        ],
                      });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Fahrzeug hinzufügen</span>
                  </button>
                </div>

                {cms.vehicles.map((v, idx) => (
                  <div
                    key={v.id}
                    className={`bg-white border p-6 space-y-4 ${
                      v.visible === false
                        ? 'border-amber-400 opacity-75'
                        : 'border-[#A09048]/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F4F2E6]">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-[#172002] text-[#A09048] font-spartan font-extrabold text-xs">
                          #{idx + 1}
                        </span>
                        <strong className="font-spartan text-lg text-[#384808]">{v.title}</strong>
                        {v.visible === false && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-xs font-bold">
                            Verborgen (Daten gespeichert)
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...cms.vehicles];
                          updated[idx] = { ...v, visible: v.visible === false };
                          setCms({ ...cms, vehicles: updated });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/40 text-xs font-spartan font-bold uppercase cursor-pointer"
                      >
                        {v.visible === false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Anzeigen</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Verbergen</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Titel
                        </label>
                        <input
                          type="text"
                          value={v.title}
                          onChange={(e) => {
                            const updated = [...cms.vehicles];
                            updated[idx] = { ...v, title: e.target.value };
                            setCms({ ...cms, vehicles: updated });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Preis / Tag
                        </label>
                        <input
                          type="text"
                          value={v.pricePerNight}
                          onChange={(e) => {
                            const updated = [...cms.vehicles];
                            updated[idx] = { ...v, pricePerNight: e.target.value };
                            setCms({ ...cms, vehicles: updated });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Führerschein / Gewicht
                        </label>
                        <input
                          type="text"
                          value={v.license}
                          onChange={(e) => {
                            const updated = [...cms.vehicles];
                            updated[idx] = { ...v, license: e.target.value };
                            setCms({ ...cms, vehicles: updated });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Smarlps Booking-Widget URL
                        </label>
                        <input
                          type="url"
                          value={v.bookingWidgetUrl}
                          onChange={(e) => {
                            const updated = [...cms.vehicles];
                            updated[idx] = { ...v, bookingWidgetUrl: e.target.value };
                            setCms({ ...cms, vehicles: updated });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs font-mono"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Galerie-Bilder (eine URL pro Zeile oder Bild hochladen)
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <textarea
                            rows={2}
                            value={(v.images || []).join('\n')}
                            onChange={(e) => {
                              const updated = [...cms.vehicles];
                              updated[idx] = {
                                ...v,
                                images: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              };
                              setCms({ ...cms, vehicles: updated });
                            }}
                            className="flex-1 p-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs font-mono"
                          />
                          <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#384808] text-white text-xs font-spartan font-bold uppercase cursor-pointer shrink-0 self-start">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Foto hochladen</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                uploadImageFile(f, (url) => {
                                  const updated = [...cms.vehicles];
                                  updated[idx] = {
                                    ...v,
                                    images: [...(v.images || []), url],
                                  };
                                  setCms({ ...cms, vehicles: updated });
                                });
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. PREISE */}
            {activeTab === 'pricing' && (
              <div className="bg-white border border-[#A09048]/35 p-6 sm:p-8 space-y-6">
                <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                  Preise &amp; Pauschalen anpassen
                </h2>
                <div className="space-y-3">
                  {(cms.pricing?.vehicleRates || []).map((rate, i) => (
                    <div
                      key={rate.name + i}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-[#F4F2E6]/45 border border-[#A09048]/25"
                    >
                      <input
                        type="text"
                        value={rate.name}
                        onChange={(e) => {
                          const next = [...cms.pricing.vehicleRates];
                          next[i] = { ...rate, name: e.target.value };
                          setCms({ ...cms, pricing: { ...cms.pricing, vehicleRates: next } });
                        }}
                        className="h-10 px-3 bg-white border border-[#A09048]/35 text-sm font-bold"
                      />
                      <input
                        type="text"
                        value={rate.price}
                        onChange={(e) => {
                          const next = [...cms.pricing.vehicleRates];
                          next[i] = { ...rate, price: e.target.value };
                          setCms({ ...cms, pricing: { ...cms.pricing, vehicleRates: next } });
                        }}
                        className="h-10 px-3 bg-white border border-[#A09048]/35 text-sm"
                      />
                      <input
                        type="text"
                        value={rate.note}
                        onChange={(e) => {
                          const next = [...cms.pricing.vehicleRates];
                          next[i] = { ...rate, note: e.target.value };
                          setCms({ ...cms, pricing: { ...cms.pricing, vehicleRates: next } });
                        }}
                        className="h-10 px-3 bg-white border border-[#A09048]/35 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. KUNDENSTIMMEN */}
            {activeTab === 'reviews' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                    Kundenstimmen ({(cms.reviews || []).length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setCms({
                        ...cms,
                        reviews: [
                          {
                            id: `review-${Date.now()}`,
                            quote: 'Ein wunderbarer Urlaub mit Hund!',
                            author: 'Vorname N.',
                            dog: 'Hundename',
                            vehicle: 'Dog-Camper Einzelbetten 1',
                            rating: 5,
                          },
                          ...(cms.reviews || []),
                        ],
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Bewertung hinzufügen</span>
                  </button>
                </div>

                {(cms.reviews || []).map((rev, idx) => (
                  <div
                    key={rev.id || idx}
                    className="bg-white border border-[#A09048]/35 p-5 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-spartan font-bold text-xs uppercase text-[#889028]">
                        Bewertung #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCms({
                            ...cms,
                            reviews: cms.reviews.filter((_, i) => i !== idx),
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-red-700 bg-red-50 border border-red-200 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Entfernen</span>
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={rev.quote}
                      onChange={(e) => {
                        const next = [...cms.reviews];
                        next[idx] = { ...rev, quote: e.target.value };
                        setCms({ ...cms, reviews: next });
                      }}
                      className="w-full p-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Autor"
                        value={rev.author}
                        onChange={(e) => {
                          const next = [...cms.reviews];
                          next[idx] = { ...rev, author: e.target.value };
                          setCms({ ...cms, reviews: next });
                        }}
                        className="h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Hund"
                        value={rev.dog || ''}
                        onChange={(e) => {
                          const next = [...cms.reviews];
                          next[idx] = { ...rev, dog: e.target.value };
                          setCms({ ...cms, reviews: next });
                        }}
                        className="h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Fahrzeug"
                        value={rev.vehicle || ''}
                        onChange={(e) => {
                          const next = [...cms.reviews];
                          next[idx] = { ...rev, vehicle: e.target.value };
                          setCms({ ...cms, reviews: next });
                        }}
                        className="h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5. BLOG */}
            {activeTab === 'blog' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                    Blog-Beiträge ({(cms.blogPosts || []).length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setCms({
                        ...cms,
                        blogPosts: [
                          {
                            id: `post-${Date.now()}`,
                            slug: `neuer-beitrag-${Date.now()}`,
                            title: 'Neuer Blog-Beitrag',
                            date: new Date().toISOString().slice(0, 10),
                            excerpt: 'Kurze Zusammenfassung des Beitrags…',
                            coverImage: '/images/philosophy-dogs.webp',
                            content: 'Hier steht der Text des Beitrags.\n\n## Zwischenüberschrift\n\nWeiterer Absatz…',
                            published: false,
                          },
                          ...(cms.blogPosts || []),
                        ],
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Neuer Beitrag</span>
                  </button>
                </div>

                {(cms.blogPosts || []).map((post, idx) => (
                  <div
                    key={post.id || idx}
                    className="bg-white border border-[#A09048]/35 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F4F2E6]">
                      <div>
                        <span className="font-spartan font-extrabold text-base text-[#384808]">
                          {post.title}
                        </span>
                        <div className="text-xs font-mono text-[#889028]">
                          /blog/{post.slug}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...cms.blogPosts];
                            next[idx] = { ...post, published: !post.published };
                            setCms({ ...cms, blogPosts: next });
                          }}
                          className={`px-3 py-1.5 text-xs font-spartan font-bold uppercase cursor-pointer ${
                            post.published
                              ? 'bg-[#384808] text-white'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {post.published ? 'Veröffentlicht' : 'Entwurf (Privat)'}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setCms({
                              ...cms,
                              blogPosts: cms.blogPosts.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-1.5 text-red-700 bg-red-50 border border-red-200 cursor-pointer"
                          title="Löschen"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Überschrift (URL wird automatisch erzeugt)
                        </label>
                        <input
                          type="text"
                          value={post.title}
                          onChange={(e) => {
                            const next = [...cms.blogPosts];
                            const title = e.target.value;
                            next[idx] = { ...post, title, slug: slugPreview(title) };
                            setCms({ ...cms, blogPosts: next });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Datum
                        </label>
                        <input
                          type="date"
                          value={post.date}
                          onChange={(e) => {
                            const next = [...cms.blogPosts];
                            next[idx] = { ...post, date: e.target.value };
                            setCms({ ...cms, blogPosts: next });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Titelbild
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={post.coverImage || ''}
                            onChange={(e) => {
                              const next = [...cms.blogPosts];
                              next[idx] = { ...post, coverImage: e.target.value };
                              setCms({ ...cms, blogPosts: next });
                            }}
                            className="flex-1 h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-xs font-mono"
                          />
                          <label className="inline-flex items-center gap-1.5 px-4 bg-[#384808] text-white text-xs font-spartan font-bold uppercase cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Hochladen</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                uploadImageFile(f, (url) => {
                                  const next = [...cms.blogPosts];
                                  next[idx] = { ...post, coverImage: url };
                                  setCms({ ...cms, blogPosts: next });
                                });
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Kurzbeschreibung
                        </label>
                        <input
                          type="text"
                          value={post.excerpt}
                          onChange={(e) => {
                            const next = [...cms.blogPosts];
                            next[idx] = { ...post, excerpt: e.target.value };
                            setCms({ ...cms, blogPosts: next });
                          }}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-bold uppercase text-[#585828] mb-1">
                          Inhalt (Absätze mit Leerzeile trennen, ## für Zwischenüberschrift, ![Alt](Bild-URL))
                        </label>
                        <textarea
                          rows={6}
                          value={post.content}
                          onChange={(e) => {
                            const next = [...cms.blogPosts];
                            next[idx] = { ...post, content: e.target.value };
                            setCms({ ...cms, blogPosts: next });
                          }}
                          className="w-full p-3 bg-[#F4F2E6]/45 border border-[#A09048]/35 text-sm font-body"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 6. BILDER UPLOAD */}
            {activeTab === 'images' && (
              <div className="bg-white border border-[#A09048]/35 p-6 sm:p-8 space-y-5">
                <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                  Bilder hochladen (automatisch verkleinert &amp; komprimiert)
                </h2>
                <p className="font-body text-sm text-[#585828] m-0">
                  Jedes hochgeladene Bild wird automatisch auf maximal 1.600 px Breite skaliert und als WebP komprimiert.
                </p>

                <label className="inline-flex items-center gap-2 px-5 py-3 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? 'Verarbeite Bild…' : 'Neues Bild auswählen'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => uploadImageFile(e.target.files?.[0])}
                  />
                </label>

                {uploadedUrl && (
                  <div className="p-4 bg-[#F4F2E6] border border-[#A09048]/40 space-y-3">
                    <div className="text-xs font-mono text-[#384808] break-all">
                      Bild-URL: <strong>{uploadedUrl}</strong>
                    </div>
                      <img
                        src={resolveMediaUrl(uploadedUrl)}
                        alt="Vorschau"
                      loading="lazy"
                      decoding="async"
                      className="max-h-64 border border-[#A09048]/35 object-contain bg-white"
                    />
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
