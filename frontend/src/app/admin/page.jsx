'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Car,
  Check,
  Copy,
  Database,
  Euro,
  ExternalLink,
  Eye,
  EyeOff,
  FileEdit,
  History,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquareQuote,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { getApiBase, resolveMediaUrl } from '@/lib/api';
import { mergeSiteData } from '@/lib/mergeSiteData';
import { siteContent as staticContent } from '@/data/content';
import { pricingPageData } from '@/data/pages';
import { SiteContentProvider } from '@/components/SiteContentProvider';
import { HeroSection } from '@/components/HeroSection';
import { PhilosophySection } from '@/components/PhilosophySection';
import { FleetSection } from '@/components/FleetSection';
import { AvailabilityWidgetSection } from '@/components/AvailabilityWidgetSection';
import { AboutSection } from '@/components/AboutSection';
import { AddonsSection } from '@/components/AddonsSection';
import { PodcastSection } from '@/components/PodcastSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FooterCurtainStage } from '@/components/FooterCurtainStage';
import { PreiseSections } from '@/components/pages/PreiseSections';
import { FahrzeugvorstellungSections } from '@/components/pages/FahrzeugvorstellungSections';
import { VerfuegbarkeitSections } from '@/components/pages/VerfuegbarkeitSections';
import { BlogEditor } from '@/components/admin/BlogEditor';

const SECTION_EDITORS = {
  hero: {
    label: 'Hero-Bereich & Bento-Bilder',
    fields: [
      { key: 'heroHeadlineLine1', label: 'Hauptüberschrift Zeile 1', type: 'text' },
      { key: 'heroHeadlineLine2', label: 'Hauptüberschrift Zeile 2', type: 'text' },
      { key: 'heroSubheadline', label: 'Unterzeile', type: 'textarea' },
      { key: 'heroPrimaryCtaLabel', label: 'Button 1 Text (z. B. Verfügbarkeit prüfen)', type: 'text' },
      { key: 'heroPrimaryCtaHref', label: 'Button 1 Link / Ziel (z. B. #verfuegbarkeit)', type: 'text' },
      { key: 'heroSecondaryCtaLabel', label: 'Button 2 Text (z. B. Fahrzeuge ansehen)', type: 'text' },
      { key: 'heroSecondaryCtaHref', label: 'Button 2 Link / Ziel (z. B. #flotte)', type: 'text' },
      { key: 'heroPoster', label: 'Hauptbild (Mitte)', type: 'image' },
      { key: 'bentoCenterTop', label: 'Oben (Mitte)', type: 'image' },
      { key: 'bentoLeftTop', label: 'Oben Links', type: 'image' },
      { key: 'bentoRightTop', label: 'Oben Rechts', type: 'image' },
      { key: 'bentoCenterBottom', label: 'Unten (Mitte)', type: 'image' },
      { key: 'bentoLeftBottom', label: 'Unten Links', type: 'image' },
      { key: 'bentoRightBottom', label: 'Unten Rechts', type: 'image' },
    ],
  },
  philosophy_part1: {
    label: 'Teil 1: Willkommen, Vorteile & Bilder',
    fields: [
      { key: 'welcomeTag', label: 'Willkommen-Badge', type: 'text' },
      { key: 'welcomeSubheadline', label: 'Willkommen-Unterzeile', type: 'text' },
      { key: 'welcomeHeadline', label: 'Willkommen-Überschrift', type: 'text' },
      { key: 'welcomeP1', label: 'Willkommen-Absatz 1', type: 'textarea' },
      { key: 'welcomeP2', label: 'Willkommen-Absatz 2', type: 'textarea' },
      { key: 'welcomePillarsHeading', label: 'Vorteils-Box Überschrift', type: 'text' },
      { key: 'welcomePillar1', label: 'Vorteil 1', type: 'text' },
      { key: 'welcomePillar2', label: 'Vorteil 2', type: 'text' },
      { key: 'welcomePillar3', label: 'Vorteil 3', type: 'text' },
      { key: 'welcomePillarsClosing', label: 'Vorteils-Box Abschlusszeile', type: 'textarea' },
      { key: 'verkaufLabel', label: 'Bild 1 Titel (Fahrzeugverkauf)', type: 'text' },
      { key: 'verkaufImage', label: 'Bild 1 (Fahrzeugverkauf)', type: 'image' },
      { key: 'fellnasenLabel', label: 'Bild 2 Titel (Fellnasenposing)', type: 'text' },
      { key: 'fellnasenImage', label: 'Bild 2 (Fellnasenposing)', type: 'image' },
    ],
  },
  philosophy_part2: {
    label: 'Teil 2: Neu ab 2027 & Crossover Reisen',
    fields: [
      { key: 'neu2027Badge', label: 'Linke Karte Badge (z. B. Neu ab 2027)', type: 'text' },
      { key: 'neu2027Label', label: 'Linke Karte Überschrift (z. B. Neu ab 2027 :)', type: 'text' },
      { key: 'neu2027Text', label: 'Linke Karte Text (Action Cross)', type: 'textarea' },
      { key: 'actionCrossImage', label: 'Linke Karte Bild (Action Cross)', type: 'image' },
      { key: 'crossover2027Badge', label: 'Rechte Karte Badge (z. B. Crossover Reisen)', type: 'text' },
      { key: 'crossover2027Label', label: 'Rechte Karte Überschrift (z. B. Auch in 2027 :)', type: 'text' },
      { key: 'crossover2027Text', label: 'Rechte Karte Text (Crossover)', type: 'textarea' },
      { key: 'crossoverImage', label: 'Rechte Karte Bild (Crossover)', type: 'image' },
    ],
  },
  philosophy_part3: {
    label: 'Teil 3: Region, Vorteile, Abverkauf & NRW',
    fields: [
      { key: 'regionTag', label: 'Region Badge', type: 'text' },
      { key: 'regionHeadline', label: 'Region Überschrift', type: 'text' },
      { key: 'regionCitiesText', label: 'Region Städte (kommagetrennt)', type: 'textarea' },
      { key: 'regionDesc', label: 'Region Beschreibung', type: 'textarea' },
      { key: 'highlightsHeadline', label: 'Vorteile Überschrift (Das zeichnet Dog-Camper aus)', type: 'text' },
      { key: 'highlight1', label: 'Vorteilspunkt 1', type: 'text' },
      { key: 'highlight2', label: 'Vorteilspunkt 2', type: 'text' },
      { key: 'highlight3', label: 'Vorteilspunkt 3', type: 'text' },
      { key: 'highlight4', label: 'Vorteilspunkt 4', type: 'text' },
      { key: 'highlight5', label: 'Vorteilspunkt 5', type: 'text' },
      { key: 'ctaHeadline', label: 'Kontakt-Box Überschrift', type: 'text' },
      { key: 'ctaClosing', label: 'Kontakt-Box Abschlusszeile', type: 'text' },
      { key: 'stationBadge', label: 'Station-Bild Badge', type: 'text' },
      { key: 'abverkaufHeadline', label: 'Abverkauf Überschrift', type: 'text' },
      { key: 'abverkaufDesc', label: 'Abverkauf Absatz 1', type: 'textarea' },
      { key: 'abverkaufDesc2', label: 'Abverkauf Absatz 2', type: 'textarea' },
      { key: 'stationImage', label: 'Dog-Camper-Station Bild', type: 'image' },
      { key: 'nrwPoint1Title', label: 'Karte 1 Titel (In Ihrer Nähe in NRW)', type: 'text' },
      { key: 'nrwPoint1Desc', label: 'Karte 1 Text', type: 'textarea' },
      { key: 'nrwPoint2Title', label: 'Karte 2 Titel (Flexibilität)', type: 'text' },
      { key: 'nrwPoint2Desc', label: 'Karte 2 Text', type: 'textarea' },
      { key: 'nrwPoint3Title', label: 'Karte 3 Titel (Komplett ausgestattet)', type: 'text' },
      { key: 'nrwPoint3Desc', label: 'Karte 3 Text', type: 'textarea' },
      { key: 'nrwPoint4Title', label: 'Karte 4 Titel (Viele Fahrzeugtypen)', type: 'text' },
      { key: 'nrwPoint4Desc', label: 'Karte 4 Text', type: 'textarea' },
      { key: 'nrwPoint5Title', label: 'Karte 5 Titel (Erfahrung)', type: 'text' },
      { key: 'nrwPoint5Desc', label: 'Karte 5 Text', type: 'textarea' },
      { key: 'nrwPoint6Title', label: 'Karte 6 Titel (Einzigartiger Ort)', type: 'text' },
      { key: 'nrwPoint6Desc', label: 'Karte 6 Text', type: 'textarea' },
    ],
  },
  fleet: {
    label: 'Fahrzeuge verwalten',
    fields: [
      { key: 'fleetHeadline', label: 'Sektions-Überschrift', type: 'text' },
    ],
  },
  availability: {
    label: 'Verfügbarkeit (Iframe & Link)',
    fields: [
      { key: 'availabilityTag', label: 'Badge', type: 'text' },
      { key: 'availabilityHeadline', label: 'Überschrift', type: 'text' },
      { key: 'availabilityWidgetUrl', label: 'Smarlps Iframe-URL', type: 'text' },
      { key: 'availabilityCtaLabel', label: 'Button-Text', type: 'text' },
      { key: 'availabilityCtaHref', label: 'Button-Link', type: 'text' },
    ],
  },
  about: {
    label: 'Über uns, Story & Zähler',
    fields: [
      { key: 'aboutTag', label: 'Über-uns-Badge', type: 'text' },
      { key: 'aboutHeadline', label: 'Über-uns-Überschrift', type: 'text' },
      { key: 'aboutImage', label: 'Über-uns-Bild', type: 'image' },
      { key: 'aboutBookingHeading', label: 'Buchungs-Box Überschrift', type: 'text' },
      { key: 'aboutBookingGreeting', label: 'Grußformel (z. B. Herzliche Grüße)', type: 'text' },
      { key: 'aboutBookingTeamLabel', label: 'Team-Bezeichnung (z. B. Dein Dog-Camper-Team)', type: 'text' },
      { key: 'aboutBookingNames', label: 'Team-Namen', type: 'text' },
    ],
  },
  addons: {
    label: 'Zusatzpakete',
    fields: [
      { key: 'addonsTag', label: 'Zusatzpakete-Badge', type: 'text' },
      { key: 'addonsHeadline', label: 'Zusatzpakete-Überschrift', type: 'text' },
      { key: 'addonsSubheadline', label: 'Zusatzpakete-Unterzeile', type: 'textarea' },
    ],
  },
  podcast: {
    label: 'Podcast (Spotify Iframe)',
    fields: [
      { key: 'podcastEmbedUrl', label: 'Spotify Embed-Iframe-URL', type: 'text' },
    ],
  },
  testimonials: {
    label: 'Kundenstimmen',
    fields: [
      { key: 'testimonialsTag', label: 'Kundenstimmen-Badge', type: 'text' },
      { key: 'testimonialsHeadline', label: 'Kundenstimmen-Überschrift', type: 'text' },
    ],
  },
  contact: {
    label: 'Partner, Links & Kontakt',
    fields: [
      { key: 'contactPhone', label: 'Telefonnummer', type: 'text' },
      { key: 'contactEmail', label: 'E-Mail-Adresse', type: 'text' },
      { key: 'contactStreet', label: 'Straße & Hausnummer', type: 'text' },
      { key: 'contactZipCity', label: 'PLZ & Ort', type: 'text' },
      { key: 'facebookUrl', label: 'Facebook-Link', type: 'text' },
      { key: 'instagramUrl', label: 'Instagram-Link', type: 'text' },
    ],
  },
  preise_header: {
    label: 'Preise: Kopfbereich',
    fields: [
      { key: 'preiseHeroTitle', label: 'Titel', type: 'text' },
      { key: 'preiseHeroSubtitle', label: 'Untertitel', type: 'textarea' },
      { key: 'preiseHeroImage', label: 'Hintergrundbild', type: 'image' },
    ],
  },
  preise_rates: {
    label: 'Preise: Saisonzeiträume & Tagespreise',
    fields: [
      { key: 'preiseSeasonsTag', label: 'Badge', type: 'text' },
      { key: 'preiseSeasonsHeadline', label: 'Überschrift', type: 'text' },
    ],
  },
  preise_fees: {
    label: 'Preise: Pauschalen, Kaution & Freikilometer',
    fields: [],
  },
  preise_protection: {
    label: 'Preise: Urlaubsschutzbrief & ERGO',
    fields: [],
  },
  preise_conditions: {
    label: 'Preise: Mietbedingungen im Detail',
    fields: [],
  },
  fleetpage_header: {
    label: 'Fahrzeugvorstellung: Kopfbereich',
    fields: [
      { key: 'fleetPageTitle', label: 'Titel', type: 'text' },
      { key: 'fleetPageSubtitle', label: 'Untertitel', type: 'textarea' },
      { key: 'fleetPageImage', label: 'Hintergrundbild', type: 'image' },
    ],
  },
  cal_header: {
    label: 'Verfügbarkeitskalender: Kopfbereich',
    fields: [
      { key: 'calHeroBadge', label: 'Badge', type: 'text' },
      { key: 'calHeroTitle', label: 'Titel', type: 'text' },
      { key: 'calHeroSubtitle', label: 'Untertitel', type: 'textarea' },
      { key: 'calHeroImage', label: 'Hintergrundbild', type: 'image' },
    ],
  },
  cal_overview: {
    label: 'Verfügbarkeitskalender: Gesamtübersicht',
    fields: [
      { key: 'calOverviewTag', label: 'Badge', type: 'text' },
      { key: 'calOverviewHeadline', label: 'Überschrift', type: 'text' },
      { key: 'availabilityWidgetUrl', label: 'Smarlps Gesamtübersicht Iframe-URL', type: 'text' },
    ],
  },
  cal_single: {
    label: 'Verfügbarkeitskalender: Einzelkalender',
    fields: [
      { key: 'calSingleTag', label: 'Einzelkalender Badge', type: 'text' },
      { key: 'calSingleHeadline', label: 'Einzelkalender Überschrift', type: 'text' },
    ],
  },
};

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

