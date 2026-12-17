const express = require('express');
const fs = require('fs');
const path = require('path');
const movies = require('./data/movies.json');

const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES = path.join(__dirname, 'data', 'messages.json');

app.use(express.json());
// extensions: ['html'] lets /about serve about.html
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.get('/api/movies', (req, res) => {
  const { q = '', genre = '', sort = 'rating' } = req.query;
  const term = String(q).toLowerCase();
  const list = movies.filter(m =>
    m.title.toLowerCase().includes(term) && (!genre || m.genre === genre));
  list.sort((a, b) =>
    sort === 'title' ? a.title.localeCompare(b.title)
    : sort === 'year' ? b.year - a.year
    : b.rating - a.rating);
  res.json(list);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === Number(req.params.id));
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  res.json(movie);
});

app.get('/api/genres', (req, res) => {
  res.json([...new Set(movies.map(m => m.genre))].sort());
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  const ok = [name, email, message].every(v => typeof v === 'string' && v.trim());
  if (!ok || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Enter your name, a valid email and a message.' });
  }
  try {
    const saved = fs.existsSync(MESSAGES) ? JSON.parse(fs.readFileSync(MESSAGES, 'utf8')) : [];
    saved.push({ name, email, message, date: new Date().toISOString() });
    fs.writeFileSync(MESSAGES, JSON.stringify(saved, null, 2));
    res.json({ success: 'Message sent. Thank you!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not save your message. Try again.' });
  }
});

app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', '404.html')));

app.listen(PORT, () => console.log(`Movie app running at http://localhost:${PORT}`));
