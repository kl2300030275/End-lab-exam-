const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'patients.json');

async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DATA_FILE);
    } catch (err) {
      await fs.writeFile(DATA_FILE, '[]', 'utf8');
    }
  } catch (err) {
    console.error('Failed to ensure data file:', err);
    throw err;
  }
}

async function readPatients() {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(raw || '[]');
}

async function writePatients(patients) {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(patients, null, 2), 'utf8');
}

app.get('/', (req, res) => res.send('Car Rental Management System Backend'));

app.get('/patients', async (req, res) => {
  try {
    const patients = await readPatients();
    res.json(patients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to read patients' });
  }
});

app.post('/patients', async (req, res) => {
  try {
    const payload = req.body;
    if (!payload || !payload.name) {
      return res.status(400).json({ error: 'Missing patient name' });
    }
    const patients = await readPatients();
    const patient = {
      id: Date.now().toString(),
      name: payload.name,
      meta: payload.meta || {},
      createdAt: new Date().toISOString()
    };
    patients.push(patient);
    await writePatients(patients);
    res.status(201).json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save patient' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
