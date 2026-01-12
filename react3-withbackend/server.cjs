const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const requestIp = require('request-ip');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(requestIp.mw());

const db = new sqlite3.Database('./bookings.db');

db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT NOT NULL,
        ip TEXT NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

// Replace your current /admin-login route with this:

app.post('/admin-login', (req, res) => {
    const { username, password } = req.body;

    if (username === 'motion' && password === 'taxi2026') {
        const token = jwt.sign({ username: 'admin' }, secret, { expiresIn: '2h' });
        console.log('Admin logged in successfully');
        res.json({ token });
    } else {
        console.log(`Failed admin login attempt: ${username}`);
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.post('/book', (req, res) => {
    const { phone } = req.body;
    const ip = req.clientIp;

    if (!phone) return res.status(400).json({ error: 'Phone required' });

    db.run('INSERT INTO bookings (phone, ip) VALUES (?, ?)', [phone, ip], (err) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ success: true });
    });
});

app.listen(port, () => console.log(`Backend on http://localhost:${port}`));