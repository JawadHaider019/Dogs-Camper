import { pool } from '../src/db.js';
import { upsertAdmin } from '../src/auth.js';
import { runMigrations } from '../src/migrate.js';

const email = process.argv[2];
const password = process.argv[3];

if (!email || !password) {
  console.error('Verwendung: node scripts/create-admin.mjs <email> <passwort>');
  process.exit(1);
}

try {
  await runMigrations();
  const res = await upsertAdmin(email, password);
  console.log(res.created ? `Admin angelegt: ${res.email}` : `Passwort aktualisiert: ${res.email}`);
} finally {
  await pool.end();
}
