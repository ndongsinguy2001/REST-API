
// Import des dépendances

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");


// Configuration dotenv

// Chargement des variables d'environnement depuis config/.env
dotenv.config({ path: "./config/.env" });


// Initialisation Express

const app = express();

// Middleware pour parser le JSON
app.use(express.json());


// Test de démarrage (debug)

console.log("server.js est bien exécuté");


// Import du modèle User

const User = require("./models/User");


// Connexion à MongoDB

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((error) => {
    console.error("Erreur de connexion MongoDB :", error);
    process.exit(1); // Stoppe le serveur si MongoDB échoue
  });

// ROUTES CRUD


// GET - retourner tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - ajouter un nouvel utilisateur
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - modifier un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - supprimer un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Lancement du serveur

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
