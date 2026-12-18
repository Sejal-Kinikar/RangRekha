require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../db');

(async () => {
  const name = process.env.ADMIN_NAME || 'Rang Rekha Admin';
  const email = (process.env.ADMIN_EMAIL || 'admin@rangrekha.local').toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) {
    console.error('Set ADMIN_PASSWORD in .env to a password at least 12 characters long.');
    process.exit(1);
  }
  const hash = await bcrypt.hash(password, 12);
  await pool.execute(
    'INSERT INTO admins (name,email,password_hash) VALUES (?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name), password_hash=VALUES(password_hash)',
    [name, email, hash]
  );
  console.log(`Admin account ready for ${email}.`);
  await pool.end();
})().catch(err => { console.error(err); process.exit(1); });
