const express = require('express');
const app = express();

const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');
const authMiddleware = require('./middleware/auth');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api', reportRoutes);

app.get('/api/profile', authMiddleware, (req, res) => {
  res.json({ id: req.user.id, email: req.user.email, role: req.user.role });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RUNNING OK' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
