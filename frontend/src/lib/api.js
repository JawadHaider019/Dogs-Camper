export function getApiBase() {
  if (typeof window !== 'undefined') {
    return (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(/\/$/, '');
  }
  return (
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:4000'
  ).replace(/\/$/, '');
}

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('/api/uploads/')) {
    return `${getApiBase()}${url}`;
  }
  return url;
}

export async function fetchCmsServer() {
  const base = getApiBase();
  const headers = {};
  if (process.env.SERVICE_TOKEN) {
    headers['x-service-token'] = process.env.SERVICE_TOKEN;
  }
  try {
    const res = await fetch(`${base}/api/cms`, {
      cache: 'no-store',
      headers,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
