import { pool } from '../src/db.js';
import { ROLES, upsertAdmin } from '../src/auth.js';
import { runMigrations } from '../src/migrate.js';

/**
 * Creates or updates one CMS login.
 *
 *   node scripts/create-user.mjs <email> <passwort> [admin|editor]
 *
 * An 'editor' may only edit the blog; 'admin' may change everything. Leaving
 * the role out keeps an existing user's role and defaults new ones to admin.
 */
const [email, password, role] = process.argv.slice(2);

if (!email || !password) {
  console.error(`Verwendung: node scripts/create-user.mjs <email> <passwort> [${ROLES.join('|')}]`);
  process.exit(1);
}

if (role && !ROLES.includes(role)) {
  console.error(`Unbekannte Rolle "${role}". Erlaubt: ${ROLES.join(', ')}`);
  process.exit(1);
}

try {
  await runMigrations();
  const res = await upsertAdmin(email, password, role);
  console.log(
    res.created
      ? `Zugang angelegt: ${res.email} (Rolle: ${res.role})`
      : `Zugang aktualisiert: ${res.email} (Rolle: ${res.role})`,
  );
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
