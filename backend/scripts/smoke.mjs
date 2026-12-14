const base = process.env.API_URL || 'http://localhost:4000';

async function main() {
  const health = await fetch(`${base}/api/health`).then((r) => r.json());
  if (!health.ok) throw new Error('Healthcheck failed: ' + JSON.stringify(health));
  console.log('Health OK:', health);

  const cms = await fetch(`${base}/api/cms`).then((r) => r.json());
  if (!Array.isArray(cms.vehicles) || cms.vehicles.length === 0) {
    throw new Error('CMS vehicles missing');
  }
  console.log(`CMS OK: ${cms.vehicles.length} Fahrzeuge, ${cms.blogPosts?.length ?? 0} Blogbeiträge`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
