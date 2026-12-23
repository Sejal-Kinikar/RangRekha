
require('dotenv').config();

const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// MIDDLEWARE
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  name: 'rangrekha.sid',
  secret: process.env.SESSION_SECRET || 'dev-only-change-this-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: 2 * 60 * 60 * 1000
  }
}));

app.use(express.static(path.join(__dirname, 'public')));

// ADMIN SECURITY
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false
});

const requireAdmin = (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      error: 'Please log in as admin.'
    });
  }

  next();
};

// PACKAGES API
app.get('/api/packages', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, description, price, duration, includes, featured FROM packages ORDER BY featured DESC, price ASC'
    );

    res.json(rows);

  } catch (e) {
    console.error('PACKAGES ERROR:', e);

    res.status(500).json({
      error: 'Unable to load packages.'
    });
  }
});

// GALLERY API - CORRECTED TO INCLUDE PRICE
app.get('/api/gallery', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, category, image_url, description, price FROM gallery ORDER BY created_at DESC'
    );

    res.json(rows);

  } catch (e) {
    console.error('GALLERY ERROR:', e);

    res.status(500).json({
      error: 'Unable to load gallery.'
    });
  }
});

// BOOKING API
app.post('/api/bookings', async (req, res) => {

  const {
    customer_name,
    phone,
    email,
    event_type,
    event_date,
    event_time,
    venue,
    package_id,
    guests,
    message
  } = req.body;

  if (!customer_name || !phone || !event_type || !event_date || !venue) {
    return res.status(400).json({
      error: 'Please fill in all required fields.'
    });
  }

  if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    return res.status(400).json({
      error: 'Enter a valid phone number.'
    });
  }

  const date = new Date(`${event_date}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return res.status(400).json({
      error: 'Enter a valid event date.'
    });
  }

  try {

    const [result] = await pool.execute(
      `INSERT INTO bookings
      (customer_name, phone, email, event_type, event_date, event_time, venue, package_id, guests, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        customer_name.trim(),
        phone.trim(),
        email || null,
        event_type,
        event_date,
        event_time || null,
        venue.trim(),
        package_id || null,
        Math.max(1, Number(guests) || 1),
        message || null
      ]
    );

    res.status(201).json({
      message: 'Booking request submitted! The artist will contact you to confirm.',
      bookingId: result.insertId
    });

  } catch (e) {

    console.error('BOOKING ERROR:', e);

    res.status(500).json({
      error: 'Could not save booking. Please try again.'
    });
  }
});

// ADMIN LOGIN
app.post('/api/admin/login', loginLimiter, async (req, res) => {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password are required.'
    });
  }

  try {

    const [rows] = await pool.execute(
      'SELECT id, name, email, password_hash FROM admins WHERE email = ?',
      [email.trim().toLowerCase()]
    );

    if (!rows.length) {
      return res.status(401).json({
        error: 'Invalid email or password.'
      });
    }

    const bcrypt = require('bcryptjs');

    const valid = await bcrypt.compare(
      password,
      rows[0].password_hash
    );

    if (!valid) {
      return res.status(401).json({
        error: 'Invalid email or password.'
      });
    }

    req.session.admin = {
      id: rows[0].id,
      name: rows[0].name,
      email: rows[0].email
    };

    res.json({
      message: 'Logged in.',
      admin: req.session.admin
    });

  } catch (e) {

    console.error('LOGIN ERROR:', e);

    res.status(500).json({
      error: 'Login failed.'
    });
  }
});

// ADMIN LOGOUT
app.post('/api/admin/logout', requireAdmin, (req, res) => {
  req.session.destroy(() => {
    res.json({
      message: 'Logged out.'
    });
  });
});

// CHECK ADMIN SESSION
app.get('/api/admin/me', (req, res) => {
  res.json({
    admin: req.session.admin || null
  });
});

// ADMIN VIEW BOOKINGS
app.get('/api/admin/bookings', requireAdmin, async (req, res) => {
  try {

    const [rows] = await pool.query(
      `SELECT b.*, p.name AS package_name
       FROM bookings b
       LEFT JOIN packages p ON b.package_id = p.id
       ORDER BY b.created_at DESC`
    );

    res.json(rows);

  } catch (e) {

    console.error('ADMIN BOOKINGS ERROR:', e);

    res.status(500).json({
      error: 'Unable to load bookings.'
    });
  }
});

