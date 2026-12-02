import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import auth from './routes/auth.js';
import accounts from './routes/accounts.js';
import transactions from './routes/transactions.js';
import borrowers from './routes/borrowers.js';
import reports from './routes/reports.js';
import Account from './models/Account.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json({ limit: '200kb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 40, message: { error: 'Too many tries. Wait 15 minutes.' } }));

app.use('/api/auth', auth);
app.use('/api/accounts', accounts);
app.use('/api/transactions', transactions);
app.use('/api/borrowers', borrowers);
app.use('/api/reports', reports);
app.get('/api/health', (_, res) => res.json({ ok: true }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

async function seed() {
  if (await Account.countDocuments()) return;
  await Account.insertMany([
    { name: 'Kotak Bank', kind: 'bank' },
    { name: 'KVB Bank', kind: 'bank' },
    { name: 'Indian Bank', kind: 'bank' },
    { name: 'Airtel Payments Bank', kind: 'bank' },
    { name: 'Raja Tech Multicharge', kind: 'platform' },
    { name: 'PAN Platform', kind: 'platform' },
  ]);
  console.log('Default bank accounts and platforms created');
}

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await seed();
  app.listen(process.env.PORT || 5000, () => console.log('A4 Internet API running on port ' + (process.env.PORT || 5000)));
}).catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
