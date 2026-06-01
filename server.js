const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Jalon 4 : Middlewares ────────────────────────────────────
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173' // Bonus : CORS restreint au Front-End
}));

// ── Jalon 1 : Route de test ──────────────────────────────────
app.get('/api/ping', (req, res) => {
  res.json({ message: "Serveur TaskFlow operationnel" });
});

// ── Jalon 3 : Routes des tâches ─────────────────────────────
app.use('/api/tasks', taskRoutes);

// ── Jalon 2 : Connexion MongoDB ──────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(' MongoDB connecté');
    app.listen(PORT, () => {
      console.log(` Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(' Erreur MongoDB :', err.message);
  });