// ADMIN UPDATE BOOKING STATUS
app.patch('/api/admin/bookings/:id/status', requireAdmin, async (req, res) => {

  const { status } = req.body;

  if (!['Confirmed', 'Rejected', 'Pending'].includes(status)) {
    return res.status(400).json({
      error: 'Invalid status.'
    });
  }

  try {

    const [result] = await pool.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        error: 'Booking not found.'
      });
    }

    res.json({
      message: `Booking ${status.toLowerCase()}.`
    });

  } catch (e) {

    console.error('UPDATE STATUS ERROR:', e);

    res.status(500).json({
      error: 'Could not update booking.'
    });
  }
});

// ADMIN ADD PACKAGE
app.post('/api/admin/packages', requireAdmin, async (req, res) => {

  const {
    name,
    description,
    price,
    duration,
    includes,
    featured
  } = req.body;

  if (!name || !description || price === undefined || !duration || !includes) {
    return res.status(400).json({
      error: 'All package fields are required.'
    });
  }

  try {

    const [r] = await pool.execute(
      `INSERT INTO packages
       (name, description, price, duration, includes, featured)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        description,
        Number(price),
        duration,
        includes,
        Boolean(featured)
      ]
    );

    res.status(201).json({
      id: r.insertId,
      message: 'Package added.'
    });

  } catch (e) {

    console.error('ADD PACKAGE ERROR:', e);

    res.status(500).json({
      error: 'Could not add package.'
    });
  }
});

// ADMIN UPDATE PACKAGE
app.put('/api/admin/packages/:id', requireAdmin, async (req, res) => {

  const {
    name,
    description,
    price,
    duration,
    includes,
    featured
  } = req.body;

  try {

    const [r] = await pool.execute(
      `UPDATE packages
       SET name = ?, description = ?, price = ?, duration = ?, includes = ?, featured = ?
       WHERE id = ?`,
      [
        name,
        description,
        Number(price),
        duration,
        includes,
        Boolean(featured),
        req.params.id
      ]
    );

    if (!r.affectedRows) {
      return res.status(404).json({
        error: 'Package not found.'
      });
    }

    res.json({
      message: 'Package updated.'
    });

  } catch (e) {

    console.error('UPDATE PACKAGE ERROR:', e);

    res.status(500).json({
      error: 'Could not update package.'
    });
  }
});

// ADMIN DELETE PACKAGE
app.delete('/api/admin/packages/:id', requireAdmin, async (req, res) => {

  try {

    const [r] = await pool.execute(
      'DELETE FROM packages WHERE id = ?',
      [req.params.id]
    );

    if (!r.affectedRows) {
      return res.status(404).json({
        error: 'Package not found.'
      });
    }

    res.json({
      message: 'Package deleted.'
    });

  } catch (e) {

    console.error('DELETE PACKAGE ERROR:', e);

    res.status(500).json({
      error: 'Could not delete package.'
    });
  }
});

// ADMIN ADD GALLERY DESIGN - NOW SUPPORTS PRICE
app.post('/api/admin/gallery', requireAdmin, async (req, res) => {

  const {
    title,
    category,
    image_url,
    description,
    price
  } = req.body;

  if (!title || !category || !image_url) {
    return res.status(400).json({
      error: 'Title, category and image URL are required.'
    });
  }

  const designPrice = Number(price);

  if (price !== undefined && price !== '' &&
      (!Number.isFinite(designPrice) || designPrice < 0)) {
    return res.status(400).json({
      error: 'Enter a valid design price.'
    });
  }

  try {

    const [r] = await pool.execute(
      `INSERT INTO gallery
       (title, category, image_url, description, price)
       VALUES (?, ?, ?, ?, ?)`,
      [
        title,
        category,
        image_url,
        description || '',
        price === undefined || price === '' ? 0 : designPrice
      ]
    );

    res.status(201).json({
      id: r.insertId,
      message: 'Gallery item added.'
    });

  } catch (e) {

    console.error('ADD GALLERY ERROR:', e);

    res.status(500).json({
      error: 'Could not add gallery item.'
    });
  }
});

// ADMIN DELETE GALLERY DESIGN
app.delete('/api/admin/gallery/:id', requireAdmin, async (req, res) => {

  try {

    const [r] = await pool.execute(
      'DELETE FROM gallery WHERE id = ?',
      [req.params.id]
    );

    if (!r.affectedRows) {
      return res.status(404).json({
        error: 'Gallery item not found.'
      });
    }

    res.json({
      message: 'Gallery item deleted.'
    });

  } catch (e) {

    console.error('DELETE GALLERY ERROR:', e);

    res.status(500).json({
      error: 'Could not delete gallery item.'
    });
  }
});

// ADMIN PAGE
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// MAIN WEBSITE
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Rang Rekha is running at http://localhost:${PORT}`);
});
