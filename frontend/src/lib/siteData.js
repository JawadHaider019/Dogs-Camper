import { fetchCmsServer } from '@/lib/api';
import { mergeSiteData } from '@/lib/mergeSiteData';

export async function getSiteData() {
  let cms = null;
  try {
    cms = await fetchCmsServer();
  } catch {
    cms = null;
  }
  return mergeSiteData(cms);
}