function moveItem(list, index, dir) {
  const target = index + dir;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

function formatDateDe(val) {
  if (!val) return '–';
  try {
    return new Date(val).toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(val);
  }
}

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [cms, setCms] = useState(null);
  const [overview, setOverview] = useState(null);
  const [uploads, setUploads] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activePage, setActivePage] = useState('home');
  const [editingSectionId, setEditingSectionId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [confirmModal, setConfirmModal] = useState(null);
  const [uploading, setUploading] = useState(false);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const confirmAction = useCallback((opts) => {
    setConfirmModal({
      title: opts.title || 'Bestätigen',
      message: opts.message || 'Möchtest du diese Aktion wirklich ausführen?',
      confirmLabel: opts.confirmLabel || 'Bestätigen',
      variant: opts.variant || 'danger',
      onConfirm: opts.onConfirm,
    });
  }, []);

  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [newUser, setNewUser] = useState({ email: '', password: '', role: 'editor' });

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');

  // The API enforces this as well; the UI only hides what the role cannot use.
  const role = currentUser?.role || 'admin';
  const isAdmin = role === 'admin';
  const isBlogOnly = role === 'editor';

  const loadUsers = useCallback(async () => {
    const res = await fetch(`${getApiBase()}/api/admin/users`, { credentials: 'include' });
    if (res.ok) {
      const json = await res.json();
      setUsers(json.users || []);
    }
  }, []);

  const loadAdminData = useCallback(async () => {
    const base = getApiBase();
    const [cmsRes, ovRes, upRes, inqRes] = await Promise.all([
      fetch(`${base}/api/cms`, { credentials: 'include' }),
      fetch(`${base}/api/admin/overview`, { credentials: 'include' }),
      fetch(`${base}/api/uploads`, { credentials: 'include' }),
      fetch(`${base}/api/admin/inquiries`, { credentials: 'include' }),
    ]);
    if (cmsRes.ok) setCms(await cmsRes.json());
    if (ovRes.ok) setOverview(await ovRes.json());
    if (upRes.ok) {
      const upJson = await upRes.json();
      setUploads(upJson.items || []);
    }
    if (inqRes.ok) {
      const inqJson = await inqRes.json();
      setInquiries(inqJson.inquiries || []);
    }
  }, []);

  useEffect(() => {
    fetch(`${getApiBase()}/api/auth/session`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setCurrentUser(d.user || null);
        if (d.user?.role === 'editor') setActiveTab('blog');
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    loadAdminData();
  }, [authenticated, loadAdminData]);

  useEffect(() => {
    if (!authenticated || !isAdmin) return;
    loadUsers();
  }, [authenticated, isAdmin, loadUsers]);

  // A blog editor has no business on the other tabs, even via a stale tab id.
  useEffect(() => {
    if (isBlogOnly && !['blog', 'history'].includes(activeTab)) setActiveTab('blog');
  }, [isBlogOnly, activeTab]);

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
      const data = await res.json().catch(() => ({}));
      setCurrentUser(data.user || null);
      setActiveTab(data.user?.role === 'editor' ? 'blog' : 'dashboard');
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
    setCurrentUser(null);
    setCms(null);
    setOverview(null);
    setUsers([]);
    showToast('Erfolgreich abgemeldet.', 'info');
  };

  const saveCms = async (nextCms = cms) => {
    // An editor posts only the blog, so a stale copy of the other sections in
    // their browser can never overwrite what an admin changed meanwhile.
    const payload = isBlogOnly ? { blogPosts: (nextCms || cms)?.blogPosts || [] } : nextCms;
    setSaving(true);
    try {
      const res = await fetch(`${getApiBase()}/api/cms`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = await res.json();
        setCms(json.data);
        showToast('Änderungen in PostgreSQL gespeichert und sofort live!', 'success');
        loadAdminData();
      } else {
        const data = await res.json().catch(() => ({}));
        showToast(data.error || 'Fehler beim Speichern.', 'error');
      }
    } catch {
      showToast(
        `Verbindung zum Backend (${getApiBase()}) fehlgeschlagen. Bitte prüfe, ob der Backend-Server läuft.`,
        'error',
      );
    } finally {
      setSaving(false);
    }
  };

  const restoreVersion = async (versionId) => {
    setSaving(true);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/versions/${versionId}/restore`, {
        method: 'POST',
        credentials: 'include',
      });
      if (res.ok) {
        const json = await res.json();
        setCms(json.data);
        showToast(`Version #${versionId} wiederhergestellt!`, 'success');
        loadAdminData();
      } else {
        showToast('Version konnte nicht wiederhergestellt werden.', 'error');
      }
    } catch {
      showToast(
        `Verbindung zum Backend (${getApiBase()}) fehlgeschlagen. Bitte prüfe, ob der Backend-Server läuft.`,
        'error',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    const res = await fetch(`${getApiBase()}/api/admin/users`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      showToast(
        data.user?.created
          ? `Zugang ${data.user.email} angelegt (${data.user.role}).`
          : `Zugang ${data.user?.email} aktualisiert.`,
        'success',
      );
      setNewUser({ email: '', password: '', role: 'editor' });
      loadUsers();
      loadAdminData();
    } else {
      showToast(data.error || 'Zugang konnte nicht gespeichert werden.', 'error');
    }
  };

  const handleDeleteUser = (user) => {
    confirmAction({
      title: 'Zugang löschen',
      message: `Möchtest du den Zugang „${user.email}" wirklich löschen? Offene Sitzungen werden sofort beendet.`,
      confirmLabel: 'Zugang löschen',
      variant: 'danger',
      onConfirm: async () => {
        const res = await fetch(`${getApiBase()}/api/admin/users/${user.id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          showToast(`Zugang ${user.email} gelöscht.`, 'info');
          loadUsers();
          loadAdminData();
        } else {
          showToast(data.error || 'Zugang konnte nicht gelöscht werden.', 'error');
        }
      },
    });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwMsg('');
    const res = await fetch(`${getApiBase()}/api/auth/change-password`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setPwMsg('Passwort erfolgreich geändert.');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setPwMsg(data.error || 'Passwort konnte nicht geändert werden.');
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
        onSuccess?.(data.url);
        showToast('Bild verkleinert, als WebP komprimiert & gespeichert!', 'success');
        // Refresh only the uploads list — calling loadAdminData() here would
        // overwrite unsaved cms state (such as newly added gallery slots) with
        // the old database snapshot.
        fetch(`${getApiBase()}/api/uploads`, { credentials: 'include' })
          .then((r) => (r.ok ? r.json() : null))
          .then((upJson) => {
            if (upJson?.items) setUploads(upJson.items);
          })
          .catch(() => {});
      } else {
        showToast(data.error || 'Upload fehlgeschlagen.', 'error');
      }
    } catch {
      showToast('Bild-Upload fehlgeschlagen.', 'error');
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
              src="/images/dog-camper-logo.png"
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
                placeholder="admin@dog-camper.de"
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
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Admin-Passwort eingeben"
                  className="w-full h-11 pl-3.5 pr-11 bg-[#F4F2E6]/60 border border-[#A09048]/45 text-[#384808] font-body text-sm focus:outline-none focus:border-[#384808]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  className="absolute right-0 top-0 h-11 w-11 inline-flex items-center justify-center text-[#585828] hover:text-[#384808] bg-transparent border-0 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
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

  const mergedPreview = cms ? mergeSiteData(cms) : null;

  const getFieldValue = (key) => {
    if (cms?.texts && cms.texts[key] !== undefined && cms.texts[key] !== '') {
      return cms.texts[key];
    }
    if (!mergedPreview) return '';
    const { content } = mergedPreview;
    const fallbacks = {
      heroHeadlineLine1: content.hero?.headlineLine1,
      heroHeadlineLine2: content.hero?.headlineLine2,
      heroSubheadline: content.hero?.subheadline,
      heroPrimaryCtaLabel: content.hero?.primaryCtaLabel,
      heroPrimaryCtaHref: content.hero?.primaryCtaHref,
      heroSecondaryCtaLabel: content.hero?.secondaryCtaLabel,
      heroSecondaryCtaHref: content.hero?.secondaryCtaHref,
      heroPoster: content.hero?.posterSrc,
      bentoLeftTop: content.hero?.bentoTiles?.leftTop,
      bentoLeftBottom: content.hero?.bentoTiles?.leftBottom,
      bentoCenterTop: content.hero?.bentoTiles?.centerTop,
      bentoCenterBottom: content.hero?.bentoTiles?.centerBottom,
      bentoRightTop: content.hero?.bentoTiles?.rightTop,
      bentoRightBottom: content.hero?.bentoTiles?.rightBottom,
      welcomeTag: content.welcome?.tag,
      welcomeSubheadline: content.welcome?.subheadline,
      welcomeHeadline: content.welcome?.headline,
      welcomeP1: content.welcome?.p1,
      welcomeP2: content.welcome?.p2,
      welcomePillarsHeading: content.welcome?.pillarsHeading,
      welcomePillar1: content.welcome?.pillar1,
      welcomePillar2: content.welcome?.pillar2,
      welcomePillar3: content.welcome?.pillar3,
      welcomePillarsClosing: content.welcome?.pillarsClosing,
      verkaufLabel: content.welcome?.verkaufLabel,
      verkaufImage: content.welcome?.verkaufImage,
      fellnasenLabel: content.welcome?.fellnasenLabel,
      fellnasenImage: content.welcome?.fellnasenImage,
      actionCrossImage: content.welcome?.actionCrossImage,
      neu2027Badge: content.welcome?.neu2027Badge,
      neu2027Label: content.welcome?.neu2027Label,
      neu2027Text: content.welcome?.neu2027Text,
      crossoverImage: content.welcome?.crossoverImage,
      crossover2027Badge: content.welcome?.crossover2027Badge,
      crossover2027Label: content.welcome?.crossover2027Label,
      crossover2027Text: content.welcome?.crossover2027Text,
      regionTag: content.welcome?.regionTag,
      regionHeadline: content.welcome?.regionHeadline,
      regionCitiesText: content.welcome?.regionCitiesText,
      regionDesc: content.welcome?.regionDesc,
      highlightsHeadline: content.welcome?.highlightsHeadline,
      highlight1: content.welcome?.highlight1,
      highlight2: content.welcome?.highlight2,
      highlight3: content.welcome?.highlight3,
      highlight4: content.welcome?.highlight4,
      highlight5: content.welcome?.highlight5,
      ctaHeadline: content.welcome?.ctaHeadline,
      ctaClosing: content.welcome?.ctaClosing,
      stationBadge: content.resale?.badge,
      abverkaufHeadline: content.resale?.headline,
      abverkaufDesc: content.resale?.desc,
      abverkaufDesc2: content.resale?.desc2,
      stationImage: content.resale?.image,
      nrwPoint1Title: content.welcome?.nrwPoint1Title,
      nrwPoint1Desc: content.welcome?.nrwPoint1Desc,
      nrwPoint2Title: content.welcome?.nrwPoint2Title,
      nrwPoint2Desc: content.welcome?.nrwPoint2Desc,
      nrwPoint3Title: content.welcome?.nrwPoint3Title,
      nrwPoint3Desc: content.welcome?.nrwPoint3Desc,
      nrwPoint4Title: content.welcome?.nrwPoint4Title,
      nrwPoint4Desc: content.welcome?.nrwPoint4Desc,
      nrwPoint5Title: content.welcome?.nrwPoint5Title,
      nrwPoint5Desc: content.welcome?.nrwPoint5Desc,
      nrwPoint6Title: content.welcome?.nrwPoint6Title,
      nrwPoint6Desc: content.welcome?.nrwPoint6Desc,
      fleetHeadline: content.fleet?.headline,
      availabilityTag: content.availability?.tag,
      availabilityHeadline: content.availability?.headline,
      availabilityWidgetUrl: content.availability?.widgetUrl,
      availabilityCtaLabel: content.availability?.ctaLabel,
      availabilityCtaHref: content.availability?.ctaHref,
      aboutTag: content.aboutUs?.tag,
      aboutHeadline: content.aboutUs?.headline,
      aboutLead: content.aboutUs?.lead,
      aboutImage: content.aboutUs?.image,
      aboutBookingHeading: content.aboutUs?.booking?.heading,
      aboutBookingGreeting: content.aboutUs?.booking?.greeting,
      aboutBookingTeamLabel: content.aboutUs?.booking?.teamLabel,
      aboutBookingNames: content.aboutUs?.booking?.names,
      addonsTag: content.addons?.tag,
      addonsHeadline: content.addons?.headline,
      addonsSubheadline: content.addons?.subheadline,
      podcastEmbedUrl: content.podcast?.embedUrl,
      testimonialsTag: content.testimonials?.tag,
      testimonialsHeadline: content.testimonials?.headline,
      contactPhone: content.company?.phoneDisplay,
      contactEmail: content.company?.email,
      contactStreet: content.company?.street,
      contactZipCity: content.company?.zipCity,
      facebookUrl: content.company?.facebookUrl,
      instagramUrl: content.company?.instagramUrl,
      preiseHeroTitle: content.pages?.preise?.title,
      preiseHeroSubtitle: content.pages?.preise?.subtitle,
      preiseHeroImage: content.pages?.preise?.image,
      preiseSeasonsTag: content.pages?.preise?.seasonsTag,
      preiseSeasonsHeadline: content.pages?.preise?.seasonsHeadline,
      fleetPageTitle: content.pages?.fleet?.title,
      fleetPageSubtitle: content.pages?.fleet?.subtitle,
      fleetPageImage: content.pages?.fleet?.image,
      calHeroBadge: content.pages?.calendar?.badge,
      calHeroTitle: content.pages?.calendar?.title,
      calHeroSubtitle: content.pages?.calendar?.subtitle,
      calHeroImage: content.pages?.calendar?.image,
      calOverviewTag: content.pages?.calendar?.overviewTag,
      calOverviewHeadline: content.pages?.calendar?.overviewHeadline,
      calSingleTag: content.pages?.calendar?.singleTag,
      calSingleHeadline: content.pages?.calendar?.singleHeadline,
    };
    return fallbacks[key] ?? '';
  };

  const tabs = [
    { id: 'dashboard', label: 'Übersicht', Icon: LayoutDashboard, roles: ['admin'] },
    { id: 'inquiries', label: `Anfragen (${inquiries.filter((i) => i.status === 'new').length})`, Icon: Mail, roles: ['admin'] },
    { id: 'texts', label: 'Seiteninhalte', Icon: FileEdit, roles: ['admin'] },
    { id: 'blog', label: 'Ratgeber', Icon: BookOpen, roles: ['admin', 'editor'] },
    { id: 'users', label: 'Zugänge', Icon: Users, roles: ['admin'] },
    {
      id: 'history',
      label: isAdmin ? 'Verlauf & Konto' : 'Mein Konto',
      Icon: History,
      roles: ['admin', 'editor'],
    },
  ].filter((tab) => tab.roles.includes(role));

  return (
    <MotionConfig reducedMotion="always">
      <div className="min-h-screen bg-[#F4F2E6]/50 text-[#384808] flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#172002] text-white border-b border-[#A09048]/40">
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-white rounded-lg p-1 grid place-items-center shrink-0">
                <img
                  src="/images/dog-camper-logo.png"
                  alt="Dog-Camper"
                  className="w-7 h-7 object-contain"
                />
              </span>
              <div>
                <div className="font-spartan font-extrabold uppercase text-sm sm:text-base leading-none">
                  {isBlogOnly ? 'Dog-Camper Ratgeber' : 'Dog-Camper CMS'}
                </div>
                <div className="text-[11px] text-[#A09048]">
                  {currentUser?.email ? `${currentUser.email} • ` : ''}
                  {isBlogOnly ? 'Nur Ratgeber-Zugang' : 'Voller Admin-Zugang'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#384808] border border-[#A09048]/40 text-white hover:bg-[#A09048] hover:text-[#172002] font-spartan font-bold text-xs uppercase tracking-wider no-underline"
              >
                <span>Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => saveCms()}
                disabled={saving || !cms}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#A09048] hover:bg-white text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                <span>
                  {saving ? 'Speichere…' : isBlogOnly ? 'Ratgeber speichern' : 'Alles speichern'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  confirmAction({
                    title: 'Abmelden bestätigen',
                    message: 'Möchtest du dich wirklich aus dem Dog-Camper Admin-Bereich abmelden?',
                    confirmLabel: 'Jetzt abmelden',
                    variant: 'warning',
                    onConfirm: handleLogout,
                  })
                }
                title="Abmelden"
                className="p-2 bg-transparent border border-[#A09048]/40 text-[#F4F2E6] hover:bg-white/10 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Topbar Navigation */}
          <nav
            aria-label="Admin Navigation"
            className="bg-[#242E05] border-t border-[#A09048]/25 px-4 sm:px-6"
          >
            <div className="max-w-[1520px] mx-auto flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map((tab) => {
                const Icon = tab.Icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#A09048] text-[#172002]'
                        : 'bg-transparent text-[#F4F2E6]/85 hover:bg-[#384808] hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#172002]' : 'text-[#A09048]'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* Full-Width Main Area (no sidebar, no animations) */}
        <main className="flex-1 max-w-[1520px] w-full mx-auto px-4 sm:px-6 py-6 min-w-0">
          {!cms ? (
            <p className="font-body text-sm text-[#585828]">Lade Inhalte aus PostgreSQL…</p>
          ) : (
            <>
              {/* 0. DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* Welcome & Quick Jump Strip */}
                  <div className="bg-[#172002] text-white border border-[#A09048]/45 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <span className="inline-block font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#A09048]">
                        Dog-Camper Redaktion &amp; CMS
                      </span>
                      <h1 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-white m-0">
                        Willkommen im Verwaltungsbereich
                      </h1>
                      <p className="font-body text-xs sm:text-sm text-[#F4F2E6]/80 m-0">
                        Bearbeite alle Seiten direkt visuell, verwalte Fahrzeuge &amp; Preise oder erstelle neue Ratgeber-Artikel.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'Startseite', action: () => { setActiveTab('texts'); setActivePage('home'); } },
                        { label: 'Preise', action: () => { setActiveTab('texts'); setActivePage('preise'); } },
                        { label: 'Fahrzeugvorstellung', action: () => { setActiveTab('texts'); setActivePage('fahrzeugvorstellung'); } },
                        { label: 'Verfügbarkeit', action: () => { setActiveTab('texts'); setActivePage('verfuegbarkeit'); } },
                        { label: 'Ratgeber-Studio', action: () => setActiveTab('blog') },
                      ].map((q) => (
                        <button
                          key={q.label}
                          type="button"
                          onClick={q.action}
                          className="px-3.5 py-2 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] border border-[#A09048]/45 font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4 Live KPI Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <button
                      type="button"
                      onClick={() => { setActiveTab('texts'); setActivePage('fahrzeugvorstellung'); }}
                      className="text-left bg-white border border-[#A09048]/35 hover:border-[#384808] p-5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-spartan font-bold uppercase text-[#889028]">
                        <span>Fahrzeuge sichtbar</span>
                        <Car className="w-4 h-4 text-[#A09048]" />
                      </div>
                      <div className="font-spartan font-extrabold text-3xl text-[#384808] mt-2">
                        {overview?.stats?.vehiclesVisible ?? cms.vehicles.length} /{' '}
                        {overview?.stats?.vehiclesTotal ?? cms.vehicles.length}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('blog')}
                      className="text-left bg-white border border-[#A09048]/35 hover:border-[#384808] p-5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-spartan font-bold uppercase text-[#889028]">
                        <span>Ratgeber veröffentlicht</span>
                        <BookOpen className="w-4 h-4 text-[#A09048]" />
                      </div>
                      <div className="font-spartan font-extrabold text-3xl text-[#384808] mt-2">
                        {overview?.stats?.blogPublished ?? (cms.blogPosts || []).filter((p) => p.published).length} /{' '}
                        {overview?.stats?.blogTotal ?? (cms.blogPosts || []).length}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setActiveTab('texts'); setActivePage('home'); setEditingSectionId('testimonials'); }}
                      className="text-left bg-white border border-[#A09048]/35 hover:border-[#384808] p-5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-spartan font-bold uppercase text-[#889028]">
                        <span>Kundenstimmen</span>
                        <MessageSquareQuote className="w-4 h-4 text-[#A09048]" />
                      </div>
                      <div className="font-spartan font-extrabold text-3xl text-[#384808] mt-2">
                        {overview?.stats?.reviewsTotal ?? cms.reviews.length}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('history')}
                      className="text-left bg-white border border-[#A09048]/35 hover:border-[#384808] p-5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-spartan font-bold uppercase text-[#889028]">
                        <span>Versionen &amp; Bilder</span>
                        <History className="w-4 h-4 text-[#A09048]" />
                      </div>
                      <div className="font-spartan font-extrabold text-3xl text-[#384808] mt-2">
                        {(overview?.versions || []).length} <span className="text-sm font-bold text-[#889028]">• {uploads.length} WebP</span>
                      </div>
                    </button>
                  </div>

                  {/* Audit Log & System Status */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 bg-white border border-[#A09048]/35 p-6 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-[#889028]" />
                          <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                            Letzte Aktivitäten (Audit-Log)
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab('history')}
                          className="text-xs font-spartan font-bold uppercase text-[#889028] hover:text-[#384808] bg-transparent border-0 cursor-pointer"
                        >
                          Alle Versionen →
                        </button>
                      </div>
                      {!overview?.auditLog?.length ? (
                        <p className="text-sm text-[#585828] m-0">Noch keine Änderungen protokolliert.</p>
                      ) : (
                        <div className="divide-y divide-[#F4F2E6] text-xs sm:text-sm">
                          {overview.auditLog.slice(0, 10).map((entry) => {
                            const actionMap = {
                              CMS_UPDATED: 'Inhalte gespeichert',
                              ADMIN_LOGIN: 'Admin angemeldet',
                              IMAGE_UPLOADED: 'Bild hochgeladen',
                              VERSION_RESTORED: 'Version wiederhergestellt',
                              PASSWORD_CHANGED: 'Passwort geändert',
                            };
                            return (
                              <div key={entry.id} className="py-2.5 flex flex-wrap justify-between gap-2">
                                <span>
                                  <strong className="font-spartan text-[#384808]">
                                    {actionMap[entry.action] || entry.action}
                                  </strong>{' '}
                                  <span className="text-[#585828]">von {entry.actor || 'System'}</span>
                                </span>
                                <span className="text-[#889028] font-mono text-xs">
                                  {formatDateDe(entry.created_at)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-4 bg-white border border-[#A09048]/35 p-6 space-y-4">
                      <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                        Systemstatus
                      </h2>
                      <div className="space-y-3 text-xs sm:text-sm">
                        <div className="flex items-center justify-between p-3 bg-[#F4F2E6]/60 border border-[#A09048]/25">
                          <span className="font-bold text-[#384808]">PostgreSQL Datenbank</span>
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 font-spartan font-bold text-[11px] uppercase">
                            Verbunden
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#F4F2E6]/60 border border-[#A09048]/25">
                          <span className="font-bold text-[#384808]">Podcast-Sektion</span>
                          <span
                            className={`px-2 py-0.5 font-spartan font-bold text-[11px] uppercase ${
                              cms.texts?.podcastEnabled === 'false'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                          >
                            {cms.texts?.podcastEnabled === 'false' ? 'Ausgeblendet' : 'Aktiv'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#F4F2E6]/60 border border-[#A09048]/25">
                          <span className="font-bold text-[#384808]">Bilder (WebP in DB)</span>
                          <span className="font-spartan font-extrabold text-[#384808]">
                            {overview?.stats?.uploadsTotal ?? uploads.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 1. LIVE VISUAL SECTION EDITOR (matching CVB-Office / CVB-Tool) */}
              {activeTab === 'texts' && (
                <div className="space-y-4">
                  <div className="bg-white border border-[#A09048]/35 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {[
                        { id: 'home', label: 'Startseite (/)', href: '/' },
                        { id: 'preise', label: 'Preise (/preise)', href: '/preise' },
                        {
                          id: 'fahrzeugvorstellung',
                          label: 'Fahrzeugvorstellung',
                          href: '/fahrzeugvorstellung',
                        },
                        {
                          id: 'verfuegbarkeit',
                          label: 'Verfügbarkeitskalender',
                          href: '/verfuegbarkeitskalender',
                        },
                      ].map((pg) => (
                        <button
                          key={pg.id}
                          type="button"
                          onClick={() => setActivePage(pg.id)}
                          className={`px-3.5 py-1.5 font-spartan font-extrabold text-xs uppercase tracking-wider border cursor-pointer transition-colors ${
                            activePage === pg.id
                              ? 'bg-[#384808] border-[#384808] text-white'
                              : 'bg-[#F4F2E6] border-[#A09048]/35 text-[#384808] hover:bg-[#A09048]/25'
                          }`}
                        >
                          {pg.label}
                        </button>
                      ))}
                    </div>
                    <Link
                      href={
                        activePage === 'preise'
                          ? '/preise'
                          : activePage === 'fahrzeugvorstellung'
                          ? '/fahrzeugvorstellung'
                          : activePage === 'verfuegbarkeit'
                          ? '/verfuegbarkeitskalender'
                          : '/'
                      }
                      target="_blank"
                      className="text-xs font-spartan font-bold uppercase text-[#889028] hover:text-[#384808] no-underline"
                    >
                      Live-Seite öffnen ↗
                    </Link>
                  </div>

                  <SiteContentProvider value={mergeSiteData(cms)}>
                    <div className="admin-static-preview border border-[#A09048]/40 bg-white overflow-hidden shadow-lg">
                      <style>{`
                        .admin-static-preview *, .admin-static-preview *::before, .admin-static-preview *::after {
                          animation: none !important;
                          transition: none !important;
                        }
                        .admin-static-preview [style*="opacity: 0"],
                        .admin-static-preview [style*="opacity:0"] {
                          opacity: 1 !important;
                        }
                        .admin-static-preview [style*="clip-path"] {
                          clip-path: none !important;
                        }
                      `}</style>
                      {activePage === 'home' &&
                        [
                          { id: 'hero', label: 'Hero', el: <HeroSection adminPreview />, edit: 'hero' },
                          {
                            id: 'philosophy',
                            label: 'Willkommen & Abverkauf',
                            el: (
                              <PhilosophySection
                                adminPreview
                                onEditPart={(partId) => setEditingSectionId(partId)}
                              />
                            ),
                            edit: null,
                          },
                          { id: 'fleet', label: 'Fahrzeuge', el: <FleetSection adminPreview />, edit: 'fleet' },
                          { id: 'availability', label: 'Verfügbarkeit', el: <AvailabilityWidgetSection />, edit: 'availability' },
                          { id: 'about', label: 'Über uns', el: <AboutSection />, edit: 'about' },
                          { id: 'addons', label: 'Zusatzpakete', el: <AddonsSection />, edit: 'addons' },
                          { id: 'podcast', label: 'Podcast', el: <PodcastSection adminPreview />, edit: 'podcast' },
                          { id: 'reviews', label: 'Kundenstimmen', el: <TestimonialsSection />, edit: 'testimonials' },
                          { id: 'footer', label: 'Partner & Kontakt', el: <FooterCurtainStage />, edit: 'contact' },
                        ].map((sec) => (
                          <div key={sec.id} className="relative border-b border-[#A09048]/20">
                            {(sec.edit || sec.tab) && (
                              <div className="absolute top-4 right-4 z-30">
                                <button
                                  type="button"
                                  onClick={() =>
                                    sec.edit
                                      ? setEditingSectionId(sec.edit)
                                      : setActiveTab(sec.tab)
                                  }
                                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#242E05]/95 hover:bg-[#384808] text-white border border-[#A09048] shadow-2xl backdrop-blur-md font-spartan font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105 cursor-pointer"
                                >
                                  <span className="w-5 h-5 rounded-full bg-[#889028] text-white flex items-center justify-center shrink-0">
                                    <FileEdit className="w-3 h-3" />
                                  </span>
                                  <span>{sec.label} bearbeiten</span>
                                </button>
                              </div>
                            )}
                            <div className="pointer-events-none select-none">{sec.el}</div>
                          </div>
                        ))}

                      {activePage === 'preise' && (
                        <div>
                          <PreiseSections
                            adminPreview
                            onEditSection={(secId) => setEditingSectionId(secId)}
                          />
                        </div>
                      )}

                      {activePage === 'fahrzeugvorstellung' && (
                        <div>
                          <FahrzeugvorstellungSections
                            adminPreview
                            onEditSection={(secId) => setEditingSectionId(secId)}
                          />
                        </div>
                      )}

                      {activePage === 'verfuegbarkeit' && (
                        <div>
                          <VerfuegbarkeitSections
                            adminPreview
                            onEditSection={(secId) => setEditingSectionId(secId)}
                          />
                        </div>
                      )}
                    </div>
                  </SiteContentProvider>

                  {/* Slide-out Section Edit Drawer */}
                  {(() => {
                    const isSingleVehicleEdit =
                      typeof editingSectionId === 'string' && editingSectionId.startsWith('fleet:');
                    const singleVehicleId = isSingleVehicleEdit
                      ? editingSectionId.slice('fleet:'.length)
                      : null;
                    const activeSectionKey = isSingleVehicleEdit ? 'fleet' : editingSectionId;
                    const activeSectionEditor = activeSectionKey
                      ? SECTION_EDITORS[activeSectionKey]
                      : null;
                    const singleVehicleObj = isSingleVehicleEdit
                      ? (cms.vehicles || []).find((v) => v.id === singleVehicleId)
                      : null;
                    if (!editingSectionId || !activeSectionEditor) return null;
                    return (
                    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]">
                      <div className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-[#A09048]/40 flex flex-col justify-between overflow-y-auto">
                        <div className="p-6 space-y-5">
                          <div className="flex items-center justify-between border-b border-[#F4F2E6] pb-4">
                            <h3 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                              {isSingleVehicleEdit
                                ? `Fahrzeug: ${singleVehicleObj?.shortTitle || singleVehicleObj?.title || singleVehicleId}`
                                : activeSectionEditor.label}
                            </h3>
                            <button
                              type="button"
                              onClick={() => setEditingSectionId(null)}
                              className="p-2 text-[#585828] hover:text-[#384808] bg-transparent border-0 cursor-pointer"
                              aria-label="Schließen"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="space-y-4">
                            {(isSingleVehicleEdit ? [] : activeSectionEditor.fields).map((f) => {
                              const fieldVal = getFieldValue(f.key);
                              return (
                                <div key={f.key}>
                                  <label className="block font-spartan font-bold text-xs uppercase tracking-wider text-[#384808] mb-1.5">
                                    {f.label}
                                  </label>
                                  {f.type === 'image' ? (
                                    <div className="space-y-2">
                                      {fieldVal && (
                                        <img
                                          src={resolveMediaUrl(fieldVal)}
                                          alt={f.label}
                                          className="w-full max-h-40 object-cover border border-[#A09048]/35 bg-[#F4F2E6]"
                                        />
                                      )}
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={fieldVal}
                                          placeholder="/images/..."
                                          onChange={(e) =>
                                            setCms({
                                              ...cms,
                                              texts: { ...cms.texts, [f.key]: e.target.value },
                                            })
                                          }
                                          className="flex-1 h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs font-mono text-[#384808]"
                                        />
                                        <label className="inline-flex items-center gap-1.5 px-3 bg-[#384808] text-white text-xs font-spartan font-bold uppercase cursor-pointer shrink-0">
                                          <Upload className="w-3.5 h-3.5" />
                                          <span>Upload</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                              const file = e.target.files?.[0];
                                              uploadImageFile(file, (url) => {
                                                setCms((prev) => ({
                                                  ...prev,
                                                  texts: { ...prev.texts, [f.key]: url },
                                                }));
                                              });
                                            }}
                                          />
                                        </label>
                                      </div>
                                    </div>
                                  ) : f.type === 'textarea' ? (
                                    <textarea
                                      rows={4}
                                      value={fieldVal}
                                      onChange={(e) =>
                                        setCms({
                                          ...cms,
                                          texts: { ...cms.texts, [f.key]: e.target.value },
                                        })
                                      }
                                      className="w-full p-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm font-body text-[#384808]"
                                    />
                                  ) : (
                                    <input
                                      type="text"
                                      value={fieldVal}
                                      onChange={(e) =>
                                        setCms({
                                          ...cms,
                                          texts: { ...cms.texts, [f.key]: e.target.value },
                                        })
                                      }
                                      className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm font-body text-[#384808]"
                                    />
                                  )}
                                </div>
                              );
                            })}

                            {/* Inline Counters Editor inside Über uns Drawer */}
                            {editingSectionId === 'about' && (() => {
                              let stats = staticContent.aboutUs.stats;
                              let chapters = staticContent.aboutUs.chapters;
                              try {
                                if (cms.texts?.aboutStatsJson) stats = JSON.parse(cms.texts.aboutStatsJson);
                              } catch {}
                              try {
                                if (cms.texts?.aboutChaptersJson) chapters = JSON.parse(cms.texts.aboutChaptersJson);
                              } catch {}
                              const updateChapter = (cIdx, patch) => {
                                const next = [...chapters];
                                next[cIdx] = { ...chapters[cIdx], ...patch };
                                setCms({
                                  ...cms,
                                  texts: { ...cms.texts, aboutChaptersJson: JSON.stringify(next) },
                                });
                              };
                              return (
                                <div className="space-y-5 pt-3 border-t border-[#F4F2E6]">
                                  <div className="space-y-3">
                                    <span className="block font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                      Zähler / Kennzahlen
                                    </span>
                                    {stats.map((st, idx) => (
                                      <div key={st.id || idx} className="grid grid-cols-3 gap-2">
                                        <input
                                          type="text"
                                          value={st.value}
                                          placeholder="Zahl"
                                          onChange={(e) => {
                                            const next = [...stats];
                                            next[idx] = { ...st, value: e.target.value };
                                            setCms({
                                              ...cms,
                                              texts: { ...cms.texts, aboutStatsJson: JSON.stringify(next) },
                                            });
                                          }}
                                          className="h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs font-bold"
                                        />
                                        <input
                                          type="text"
                                          value={st.label}
                                          placeholder="Beschriftung"
                                          onChange={(e) => {
                                            const next = [...stats];
                                            next[idx] = { ...st, label: e.target.value };
                                            setCms({
                                              ...cms,
                                              texts: { ...cms.texts, aboutStatsJson: JSON.stringify(next) },
                                            });
                                          }}
                                          className="col-span-2 h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs"
                                        />
                                      </div>
                                    ))}
                                  </div>

                                  <div className="space-y-3 pt-3 border-t border-[#F4F2E6]">
                                    <span className="block font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                      Story-Kapitel ({chapters.length})
                                    </span>
                                    {chapters.map((ch, cIdx) => (
                                      <div
                                        key={ch.id || cIdx}
                                        className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2"
                                      >
                                        <div className="text-[10px] font-spartan font-extrabold uppercase text-[#889028]">
                                          Kapitel {String(cIdx + 1).padStart(2, '0')}
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Titel
                                          </label>
                                          <input
                                            type="text"
                                            value={ch.title || ''}
                                            onChange={(e) => updateChapter(cIdx, { title: e.target.value })}
                                            className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                          />
                                        </div>
                                        {ch.lead !== undefined && (
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Einleitungszeile
                                            </label>
                                            <input
                                              type="text"
                                              value={ch.lead || ''}
                                              onChange={(e) => updateChapter(cIdx, { lead: e.target.value })}
                                              className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        )}
                                        {Array.isArray(ch.paragraphs) && (
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Absätze (1 Absatz pro Zeile)
                                            </label>
                                            <textarea
                                              rows={Math.max(2, ch.paragraphs.length + 1)}
                                              value={ch.paragraphs.join('\n')}
                                              onChange={(e) =>
                                                updateChapter(cIdx, {
                                                  paragraphs: e.target.value
                                                    .split('\n')
                                                    .map((s) => s.trim())
                                                    .filter(Boolean),
                                                })
                                              }
                                              className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        )}
                                        {Array.isArray(ch.bullets) && (
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Aufzählungspunkte (1 Punkt pro Zeile)
                                            </label>
                                            <textarea
                                              rows={Math.max(3, ch.bullets.length)}
                                              value={ch.bullets.map((b) => b.text).join('\n')}
                                              onChange={(e) => {
                                                const lines = e.target.value.split('\n');
                                                const nextBullets = lines
                                                  .map((line, bIdx) => ({
                                                    icon: ch.bullets[bIdx]?.icon || 'paw',
                                                    text: line.trim(),
                                                  }))
                                                  .filter((b) => b.text);
                                                updateChapter(cIdx, { bullets: nextBullets });
                                              }}
                                              className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        )}
                                        {ch.closing !== undefined && (
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Abschlusszeile
                                            </label>
                                            <input
                                              type="text"
                                              value={ch.closing || ''}
                                              onChange={(e) => updateChapter(cIdx, { closing: e.target.value })}
                                              className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })()}

                            {/* Inline Podcast Enable/Disable Toggle inside Podcast Drawer */}
                            {editingSectionId === 'podcast' && (
                              <div className="pt-3 border-t border-[#F4F2E6] flex items-center justify-between gap-3">
                                <div>
                                  <div className="font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                    Podcast auf der Website anzeigen
                                  </div>
                                  <div className="font-body text-xs text-[#585828]">
                                    Deaktiviere diesen Bereich, um ihn auf der Live-Website auszublenden.
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCms({
                                      ...cms,
                                      texts: {
                                        ...cms.texts,
                                        podcastEnabled:
                                          cms.texts?.podcastEnabled === 'false' ? 'true' : 'false',
                                      },
                                    })
                                  }
                                  className={`px-3.5 py-2 font-spartan font-extrabold text-xs uppercase tracking-wider border cursor-pointer shrink-0 ${
                                    cms.texts?.podcastEnabled === 'false'
                                      ? 'bg-amber-100 border-amber-400 text-amber-900'
                                      : 'bg-[#384808] border-[#384808] text-white'
                                  }`}
                                >
                                  {cms.texts?.podcastEnabled === 'false'
                                    ? 'Deaktiviert (Einschalten)'
                                    : 'Aktiviert (Ausschalten)'}
                                </button>
                              </div>
                            )}

                            {/* Inline Addon Cards Editor inside Zusatzpakete Drawer */}
                            {editingSectionId === 'addons' && (() => {
                              let addonsList = staticContent.addons.items;
                              try {
                                if (cms.texts?.addonsItemsJson) addonsList = JSON.parse(cms.texts.addonsItemsJson);
                              } catch {}
                              const saveAddons = (next) =>
                                setCms({
                                  ...cms,
                                  texts: { ...cms.texts, addonsItemsJson: JSON.stringify(next) },
                                });
                              return (
                                <div className="space-y-4 pt-3 border-t border-[#F4F2E6]">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="block font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                      Zusatzpaket-Karten ({addonsList.length})
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newId = `addon-${Date.now()}`;
                                      saveAddons([
                                        ...addonsList,
                                        {
                                          id: newId,
                                          title: 'Neues Zusatzpaket',
                                          price: 'Auf Anfrage',
                                          desc: 'Beschreibung des neuen Zusatzpakets.',
                                          image: '/images/live/starlink.webp',
                                          imageAlt: 'Neues Zusatzpaket',
                                          ctaLabel: 'Zur Anfrage hinzufügen',
                                        },
                                      ]);
                                      requestAnimationFrame(() =>
                                        setTimeout(
                                          () =>
                                            document
                                              .getElementById(`addon-card-${newId}`)
                                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                                          40,
                                        ),
                                      );
                                    }}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                                  >
                                    <Plus className="w-4 h-4" />
                                    <span>Neues Zusatzpaket hinzufügen</span>
                                  </button>
                                  {addonsList.map((ad, idx) => (
                                    <div
                                      id={`addon-card-${ad.id || idx}`}
                                      key={ad.id || idx}
                                      className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                          {String(idx + 1).padStart(2, '0')} • {ad.title || 'Zusatzpaket'}
                                        </span>
                                        <div className="flex items-center gap-1">
                                          <button
                                            type="button"
                                            onClick={() => saveAddons(moveItem(addonsList, idx, -1))}
                                            disabled={idx === 0}
                                            className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                          >
                                            <ArrowUp className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => saveAddons(moveItem(addonsList, idx, 1))}
                                            disabled={idx === addonsList.length - 1}
                                            className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                          >
                                            <ArrowDown className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              confirmAction({
                                                title: 'Zusatzpaket löschen',
                                                message: `Möchtest du „${ad.title || 'Zusatzpaket'}“ wirklich entfernen?`,
                                                confirmLabel: 'Entfernen',
                                                onConfirm: () => {
                                                  saveAddons(addonsList.filter((_, i) => i !== idx));
                                                  showToast('Zusatzpaket entfernt.', 'info');
                                                },
                                              })
                                            }
                                            className="p-1 bg-white border border-red-300 text-red-600 cursor-pointer"
                                            title="Karte löschen"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Titel
                                        </label>
                                        <input
                                          type="text"
                                          value={ad.title || ''}
                                          placeholder="Titel"
                                          onChange={(e) => {
                                            const next = [...addonsList];
                                            next[idx] = { ...ad, title: e.target.value, imageAlt: e.target.value };
                                            saveAddons(next);
                                          }}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                        />
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Preis / Badge-Text
                                          </label>
                                          <input
                                            type="text"
                                            value={ad.price || ''}
                                            placeholder="z. B. Nur 99,- € / Woche"
                                            onChange={(e) => {
                                              const next = [...addonsList];
                                              next[idx] = { ...ad, price: e.target.value };
                                              saveAddons(next);
                                            }}
                                            className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Button-Text
                                          </label>
                                          <input
                                            type="text"
                                            value={ad.ctaLabel ?? 'Zur Anfrage hinzufügen'}
                                            onChange={(e) => {
                                              const next = [...addonsList];
                                              next[idx] = { ...ad, ctaLabel: e.target.value };
                                              saveAddons(next);
                                            }}
                                            className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                          />
                                        </div>
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Beschreibung
                                        </label>
                                        <textarea
                                          rows={3}
                                          value={ad.desc || ''}
                                          onChange={(e) => {
                                            const next = [...addonsList];
                                            next[idx] = { ...ad, desc: e.target.value };
                                            saveAddons(next);
                                          }}
                                          className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Bild URL / Upload
                                        </label>
                                        <div className="flex gap-2">
                                          <input
                                            type="text"
                                            value={ad.image || ''}
                                            onChange={(e) => {
                                              const next = [...addonsList];
                                              next[idx] = { ...ad, image: e.target.value };
                                              saveAddons(next);
                                            }}
                                            className="flex-1 h-9 px-2 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                          />
                                          <label className="inline-flex items-center gap-1 px-3 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer">
                                            <Upload className="w-3 h-3" />
                                            <span>Bild</span>
                                            <input
                                              type="file"
                                              accept="image/*"
                                              className="hidden"
                                              onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                uploadImageFile(f, (url) => {
                                                  const next = [...addonsList];
                                                  next[idx] = { ...ad, image: url };
                                                  setCms((prev) => ({
                                                    ...prev,
                                                    texts: { ...prev.texts, addonsItemsJson: JSON.stringify(next) },
                                                  }));
                                                });
                                              }}
                                            />
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}

                            {/* Inline Partner Cards Editor inside Partner & Kontakt Drawer */}
                            {editingSectionId === 'contact' && (() => {
                              let partnersList = staticContent.partners.items;
                              try {
                                if (cms.texts?.partnersItemsJson) partnersList = JSON.parse(cms.texts.partnersItemsJson);
                              } catch {}
                              return (
                                <div className="space-y-4 pt-3 border-t border-[#F4F2E6]">
                                  <span className="block font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                    Partner-Karten / Linkempfehlungen ({partnersList.length})
                                  </span>
                                  {partnersList.map((pt, idx) => (
                                    <div key={pt.name + idx} className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2">
                                      <input
                                        type="text"
                                        value={pt.name}
                                        placeholder="Name"
                                        onChange={(e) => {
                                          const next = [...partnersList];
                                          next[idx] = { ...pt, name: e.target.value };
                                          setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                        }}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                      />
                                      <input
                                        type="text"
                                        value={pt.subtitle || ''}
                                        placeholder="Untertitel"
                                        onChange={(e) => {
                                          const next = [...partnersList];
                                          next[idx] = { ...pt, subtitle: e.target.value };
                                          setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                        }}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                      <div className="grid grid-cols-2 gap-2">
                                        <input
                                          type="text"
                                          value={pt.phone || ''}
                                          placeholder="Telefon"
                                          onChange={(e) => {
                                            const next = [...partnersList];
                                            next[idx] = { ...pt, phone: e.target.value };
                                            setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                          }}
                                          className="h-9 px-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                        <input
                                          type="url"
                                          value={pt.href || ''}
                                          placeholder="Website-Link"
                                          onChange={(e) => {
                                            const next = [...partnersList];
                                            next[idx] = { ...pt, href: e.target.value };
                                            setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                          }}
                                          className="h-9 px-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <textarea
                                        rows={2}
                                        value={pt.desc || ''}
                                        placeholder="Beschreibung"
                                        onChange={(e) => {
                                          const next = [...partnersList];
                                          next[idx] = { ...pt, desc: e.target.value };
                                          setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                        }}
                                        className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={pt.image || ''}
                                          onChange={(e) => {
                                            const next = [...partnersList];
                                            next[idx] = { ...pt, image: e.target.value };
                                            setCms({ ...cms, texts: { ...cms.texts, partnersItemsJson: JSON.stringify(next) } });
                                          }}
                                          className="flex-1 h-9 px-2 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                        />
                                        <label className="inline-flex items-center gap-1 px-3 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer">
                                          <Upload className="w-3 h-3" />
                                          <span>Bild</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                              const f = e.target.files?.[0];
                                              uploadImageFile(f, (url) => {
                                                const next = [...partnersList];
                                                next[idx] = { ...pt, image: url };
                                                setCms((prev) => ({
                                                  ...prev,
                                                  texts: { ...prev.texts, partnersItemsJson: JSON.stringify(next) },
                                                }));
                                              });
                                            }}
                                          />
                                        </label>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}

                            {/* Inline Vehicles Editor inside Seiteninhalte Drawer */}
                            {activeSectionKey === 'fleet' && (
                              <div className="space-y-4">
                                {isSingleVehicleEdit ? (
                                  <button
                                    type="button"
                                    onClick={() => setEditingSectionId('fleet')}
                                    className="px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/40 text-[#384808] font-spartan font-bold text-xs uppercase tracking-wider cursor-pointer"
                                  >
                                    ← Alle Fahrzeuge anzeigen / Neues hinzufügen
                                  </button>
                                ) : (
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
                                          galleryLabel: 'Innenraum',
                                          galleryUrl: `/fahrzeugvorstellung#${newId}`,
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
                                    requestAnimationFrame(() =>
                                      setTimeout(
                                        () =>
                                          document
                                            .getElementById(`fleet-card-${newId}`)
                                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                                        40,
                                      ),
                                    );
                                  }}
                                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                                >
                                  <Plus className="w-4 h-4" />
                                  <span>Neues Fahrzeug hinzufügen</span>
                                </button>
                                )}

                                {cms.vehicles.map((v, idx) => {
                                  if (isSingleVehicleEdit && v.id !== singleVehicleId) return null;
                                  const baseFleet =
                                    staticContent.fleet.vehicles.find((fv) => fv.id === v.id) || {};
                                  const updateV = (patch) => {
                                    const updated = [...cms.vehicles];
                                    updated[idx] = { ...v, ...patch };
                                    setCms({ ...cms, vehicles: updated });
                                  };
                                  const valName = v.name ?? v.title ?? baseFleet.name ?? '';
                                  const valShortTitle = v.shortTitle ?? baseFleet.shortTab ?? '';
                                  const valMinDays = v.minDays ?? 'ab 7 Tage';
                                  const valSubtitle = v.subtitle ?? baseFleet.subtitle ?? '';
                                  const valBadge = v.badge ?? baseFleet.badge ?? '';
                                  const valPriceNote = v.priceNote ?? baseFleet.priceNote ?? 'Ganzjähriger Festpreis';
                                  const valPrice = v.pricePerNight ?? baseFleet.pricePerNight ?? '';
                                  const valPriceUnit = v.priceUnit ?? baseFleet.priceUnit ?? '/ Tag';
                                  const valDogBadge = v.dogBadge ?? baseFleet.dogBadge ?? '0 € Hund';
                                  const valDesc = v.description ?? v.introText ?? baseFleet.description ?? '';
                                  const valLicense = v.license ?? baseFleet.license ?? '';
                                  const valSleeps = v.sleeps ?? baseFleet.sleeps ?? '';
                                  const valDogs = v.dogs ?? baseFleet.dogs ?? 'Hund kostenlos';
                                  const valEquipHeading = v.equipHeading ?? baseFleet.equipHeading ?? 'Voll ausgestattet für euer Abenteuer';
                                  const valHighlights =
                                    Array.isArray(v.highlights) && v.highlights.length
                                      ? v.highlights
                                      : baseFleet.highlights || v.coreSpecs || [];
                                  const valComfortHeading = v.comfortHeading ?? baseFleet.comfortHeading ?? 'Mehr Komfort für Mensch & Hund';
                                  const valComfortItems =
                                    Array.isArray(v.comfortItems) && v.comfortItems.length
                                      ? v.comfortItems
                                      : baseFleet.comfortItems || [];
                                  const valClosing = v.closingLine ?? v.importantNote ?? baseFleet.closingLine ?? '';
                                  const valGalleryLabel = v.galleryLabel ?? baseFleet.galleryLabel ?? 'Innenraum';
                                  const valGalleryUrl = v.galleryUrl ?? baseFleet.galleryUrl ?? `/fahrzeugvorstellung#${v.id}`;
                                  const valCtaLabel = v.ctaLabel ?? baseFleet.ctaLabel ?? 'Anfragen';
                                  const valBookingUrl = v.bookingUrl ?? v.bookingWidgetUrl ?? baseFleet.bookingUrl ?? '';
                                  const valPrimaryImage = v.image ?? v.images?.[0] ?? baseFleet.image ?? '';

                                  return (
                                  <div
                                    id={`fleet-card-${v.id}`}
                                    key={v.id}
                                    className={`border p-4 space-y-3 ${
                                      v.visible === false
                                        ? 'border-amber-400 bg-amber-50/40 opacity-75'
                                        : 'border-[#A09048]/35 bg-[#F4F2E6]/35'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <strong className="font-spartan text-sm text-[#384808]">
                                        #{idx + 1} {valName || v.title}
                                      </strong>
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setCms({
                                              ...cms,
                                              vehicles: moveItem(cms.vehicles, idx, -1),
                                            })
                                          }
                                          disabled={idx === 0}
                                          className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                        >
                                          <ArrowUp className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setCms({
                                              ...cms,
                                              vehicles: moveItem(cms.vehicles, idx, 1),
                                            })
                                          }
                                          disabled={idx === cms.vehicles.length - 1}
                                          className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                        >
                                          <ArrowDown className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => updateV({ visible: v.visible === false })}
                                          className="px-2 py-1 bg-white border border-[#A09048]/40 text-[11px] font-spartan font-bold uppercase cursor-pointer"
                                        >
                                          {v.visible === false ? 'Anzeigen' : 'Verbergen'}
                                        </button>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Badge oben links
                                        </label>
                                        <input
                                          type="text"
                                          value={valBadge}
                                          onChange={(e) => updateV({ badge: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Hund-Badge (Bild)
                                        </label>
                                        <input
                                          type="text"
                                          value={valDogBadge}
                                          onChange={(e) => updateV({ dogBadge: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Preis-Hinweis
                                        </label>
                                        <input
                                          type="text"
                                          value={valPriceNote}
                                          onChange={(e) => updateV({ priceNote: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Preis
                                        </label>
                                        <input
                                          type="text"
                                          value={valPrice}
                                          onChange={(e) => updateV({ pricePerNight: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Einheit
                                        </label>
                                        <input
                                          type="text"
                                          value={valPriceUnit}
                                          onChange={(e) => updateV({ priceUnit: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Untertitel (über Titel)
                                      </label>
                                      <input
                                        type="text"
                                        value={valSubtitle}
                                        onChange={(e) => updateV({ subtitle: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Fahrzeugname (Titel)
                                      </label>
                                      <input
                                        type="text"
                                        value={valName}
                                        onChange={(e) => updateV({ name: e.target.value, title: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Beschreibung
                                      </label>
                                      <textarea
                                        rows={2}
                                        value={valDesc}
                                        onChange={(e) => updateV({ description: e.target.value, introText: e.target.value })}
                                        className="w-full p-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div className="grid grid-cols-3 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Führerschein
                                        </label>
                                        <input
                                          type="text"
                                          value={valLicense}
                                          onChange={(e) => updateV({ license: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Personen
                                        </label>
                                        <input
                                          type="text"
                                          value={valSleeps}
                                          onChange={(e) => updateV({ sleeps: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Hund-Pill
                                        </label>
                                        <input
                                          type="text"
                                          value={valDogs}
                                          onChange={(e) => updateV({ dogs: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Tab 1 Überschrift
                                      </label>
                                      <input
                                        type="text"
                                        value={valEquipHeading}
                                        onChange={(e) => updateV({ equipHeading: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs mb-1.5"
                                      />
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Tab 1 Punkte (1 Punkt pro Zeile)
                                      </label>
                                      <textarea
                                        rows={4}
                                        value={valHighlights.join('\n')}
                                        onChange={(e) =>
                                          updateV({
                                            highlights: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                                          })
                                        }
                                        className="w-full p-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Tab 2 Überschrift
                                      </label>
                                      <input
                                        type="text"
                                        value={valComfortHeading}
                                        onChange={(e) => updateV({ comfortHeading: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs mb-1.5"
                                      />
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Tab 2 Punkte (1 Punkt pro Zeile)
                                      </label>
                                      <textarea
                                        rows={3}
                                        value={valComfortItems.join('\n')}
                                        onChange={(e) =>
                                          updateV({
                                            comfortItems: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                                          })
                                        }
                                        className="w-full p-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Abschlusszeile
                                      </label>
                                      <input
                                        type="text"
                                        value={valClosing}
                                        onChange={(e) => updateV({ closingLine: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Button 1 Text (z. B. Innenraum)
                                        </label>
                                        <input
                                          type="text"
                                          value={valGalleryLabel}
                                          onChange={(e) => updateV({ galleryLabel: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Button 2 Text (z. B. Anfragen)
                                        </label>
                                        <input
                                          type="text"
                                          value={valCtaLabel}
                                          onChange={(e) => updateV({ ctaLabel: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Button 1 Link (Innenraum URL)
                                      </label>
                                      <input
                                        type="url"
                                        value={valGalleryUrl}
                                        onChange={(e) => updateV({ galleryUrl: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Smarlps Buchungs-Widget URL
                                      </label>
                                      <input
                                        type="url"
                                        value={valBookingUrl}
                                        onChange={(e) => updateV({ bookingWidgetUrl: e.target.value, bookingUrl: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                      />
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Kurzname (Quick-Link / Tab)
                                        </label>
                                        <input
                                          type="text"
                                          value={valShortTitle}
                                          onChange={(e) => updateV({ shortTitle: e.target.value, shortTab: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Mindestmietdauer
                                        </label>
                                        <input
                                          type="text"
                                          value={valMinDays}
                                          onChange={(e) => updateV({ minDays: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Hauptbild URL / Upload
                                      </label>
                                      <div className="flex items-center gap-2">
                                        {valPrimaryImage && (
                                          <img
                                            src={resolveMediaUrl(valPrimaryImage)}
                                            alt={valName || 'Hauptbild'}
                                            className="w-12 h-9 object-cover border border-[#A09048]/40 shrink-0"
                                          />
                                        )}
                                        <input
                                          type="text"
                                          value={valPrimaryImage}
                                          onChange={(e) => {
                                            const url = e.target.value;
                                            const rest = Array.isArray(v.images) ? v.images.slice(1) : [];
                                            updateV({ image: url, images: url ? [url, ...rest] : rest });
                                          }}
                                          className="flex-1 h-9 px-2.5 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                        />
                                        <label className="inline-flex items-center gap-1 px-3 h-9 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer shrink-0">
                                          <Upload className="w-3 h-3" />
                                          <span>Foto</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                              const f = e.target.files?.[0];
                                              uploadImageFile(f, (url) => {
                                                setCms((prev) => {
                                                  const updated = [...(prev.vehicles || [])];
                                                  const cur = updated[idx] || {};
                                                  const rest = Array.isArray(cur.images) ? cur.images.slice(1) : [];
                                                  updated[idx] = { ...cur, image: url, images: [url, ...rest] };
                                                  return { ...prev, vehicles: updated };
                                                });
                                              });
                                            }}
                                          />
                                        </label>
                                      </div>
                                    </div>

                                    <div className="pt-2 border-t border-[#A09048]/25 space-y-2">
                                      <span className="block font-spartan font-extrabold text-[10px] uppercase tracking-wider text-[#889028]">
                                        Detailseite &amp; Kalender
                                      </span>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Detailseite Intro-Überschrift
                                        </label>
                                        <input
                                          type="text"
                                          value={v.introHeading || ''}
                                          onChange={(e) => updateV({ introHeading: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Detailseite Intro-Text
                                        </label>
                                        <textarea
                                          rows={2}
                                          value={v.introText || ''}
                                          onChange={(e) => updateV({ introText: e.target.value })}
                                          className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Kalender-Kurzbeschreibung
                                        </label>
                                        <input
                                          type="text"
                                          value={v.calendarSummary || ''}
                                          onChange={(e) => updateV({ calendarSummary: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Ausstattung &amp; Kerndaten (1 Punkt pro Zeile)
                                        </label>
                                        <textarea
                                          rows={3}
                                          value={(v.coreSpecs || []).join('\n')}
                                          onChange={(e) =>
                                            updateV({
                                              coreSpecs: e.target.value
                                                .split('\n')
                                                .map((s) => s.trim())
                                                .filter(Boolean),
                                            })
                                          }
                                          className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Hundeausstattung (1 Punkt pro Zeile)
                                        </label>
                                        <textarea
                                          rows={3}
                                          value={(v.dogEquipment || []).join('\n')}
                                          onChange={(e) =>
                                            updateV({
                                              dogEquipment: e.target.value
                                                .split('\n')
                                                .map((s) => s.trim())
                                                .filter(Boolean),
                                            })
                                          }
                                          className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Wichtiger Hinweis (optional)
                                        </label>
                                        <input
                                          type="text"
                                          value={v.importantNote || ''}
                                          onChange={(e) => updateV({ importantNote: e.target.value })}
                                          className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828]">
                                            Weitere Bilder / Galerie ({(Array.isArray(v.images) ? v.images.slice(1) : []).length})
                                          </label>
                                        </div>
                                        {(() => {
                                          const extraImgs = Array.isArray(v.images) ? v.images.slice(1) : [];
                                          const setExtraImgs = (nextExtra) =>
                                            updateV({
                                              images: valPrimaryImage ? [valPrimaryImage, ...nextExtra] : nextExtra,
                                            });
                                          return (
                                            <div className="space-y-2">
                                              {extraImgs.map((imgUrl, eIdx) => (
                                                <div
                                                  key={eIdx}
                                                  className="flex items-center gap-1.5 bg-white border border-[#A09048]/35 p-1.5"
                                                >
                                                  <span className="text-[10px] font-spartan font-bold text-[#889028] w-5 text-center shrink-0">
                                                    #{eIdx + 1}
                                                  </span>
                                                  {imgUrl && (
                                                    <img
                                                      src={resolveMediaUrl(imgUrl)}
                                                      alt={`Galerie ${eIdx + 1}`}
                                                      className="w-9 h-8 object-cover border border-[#A09048]/30 shrink-0"
                                                    />
                                                  )}
                                                  <input
                                                    type="text"
                                                    placeholder="Bild URL"
                                                    value={imgUrl || ''}
                                                    onChange={(e) => {
                                                      const next = [...extraImgs];
                                                      next[eIdx] = e.target.value;
                                                      setExtraImgs(next);
                                                    }}
                                                    className="flex-1 h-8 px-2 bg-[#F4F2E6]/35 border border-[#A09048]/25 text-[11px] font-mono min-w-0"
                                                  />
                                                  <label
                                                    className="inline-flex items-center gap-1 px-2.5 h-8 bg-[#384808] text-white text-[10px] font-spartan font-bold uppercase cursor-pointer shrink-0"
                                                    title="Bild hochladen"
                                                  >
                                                    <Upload className="w-3 h-3" />
                                                    <span>Foto</span>
                                                    <input
                                                      type="file"
                                                      accept="image/*"
                                                      className="hidden"
                                                      onChange={(e) => {
                                                        const f = e.target.files?.[0];
                                                        e.target.value = '';
                                                        uploadImageFile(f, (url) => {
                                                          setCms((prev) => {
                                                            const updated = [...(prev.vehicles || [])];
                                                            const cur = updated[idx] || {};
                                                            const curPrimary = cur.image ?? cur.images?.[0] ?? '';
                                                            const curExtra = Array.isArray(cur.images)
                                                              ? cur.images.slice(1)
                                                              : [];
                                                            while (curExtra.length <= eIdx) curExtra.push('');
                                                            curExtra[eIdx] = url;
                                                            updated[idx] = {
                                                              ...cur,
                                                              images: curPrimary
                                                                ? [curPrimary, ...curExtra]
                                                                : curExtra,
                                                            };
                                                            return { ...prev, vehicles: updated };
                                                          });
                                                        });
                                                      }}
                                                    />
                                                  </label>
                                                  <button
                                                    type="button"
                                                    onClick={() => setExtraImgs(moveItem(extraImgs, eIdx, -1))}
                                                    disabled={eIdx === 0}
                                                    className="p-1.5 bg-[#F4F2E6] border border-[#A09048]/30 disabled:opacity-40 cursor-pointer shrink-0"
                                                    title="Nach oben"
                                                  >
                                                    <ArrowUp className="w-3 h-3" />
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() => setExtraImgs(moveItem(extraImgs, eIdx, 1))}
                                                    disabled={eIdx === extraImgs.length - 1}
                                                    className="p-1.5 bg-[#F4F2E6] border border-[#A09048]/30 disabled:opacity-40 cursor-pointer shrink-0"
                                                    title="Nach unten"
                                                  >
                                                    <ArrowDown className="w-3 h-3" />
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      setExtraImgs(extraImgs.filter((_, j) => j !== eIdx))
                                                    }
                                                    className="p-1.5 bg-white border border-red-300 text-red-600 cursor-pointer shrink-0"
                                                    title="Bild entfernen"
                                                  >
                                                    <Trash2 className="w-3 h-3" />
                                                  </button>
                                                </div>
                                              ))}
                                              <button
                                                type="button"
                                                onClick={() => setExtraImgs([...extraImgs, ''])}
                                                className="w-full inline-flex items-center justify-center gap-1.5 h-8 px-3 bg-white border border-[#A09048]/45 text-[#384808] font-spartan font-bold text-[11px] uppercase cursor-pointer hover:bg-[#F4F2E6]"
                                              >
                                                <Plus className="w-3.5 h-3.5" />
                                                <span>Weiteres Bild-Feld</span>
                                              </button>
                                            </div>
                                          );
                                        })()}
                                      </div>
                                    </div>
                                  </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Inline Reviews Editor inside Seiteninhalte Drawer */}
                            {editingSectionId === 'testimonials' && (
                              <div className="space-y-4 pt-3 border-t border-[#F4F2E6]">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                    Kundenstimmen ({(cms.reviews || []).length})
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const newId = `review-${Date.now()}`;
                                    setCms({
                                      ...cms,
                                      reviews: [
                                        ...(cms.reviews || []),
                                        {
                                          id: newId,
                                          quote: 'Ein wunderbarer Urlaub mit Hund!',
                                          author: 'Vorname N.',
                                          meta: 'mit Hund • Traumreise',
                                          image: '/images/live/testi-1.webp',
                                        },
                                      ],
                                    });
                                    requestAnimationFrame(() =>
                                      setTimeout(
                                        () =>
                                          document
                                            .getElementById(`review-card-${newId}`)
                                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                                        40,
                                      ),
                                    );
                                  }}
                                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                                >
                                  <Plus className="w-4 h-4" />
                                  <span>Neue Kundenstimme hinzufügen</span>
                                </button>

                                {(cms.reviews || []).map((rev, idx) => (
                                  <div
                                    id={`review-card-${rev.id || idx}`}
                                    key={rev.id || idx}
                                    className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="font-spartan font-bold text-xs text-[#889028]">
                                        #{idx + 1} {rev.author || ''}
                                      </span>
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setCms({
                                              ...cms,
                                              reviews: moveItem(cms.reviews, idx, -1),
                                            })
                                          }
                                          disabled={idx === 0}
                                          className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                        >
                                          <ArrowUp className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setCms({
                                              ...cms,
                                              reviews: moveItem(cms.reviews, idx, 1),
                                            })
                                          }
                                          disabled={idx === (cms.reviews || []).length - 1}
                                          className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                        >
                                          <ArrowDown className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            confirmAction({
                                              title: 'Kundenstimme löschen',
                                              message: `Möchtest du die Bewertung von „${rev.author || 'Kunde'}“ wirklich entfernen?`,
                                              confirmLabel: 'Entfernen',
                                              onConfirm: () => {
                                                setCms({
                                                  ...cms,
                                                  reviews: cms.reviews.filter((_, i) => i !== idx),
                                                });
                                                showToast('Kundenstimme entfernt.', 'info');
                                              },
                                            })
                                          }
                                          className="p-1 bg-white border border-red-300 text-red-600 cursor-pointer"
                                          title="Entfernen"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Bewertungstext
                                      </label>
                                      <textarea
                                        rows={3}
                                        value={rev.quote || ''}
                                        onChange={(e) => {
                                          const next = [...cms.reviews];
                                          next[idx] = { ...rev, quote: e.target.value };
                                          setCms({ ...cms, reviews: next });
                                        }}
                                        className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Autor / Namen
                                        </label>
                                        <input
                                          type="text"
                                          placeholder="z. B. Steffi und Christiane"
                                          value={rev.author || ''}
                                          onChange={(e) => {
                                            const next = [...cms.reviews];
                                            next[idx] = { ...rev, author: e.target.value };
                                            setCms({ ...cms, reviews: next });
                                          }}
                                          className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                          Untertitel (Hund &amp; Reise)
                                        </label>
                                        <input
                                          type="text"
                                          placeholder="z. B. mit Lola • Ostsee & Meer"
                                          value={rev.meta || ''}
                                          onChange={(e) => {
                                            const next = [...cms.reviews];
                                            next[idx] = { ...rev, meta: e.target.value };
                                            setCms({ ...cms, reviews: next });
                                          }}
                                          className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-xs"
                                        />
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                        Bild URL / Foto-Upload
                                      </label>
                                      <div className="flex items-center gap-2">
                                        {rev.image && (
                                          <img
                                            src={resolveMediaUrl(rev.image)}
                                            alt={rev.author || 'Kundenstimme'}
                                            className="w-9 h-9 rounded-full object-cover border border-[#A09048]/50 shrink-0"
                                          />
                                        )}
                                        <input
                                          type="text"
                                          placeholder="/images/live/testi-1.webp"
                                          value={rev.image || ''}
                                          onChange={(e) => {
                                            const next = [...cms.reviews];
                                            next[idx] = { ...rev, image: e.target.value };
                                            setCms({ ...cms, reviews: next });
                                          }}
                                          className="flex-1 h-8 px-2 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                        />
                                        <label className="inline-flex items-center gap-1 px-3 h-8 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer shrink-0">
                                          <Upload className="w-3 h-3" />
                                          <span>Bild</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                              const f = e.target.files?.[0];
                                              uploadImageFile(f, (url) => {
                                                setCms((prev) => {
                                                  const next = [...(prev.reviews || [])];
                                                  next[idx] = { ...next[idx], image: url };
                                                  return { ...prev, reviews: next };
                                                });
                                              });
                                            }}
                                          />
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Inline Preise: Saisonpreise & Tagespreise (Card by Card) */}
                            {editingSectionId === 'preise_rates' && (() => {
                              const pricing = cms.pricing || {};
                              const baseRates = pricing.vehicleRates || pricingPageData.vehicleRates;
                              const seasons = pricing.seasons || pricingPageData.seasons;
                              const updateSeason = (sIdx, patch) => {
                                const next = [...seasons];
                                next[sIdx] = { ...seasons[sIdx], ...patch };
                                setCms({ ...cms, pricing: { ...pricing, seasons: next } });
                              };
                              return (
                                <div className="space-y-5 pt-3 border-t border-[#F4F2E6]">
                                  <span className="block font-spartan font-extrabold text-xs uppercase text-[#384808]">
                                    Saison-Karten ({seasons.length}) — jede Karte einzeln bearbeiten
                                  </span>
                                  {seasons.map((s, i) => {
                                    const sRates =
                                      Array.isArray(s.vehicleRates) && s.vehicleRates.length
                                        ? s.vehicleRates
                                        : baseRates;
                                    const updateSeasonRate = (rIdx, patch) => {
                                      const nextRates = sRates.map((r, idx) =>
                                        idx === rIdx ? { ...r, ...patch } : { ...r },
                                      );
                                      updateSeason(i, { vehicleRates: nextRates });
                                    };
                                    return (
                                      <div
                                        key={s.id || i}
                                        className="border border-[#A09048]/45 bg-[#F4F2E6]/40 p-3.5 space-y-2.5"
                                      >
                                        <div className="font-spartan font-extrabold text-xs uppercase text-[#384808] border-b border-[#A09048]/25 pb-1.5">
                                          Karte {i + 1}: {s.label} • {s.period}
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Saison-Name
                                            </label>
                                            <input
                                              type="text"
                                              value={s.label || ''}
                                              onChange={(e) => updateSeason(i, { label: e.target.value })}
                                              className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Zeitraum
                                            </label>
                                            <input
                                              type="text"
                                              value={s.period || ''}
                                              onChange={(e) => updateSeason(i, { period: e.target.value })}
                                              className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Überschrift
                                          </label>
                                          <input
                                            type="text"
                                            value={s.headline || ''}
                                            onChange={(e) => updateSeason(i, { headline: e.target.value })}
                                            className="w-full h-8 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Beschreibung
                                          </label>
                                          <textarea
                                            rows={2}
                                            value={s.desc || ''}
                                            onChange={(e) => updateSeason(i, { desc: e.target.value })}
                                            className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Hinweis (optional)
                                          </label>
                                          <input
                                            type="text"
                                            value={s.note || ''}
                                            onChange={(e) => updateSeason(i, { note: e.target.value })}
                                            className="w-full h-8 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                            Saison-Bild URL / Upload
                                          </label>
                                          <div className="flex items-center gap-2">
                                            {s.image && (
                                              <img
                                                src={resolveMediaUrl(s.image)}
                                                alt={s.label || 'Saison'}
                                                className="w-10 h-10 object-cover border border-[#A09048]/40 shrink-0"
                                              />
                                            )}
                                            <input
                                              type="text"
                                              value={s.image || ''}
                                              onChange={(e) => updateSeason(i, { image: e.target.value })}
                                              className="flex-1 h-8 px-2 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                            />
                                            <label className="inline-flex items-center gap-1 px-3 h-8 bg-[#384808] text-white text-[11px] font-spartan font-bold uppercase cursor-pointer shrink-0">
                                              <Upload className="w-3 h-3" />
                                              <span>Bild</span>
                                              <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                  const f = e.target.files?.[0];
                                                  uploadImageFile(f, (url) => {
                                                    setCms((prev) => {
                                                      const curPricing = prev.pricing || {};
                                                      const curSeasons = [
                                                        ...(curPricing.seasons || pricingPageData.seasons),
                                                      ];
                                                      curSeasons[i] = { ...curSeasons[i], image: url };
                                                      return {
                                                        ...prev,
                                                        pricing: { ...curPricing, seasons: curSeasons },
                                                      };
                                                    });
                                                  });
                                                }}
                                              />
                                            </label>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 pt-1">
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Preistabellen-Titel
                                            </label>
                                            <input
                                              type="text"
                                              value={s.ratesHeading || 'Fahrzeugpreise pro Tag'}
                                              onChange={(e) => updateSeason(i, { ratesHeading: e.target.value })}
                                              className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Hunde-Badge
                                            </label>
                                            <input
                                              type="text"
                                              value={s.dogBadge || '0 € Hunde-Aufpreis'}
                                              onChange={(e) => updateSeason(i, { dogBadge: e.target.value })}
                                              className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-xs"
                                            />
                                          </div>
                                        </div>

                                        <div className="pt-2 border-t border-[#A09048]/25 space-y-2">
                                          <span className="block text-[10px] font-spartan font-extrabold uppercase text-[#889028]">
                                            Fahrzeugpreise in „{s.label}“
                                          </span>
                                          {sRates.map((r, rIdx) => (
                                            <div key={rIdx} className="grid grid-cols-12 gap-1.5 items-center">
                                              <input
                                                type="text"
                                                value={r.name || ''}
                                                placeholder="Fahrzeug"
                                                onChange={(e) => updateSeasonRate(rIdx, { name: e.target.value })}
                                                className="col-span-5 h-8 px-2 bg-white border border-[#A09048]/35 text-[11px] font-bold"
                                              />
                                              <input
                                                type="text"
                                                value={r.note || ''}
                                                placeholder="Hinweis"
                                                onChange={(e) => updateSeasonRate(rIdx, { note: e.target.value })}
                                                className="col-span-4 h-8 px-2 bg-white border border-[#A09048]/35 text-[11px]"
                                              />
                                              <input
                                                type="text"
                                                value={r.price || ''}
                                                placeholder="Preis"
                                                onChange={(e) => updateSeasonRate(rIdx, { price: e.target.value })}
                                                className="col-span-3 h-8 px-2 bg-white border border-[#A09048]/35 text-[11px] font-bold"
                                              />
                                            </div>
                                          ))}
                                        </div>

                                        <div className="grid grid-cols-3 gap-2 pt-1">
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Button 1 Text
                                            </label>
                                            <input
                                              type="text"
                                              value={s.cta1Label || 'Verfügbarkeit prüfen'}
                                              onChange={(e) => updateSeason(i, { cta1Label: e.target.value })}
                                              className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-[11px]"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Button 1 Link
                                            </label>
                                            <input
                                              type="text"
                                              value={s.cta1Href || '/verfuegbarkeitskalender'}
                                              onChange={(e) => updateSeason(i, { cta1Href: e.target.value })}
                                              className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-[11px] font-mono"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828] mb-0.5">
                                              Button 2 Text
                                            </label>
                                            <input
                                              type="text"
                                              value={s.cta2Label || 'Jetzt buchen / anfragen'}
                                              onChange={(e) => updateSeason(i, { cta2Label: e.target.value })}
                                              className="w-full h-8 px-2 bg-white border border-[#A09048]/35 text-[11px]"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              );
                            })()}

                            {/* Inline Preise: Pauschalen & Kaution */}
                            {editingSectionId === 'preise_fees' && (() => {
                              const pricing = cms.pricing || {};
                              const fees = pricing.fees || pricingPageData.fees;
                              const updateFee = (i, patch) => {
                                const next = [...fees];
                                next[i] = { ...fees[i], ...patch };
                                setCms({ ...cms, pricing: { ...pricing, fees: next } });
                              };
                              return (
                                <div className="space-y-3">
                                  {fees.map((fee, i) => (
                                    <div key={fee.id || i} className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2">
                                      <div className="grid grid-cols-2 gap-2">
                                        <input
                                          type="text"
                                          value={fee.title || ''}
                                          placeholder="Titel"
                                          onChange={(e) => updateFee(i, { title: e.target.value })}
                                          className="h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                        />
                                        <input
                                          type="text"
                                          value={fee.price || ''}
                                          placeholder="Betrag"
                                          onChange={(e) => updateFee(i, { price: e.target.value })}
                                          className="h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                        />
                                      </div>
                                      <input
                                        type="text"
                                        value={fee.subPrice || ''}
                                        placeholder="Untertitel"
                                        onChange={(e) => updateFee(i, { subPrice: e.target.value })}
                                        className="w-full h-8 px-2.5 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                      <textarea
                                        rows={2}
                                        value={fee.desc || ''}
                                        onChange={(e) => updateFee(i, { desc: e.target.value })}
                                        className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}

                            {/* Inline Preise: Urlaubsschutzbrief */}
                            {editingSectionId === 'preise_protection' && (() => {
                              const pricing = cms.pricing || {};
                              const prot = pricing.protection || pricingPageData.protection;
                              const updateProt = (patch) =>
                                setCms({
                                  ...cms,
                                  pricing: { ...pricing, protection: { ...prot, ...patch } },
                                });
                              return (
                                <div className="space-y-3">
                                  <input
                                    type="text"
                                    value={prot.badge || ''}
                                    placeholder="Badge"
                                    onChange={(e) => updateProt({ badge: e.target.value })}
                                    className="w-full h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs font-bold"
                                  />
                                  <input
                                    type="text"
                                    value={prot.title || ''}
                                    placeholder="Titel"
                                    onChange={(e) => updateProt({ title: e.target.value })}
                                    className="w-full h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs font-bold"
                                  />
                                  <textarea
                                    rows={3}
                                    value={prot.intro || ''}
                                    onChange={(e) => updateProt({ intro: e.target.value })}
                                    className="w-full p-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs"
                                  />
                                  <div className="grid grid-cols-2 gap-2">
                                    <input
                                      type="text"
                                      value={prot.priceNote || ''}
                                      placeholder="Preis-Hinweis"
                                      onChange={(e) => updateProt({ priceNote: e.target.value })}
                                      className="h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs"
                                    />
                                    <input
                                      type="url"
                                      value={prot.ergoUrl || ''}
                                      placeholder="ERGO Link"
                                      onChange={(e) => updateProt({ ergoUrl: e.target.value })}
                                      className="h-9 px-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-[11px] font-mono"
                                    />
                                  </div>
                                  <label className="block text-[10px] font-spartan font-bold uppercase text-[#585828]">
                                    Leistungen (1 Punkt pro Zeile)
                                  </label>
                                  <textarea
                                    rows={5}
                                    value={(prot.benefits || []).join('\n')}
                                    onChange={(e) =>
                                      updateProt({
                                        benefits: e.target.value
                                          .split('\n')
                                          .map((s) => s.trim())
                                          .filter(Boolean),
                                      })
                                    }
                                    className="w-full p-2.5 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-xs"
                                  />
                                </div>
                              );
                            })()}

                            {/* Inline Preise: Mietbedingungen / FAQ */}
                            {editingSectionId === 'preise_conditions' && (() => {
                              const pricing = cms.pricing || {};
                              const conds = pricing.conditions || pricingPageData.conditions;
                              const saveConds = (next) =>
                                setCms({ ...cms, pricing: { ...pricing, conditions: next } });
                              const updateCond = (i, patch) => {
                                const next = [...conds];
                                next[i] = { ...conds[i], ...patch };
                                saveConds(next);
                              };
                              return (
                                <div className="space-y-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newId = `faq-${Date.now()}`;
                                      saveConds([
                                        ...conds,
                                        {
                                          id: newId,
                                          title: 'Neue Frage / Mietbedingung',
                                          paragraphs: ['Antwort oder Bedingungstext eingeben.'],
                                        },
                                      ]);
                                      requestAnimationFrame(() =>
                                        setTimeout(
                                          () =>
                                            document
                                              .getElementById(`condition-card-${newId}`)
                                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                                          40,
                                        ),
                                      );
                                    }}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#384808] text-white font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                                  >
                                    <Plus className="w-4 h-4" />
                                    <span>Neuen FAQ- / Bedingungspunkt hinzufügen</span>
                                  </button>

                                  {conds.map((c, i) => (
                                    <div
                                      id={`condition-card-${c.id || i}`}
                                      key={c.id || i}
                                      className="border border-[#A09048]/35 bg-[#F4F2E6]/35 p-3 space-y-2"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="font-spartan font-bold text-xs text-[#889028]">
                                          #{i + 1}
                                        </span>
                                        <div className="flex items-center gap-1">
                                          <button
                                            type="button"
                                            onClick={() => saveConds(moveItem(conds, i, -1))}
                                            disabled={i === 0}
                                            className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                          >
                                            <ArrowUp className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => saveConds(moveItem(conds, i, 1))}
                                            disabled={i === conds.length - 1}
                                            className="p-1 bg-white border border-[#A09048]/35 disabled:opacity-40 cursor-pointer"
                                          >
                                            <ArrowDown className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              confirmAction({
                                                title: 'Mietbedingung / FAQ löschen',
                                                message: `Möchtest du „${c.title || 'Eintrag'}“ wirklich entfernen?`,
                                                confirmLabel: 'Entfernen',
                                                onConfirm: () => {
                                                  saveConds(conds.filter((_, idx) => idx !== i));
                                                  showToast('Mietbedingung entfernt.', 'info');
                                                },
                                              })
                                            }
                                            className="p-1 bg-white border border-red-300 text-red-600 cursor-pointer"
                                            title="Entfernen"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      </div>
                                      <input
                                        type="text"
                                        value={c.title || ''}
                                        placeholder="Titel / Frage"
                                        onChange={(e) => updateCond(i, { title: e.target.value })}
                                        className="w-full h-9 px-2.5 bg-white border border-[#A09048]/35 text-xs font-bold"
                                      />
                                      <textarea
                                        rows={4}
                                        value={(c.paragraphs || []).join('\n')}
                                        placeholder="Absätze (1 Absatz pro Zeile)"
                                        onChange={(e) =>
                                          updateCond(i, {
                                            paragraphs: e.target.value
                                              .split('\n')
                                              .map((s) => s.trim())
                                              .filter(Boolean),
                                          })
                                        }
                                        className="w-full p-2 bg-white border border-[#A09048]/35 text-xs"
                                      />
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}
                          </div>
                        </div>

                        <div className="p-5 border-t border-[#F4F2E6] bg-[#F4F2E6]/40 flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingSectionId(null)}
                            className="px-4 py-2.5 bg-white border border-[#A09048]/40 text-[#384808] font-spartan font-bold text-xs uppercase cursor-pointer"
                          >
                            Fertig
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await saveCms();
                              setEditingSectionId(null);
                            }}
                            disabled={saving}
                            className="px-5 py-2.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase cursor-pointer"
                          >
                            {saving ? 'Speichere…' : 'Speichern'}
                          </button>
                        </div>
                      </div>
                    </div>
                    );
                  })()}
                </div>
              )}

              {/* 5. BLOG (Campuna-inspired Studio Editor) */}
              {activeTab === 'blog' && (
                <BlogEditor
                  posts={cms.blogPosts || []}
                  onChangePosts={(nextPosts) => setCms({ ...cms, blogPosts: nextPosts })}
                  onSaveCms={(nextPosts) =>
                    saveCms(nextPosts ? { ...cms, blogPosts: nextPosts } : cms)
                  }
                  onRequestDelete={(_idx, title, doDelete) =>
                    confirmAction({
                      title: 'Ratgeber-Beitrag löschen',
                      message: `Möchtest du den Beitrag „${title}“ wirklich entfernen? (Erst nach „${isBlogOnly ? 'Ratgeber speichern' : 'Alles speichern'}“ endgültig aus der DB gelöscht.)`,
                      confirmLabel: 'Beitrag löschen',
                      variant: 'danger',
                      onConfirm: () => {
                        doDelete();
                        showToast(`Beitrag „${title}“ entfernt.`, 'info');
                      },
                    })
                  }
                  uploadImageFile={uploadImageFile}
                  saving={saving}
                />
              )}

              {/* 6. ZUGÄNGE (nur Admin) */}
              {activeTab === 'users' && isAdmin && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-[#A09048]/35 p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <UserPlus className="w-4 h-4 text-[#889028]" />
                      <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                        Neuen Zugang anlegen
                      </h2>
                    </div>
                    <p className="text-xs text-[#585828] m-0">
                      Ein <strong>Ratgeber-Redakteur</strong> sieht ausschließlich den Ratgeber-Bereich und
                      kann weder Seiteninhalte, Fahrzeuge und Preise ändern noch Versionen
                      wiederherstellen. Eine bereits vorhandene E-Mail-Adresse bekommt das neue
                      Passwort und die gewählte Rolle.
                    </p>
                    <form onSubmit={handleCreateUser} className="space-y-3">
                      <div>
                        <label className="block text-xs font-spartan font-bold uppercase text-[#384808] mb-1">
                          E-Mail
                        </label>
                        <input
                          type="email"
                          required
                          value={newUser.email}
                          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-spartan font-bold uppercase text-[#384808] mb-1">
                          Passwort (mind. 12 Zeichen)
                        </label>
                        <input
                          type="text"
                          required
                          minLength={12}
                          value={newUser.password}
                          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-spartan font-bold uppercase text-[#384808] mb-1">
                          Rolle
                        </label>
                        <select
                          value={newUser.role}
                          onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm"
                        >
                          <option value="editor">Ratgeber-Redakteur (nur Ratgeber)</option>
                          <option value="admin">Administrator (alles)</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Zugang speichern
                      </button>
                    </form>
                  </div>

                  <div className="bg-white border border-[#A09048]/35 p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#889028]" />
                      <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                        Vorhandene Zugänge ({users.length})
                      </h2>
                    </div>
                    {!users.length ? (
                      <p className="text-sm text-[#585828] m-0">Keine Zugänge geladen.</p>
                    ) : (
                      <div className="divide-y divide-[#F4F2E6]">
                        {users.map((u) => (
                          <div
                            key={u.id}
                            className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm"
                          >
                            <div className="min-w-0">
                              <strong className="font-spartan text-[#384808] break-all">
                                {u.email}
                              </strong>
                              <div className="text-xs text-[#585828]">
                                <span
                                  className={`inline-block px-1.5 py-0.5 mr-1.5 font-spartan font-bold uppercase text-[10px] ${
                                    u.role === 'admin'
                                      ? 'bg-[#384808] text-white'
                                      : 'bg-[#A09048]/30 text-[#384808]'
                                  }`}
                                >
                                  {u.role === 'admin' ? 'Administrator' : 'Ratgeber-Redakteur'}
                                </span>
                                seit {formatDateDe(u.created_at)}
                              </div>
                            </div>
                            {currentUser?.id === u.id ? (
                              <span className="text-[11px] text-[#889028] font-spartan font-bold uppercase shrink-0">
                                Angemeldet
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] hover:bg-red-700 text-[#384808] hover:text-white border border-[#A09048]/40 font-spartan font-bold text-xs uppercase cursor-pointer transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Löschen</span>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 7. VERLAUF & KONTO */}
              {activeTab === 'history' && (
                <div
                  className={`grid grid-cols-1 gap-6 ${isAdmin ? 'lg:grid-cols-2' : 'max-w-xl'}`}
                >
                  {isAdmin && (
                  <div className="bg-white border border-[#A09048]/35 p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-[#889028]" />
                      <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                        Gespeicherte Versionen (Wiederherstellen)
                      </h2>
                    </div>
                    {!overview?.versions?.length ? (
                      <p className="text-sm text-[#585828] m-0">
                        Noch keine älteren Versionen vorhanden. Bei jedem Speichern wird automatisch ein Sicherungspunkt angelegt.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#F4F2E6]">
                        {overview.versions.map((ver) => (
                          <div
                            key={ver.id}
                            className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm"
                          >
                            <div>
                              <strong className="font-spartan text-[#384808]">
                                Version #{ver.id}
                              </strong>
                              <div className="text-xs text-[#585828]">
                                {formatDateDe(ver.created_at)} • {ver.created_by}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => restoreVersion(ver.id)}
                              disabled={saving}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] hover:bg-[#384808] text-[#384808] hover:text-white border border-[#A09048]/40 font-spartan font-bold text-xs uppercase cursor-pointer transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Wiederherstellen</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  )}

                  <div className="bg-white border border-[#A09048]/35 p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-[#889028]" />
                      <h2 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                        Eigenes Passwort ändern
                      </h2>
                    </div>
                    <form onSubmit={handlePasswordChange} className="space-y-3">
                      <div>
                        <label className="block text-xs font-spartan font-bold uppercase text-[#384808] mb-1">
                          Aktuelles Passwort
                        </label>
                        <input
                          type="password"
                          required
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-spartan font-bold uppercase text-[#384808] mb-1">
                          Neues Passwort (mind. 12 Zeichen)
                        </label>
                        <input
                          type="password"
                          required
                          minLength={12}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full h-10 px-3 bg-[#F4F2E6]/45 border border-[#A09048]/40 text-sm"
                        />
                      </div>
                      {pwMsg && (
                        <p className="text-xs font-semibold text-[#384808] bg-[#F4F2E6] px-3 py-2 m-0">
                          {pwMsg}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Passwort aktualisieren
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === 'inquiries' && isAdmin && (
                <div className="space-y-4">
                  <div className="bg-white border border-[#A09048]/35 p-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] m-0">
                        Eingegangene Mietanfragen ({inquiries.length})
                      </h2>
                      <p className="text-xs text-[#585828] m-0 mt-1">
                        Alle unverbindlichen Mietanfragen über das Website-Formular (E-Mail-Weiterleitung an{' '}
                        {content.company?.email || 'mietmich@dog-camper.de'}).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={loadAdminData}
                      className="px-4 py-2 bg-[#F4F2E6] hover:bg-[#A09048]/30 border border-[#A09048]/40 text-[#384808] font-spartan font-bold text-xs uppercase cursor-pointer"
                    >
                      Aktualisieren
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="bg-white border border-[#A09048]/35 p-8 text-center text-sm text-[#585828]">
                      Noch keine Mietanfragen gespeichert.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="bg-white border border-[#A09048]/35 p-5 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F4F2E6] pb-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-spartan font-extrabold text-base text-[#384808]">
                                  #{inq.id} • {inq.name}
                                </span>
                                <span
                                  className={`px-2 py-0.5 text-[11px] font-spartan font-bold uppercase ${
                                    inq.email_sent
                                      ? 'bg-[#384808]/10 text-[#384808]'
                                      : 'bg-amber-100 text-amber-900'
                                  }`}
                                >
                                  {inq.email_sent ? 'E-Mail zugestellt' : `E-Mail offen${inq.email_error ? `: ${inq.email_error}` : ''}`}
                                </span>
                              </div>
                              <div className="text-xs text-[#585828] mt-1">
                                {new Date(inq.created_at).toLocaleString('de-DE')} •{' '}
                                <a href={`mailto:${inq.email}`} className="text-[#384808] underline">
                                  {inq.email}
                                </a>
                                {inq.phone ? ` • Tel: ${inq.phone}` : ''}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={inq.status || 'new'}
                                onChange={async (e) => {
                                  const nextStatus = e.target.value;
                                  const res = await fetch(`${getApiBase()}/api/admin/inquiries/${inq.id}`, {
                                    method: 'PATCH',
                                    credentials: 'include',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ status: nextStatus }),
                                  });
                                  if (res.ok) {
                                    setInquiries((prev) =>
                                      prev.map((x) => (x.id === inq.id ? { ...x, status: nextStatus } : x)),
                                    );
                                    showToast('Status aktualisiert');
                                  } else {
                                    showToast('Fehler beim Aktualisieren', 'error');
                                  }
                                }}
                                className="h-9 px-2.5 bg-[#F4F2E6] border border-[#A09048]/40 text-xs font-spartan font-bold text-[#384808]"
                              >
                                <option value="new">Neu</option>
                                <option value="in_progress">In Bearbeitung</option>
                                <option value="done">Erledigt</option>
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  confirmAction({
                                    title: 'Anfrage löschen?',
                                    message: `Möchtest du die Anfrage #${inq.id} von ${inq.name} wirklich löschen?`,
                                    confirmLabel: 'Löschen',
                                    onConfirm: async () => {
                                      const res = await fetch(`${getApiBase()}/api/admin/inquiries/${inq.id}`, {
                                        method: 'DELETE',
                                        credentials: 'include',
                                      });
                                      if (res.ok) {
                                        setInquiries((prev) => prev.filter((x) => x.id !== inq.id));
                                        showToast('Anfrage gelöscht');
                                      }
                                    },
                                  })
                                }
                                className="p-2 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 cursor-pointer"
                                title="Anfrage löschen"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#384808]">
                            <div>
                              <strong>Fahrzeug:</strong> {inq.vehicle || '-'}
                            </div>
                            <div>
                              <strong>Zeitraum:</strong> {inq.date_from || 'flexibel'} bis {inq.date_to || 'flexibel'}
                            </div>
                            <div>
                              <strong>Hunde:</strong> {inq.dogs || '-'}
                            </div>
                          </div>
                          {inq.notes && (
                            <p className="text-xs text-[#585828] bg-[#F4F2E6]/60 p-3 m-0 whitespace-pre-wrap">
                              {inq.notes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </main>

        {/* Confirmation Popup Modal (Delete / Logout) */}
        {confirmModal && (
          <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
            <div className="bg-white border border-[#A09048]/50 max-w-md w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                  {confirmModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setConfirmModal(null)}
                  className="p-1 bg-transparent border-0 text-[#585828] cursor-pointer"
                  aria-label="Schließen"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="font-body text-sm text-[#585828] m-0 leading-relaxed">
                {confirmModal.message}
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmModal(null)}
                  className="px-4 py-2 bg-[#F4F2E6] border border-[#A09048]/40 text-[#384808] font-spartan font-bold text-xs uppercase cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const fn = confirmModal.onConfirm;
                    setConfirmModal(null);
                    fn?.();
                  }}
                  className={`px-4 py-2 font-spartan font-extrabold text-xs uppercase border-0 cursor-pointer ${
                    confirmModal.variant === 'warning'
                      ? 'bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002]'
                      : 'bg-red-700 hover:bg-red-800 text-white'
                  }`}
                >
                  {confirmModal.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Toast Notifications (Bottom-Right) */}
        {toasts.length > 0 && (
          <div className="fixed bottom-5 right-5 z-[80] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
            {toasts.map((t) => (
              <div
                key={t.id}
                className={`pointer-events-auto flex items-start justify-between gap-3 px-4 py-3 shadow-2xl border text-xs font-spartan font-bold uppercase tracking-wider ${
                  t.type === 'error'
                    ? 'bg-red-700 border-red-900 text-white'
                    : t.type === 'info'
                    ? 'bg-[#172002] border-[#A09048] text-[#F4F2E6]'
                    : 'bg-[#384808] border-[#A09048] text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0 text-[#A09048]" />
                  <span>{t.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                  className="p-0.5 bg-transparent border-0 text-white/80 hover:text-white cursor-pointer shrink-0"
                  aria-label="Toast schließen"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
