import pg from 'pg';
import { env } from './env.js';

/**
 * One pool for the process. Postgres returns NUMERIC as a string by default to
 * avoid silent precision loss; nothing here stores money as NUMERIC, so that
 * default is left alone.
 */
export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : undefined,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on('error', (err) => {
  // An idle client dropped by the server must not take the process with it.
  console.error('[db] Fehler bei inaktiver Verbindung:', err.message);
});

export const query = (text, params) => pool.query(text, params);

/** Runs fn inside a transaction, rolling back on any throw. */
export async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}
