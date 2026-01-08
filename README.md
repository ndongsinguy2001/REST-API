# Checkpoint REST API

Petit projet d'exercice pour apprendre Express + Mongoose.

Fichiers créés:
- `server.js` : serveur et routes CRUD
- `models/User.js` : modèle Mongoose
- `config/.env` : variables d'environnement (ne pas y mettre l'URI ici ; vous le ferez après sur Mongo Atlas)

Pour lancer:
1. Installer les dépendances si ce n'est pas fait: `npm install`
2. Ajouter votre `MONGO_URI` dans `config/.env` si vous utilisez Atlas
3. Lancer: `npm start` (ou `node server.js`)

Exemples de requêtes (Postman / curl):
- GET http://localhost:3000/users
- POST http://localhost:3000/users    body JSON {"name":"Alice","email":"a@ex.com","age":25}
- PUT http://localhost:3000/users/:id body JSON {"age":26}
- DELETE http://localhost:3000/users/:id

N'oubliez pas de lire les commentaires dans les fichiers.
