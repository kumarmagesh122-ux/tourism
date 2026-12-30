import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/whereto-data' : path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '1mb' }));

const defaultDb = {
  bookings: [],
  itineraries: [],
  newsletter: [],
};

async function ensureDb() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
  }
}

async function readDb() {
  await ensureDb();
  const raw = await fs.readFile(DB_PATH, 'utf-8');
  try {
    const parsed = JSON.parse(raw);
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      itineraries: Array.isArray(parsed.itineraries) ? parsed.itineraries : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
    };
  } catch {
    return { ...defaultDb };
  }
}

async function writeDb(data) {
  await ensureDb();
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone) {
  return typeof phone === 'string' && /^[+\d\s()-]{7,20}$/.test(phone.trim());
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    storage: process.env.VITE_SUPABASE_URL ? 'supabase-configured' : 'local-json',
    paymentGatewayConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/bookings', async (_req, res) => {
  try {
    const db = await readDb();
    res.json({ bookings: db.bookings });
  } catch (err) {
    res.status(500).json({ error: 'Unable to load bookings right now.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      destinationSlug,
      destinationName,
      departureDate,
      returnDate,
      adults,
      children = 0,
      packageTier,
      specialRequirements = '',
      estimatedTotalUsd,
    } = req.body ?? {};

    const errors = {};
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(mobile)) {
      errors.mobile = 'Please enter a valid mobile number (7–20 digits).';
    }
    if (!destinationSlug || !destinationName) {
      errors.destination = 'Please select a destination.';
    }
    if (!departureDate || !returnDate) {
      errors.dates = 'Please select both departure and return dates.';
    } else if (new Date(returnDate) <= new Date(departureDate)) {
      errors.dates = 'Return date must be after the departure date.';
    }
    if (!Number.isFinite(Number(adults)) || Number(adults) < 1) {
      errors.adults = 'At least 1 adult traveller is required.';
    }
    if (!Number.isFinite(Number(children)) || Number(children) < 0) {
      errors.children = 'Children count cannot be negative.';
    }
    if (!packageTier) {
      errors.packageTier = 'Please select a travel package.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', fieldErrors: errors });
    }

    const referenceCode = `WHR-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const booking = {
      id: crypto.randomUUID(),
      referenceCode,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      mobile: mobile.trim(),
      destinationSlug,
      destinationName,
      departureDate,
      returnDate,
      adults: Number(adults),
      children: Number(children),
      packageTier,
      specialRequirements: String(specialRequirements || '').trim(),
      estimatedTotalUsd: Number(estimatedTotalUsd) || 0,
      status: 'enquiry_received',
      paymentStatus: 'not_charged_enquiry_only',
      createdAt: new Date().toISOString(),
    };

    const db = await readDb();
    db.bookings.unshift(booking);
    await writeDb(db);

    res.status(201).json({
      booking,
      message: 'Booking enquiry submitted successfully. No online payment has been charged.',
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save booking enquiry. Please try again.' });
  }
});

app.get('/api/itineraries', async (_req, res) => {
  try {
    const db = await readDb();
    res.json({ itineraries: db.itineraries });
  } catch {
    res.status(500).json({ error: 'Unable to load saved itineraries.' });
  }
});

app.post('/api/itineraries', async (req, res) => {
  try {
    const payload = req.body ?? {};
    if (!payload.destinationSlug || !payload.days || !Array.isArray(payload.days)) {
      return res.status(400).json({ error: 'Invalid itinerary payload.' });
    }

    const saved = {
      id: crypto.randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
    };

    const db = await readDb();
    db.itineraries.unshift(saved);
    await writeDb(db);

    res.status(201).json({ itinerary: saved });
  } catch {
    res.status(500).json({ error: 'Failed to save itinerary.' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body ?? {};
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const db = await readDb();
    const existing = db.newsletter.find((n) => n.email === cleanEmail);
    if (existing) {
      return res.status(200).json({
        subscriber: existing,
        alreadySubscribed: true,
        message: 'You are already subscribed — your 2027 Travel Guide link is ready.',
      });
    }

    const subscriber = {
      id: crypto.randomUUID(),
      email: cleanEmail,
      guideEdition: '2027',
      createdAt: new Date().toISOString(),
    };
    db.newsletter.push(subscriber);
    await writeDb(db);

    res.status(201).json({
      subscriber,
      alreadySubscribed: false,
      message: 'Welcome aboard! Your 2027 Travel Guide is ready below.',
    });
  } catch {
    res.status(500).json({ error: 'Unable to process subscription right now.' });
  }
});

if (!IS_VERCEL) {
  app.use(express.static(DIST_DIR));

  app.get('*', async (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    try {
      await fs.access(path.join(DIST_DIR, 'index.html'));
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    } catch {
      res.status(404).send('Run npm run build or npm run dev to view the frontend.');
    }
  });

  app.listen(PORT, () => {
    console.log(`WHERETO API server listening on http://localhost:${PORT}`);
  });
}

export default app;
