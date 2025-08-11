# Projet Bases de Données - Statistiques Canadiennes

Application web pour visualiser les données de pollution, précipitations et température du Canada.

## 🚀 Déploiement

### Option 1: Vercel (Recommandé)

1. **Préparer le projet :**
   ```bash
   # Installer les dépendances
   npm install
   
   # Construire l'application
   npm run build
   ```

2. **Déployer sur Vercel :**
   - Créez un compte sur [vercel.com](https://vercel.com)
   - Connectez votre repository GitHub
   - Vercel détectera automatiquement le projet Next.js
   - Configurez les variables d'environnement dans le dashboard Vercel

3. **Variables d'environnement à configurer :**
   ```
   POLLUTION_DB_USER=sqladmin
   POLLUTION_DB_PASSWORD=SchoolProject1
   POLLUTION_DB_SERVER=canadastats.database.windows.net
   POLLUTION_DB_NAME=PollutionDb
   
   PRECIPITATION_DB_USER=sqladmin
   PRECIPITATION_DB_PASSWORD=SchoolProject1
   PRECIPITATION_DB_SERVER=canadastats.database.windows.net
   PRECIPITATION_DB_NAME=PrecipitationDB
   
   TEMPERATURE_DB_USER=sqladmin
   TEMPERATURE_DB_PASSWORD=SchoolProject1
   TEMPERATURE_DB_SERVER=canadastats.database.windows.net
   TEMPERATURE_DB_NAME=TemperatureDB
   ```

### Option 2: Netlify

1. **Préparer le projet :**
   ```bash
   npm install
   npm run build
   ```

2. **Déployer :**
   - Créez un compte sur [netlify.com](https://netlify.com)
   - Connectez votre repository GitHub
   - Configurez le build command : `npm run build`
   - Configurez le publish directory : `.next`

### Option 3: Railway (pour le serveur Express)

1. **Déployer le serveur :**
   - Créez un compte sur [railway.app](https://railway.app)
   - Connectez votre repository GitHub
   - Sélectionnez le dossier `server/`
   - Configurez les variables d'environnement

2. **Mettre à jour l'URL de l'API :**
   - Modifiez `NEXT_PUBLIC_API_URL` dans votre application Next.js

## 🛠️ Développement local

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement Next.js
npm run dev

# Dans un autre terminal, démarrer le serveur Express
cd server
npm install
npm start
```

## 📊 Fonctionnalités

- Visualisation des données de pollution
- Visualisation des données de précipitations  
- Visualisation des données de température
- Requêtes spécialisées
- Interface moderne avec Tailwind CSS

## 🛡️ Sécurité

⚠️ **Important :** Les mots de passe des bases de données sont actuellement en dur dans le code. Pour la production, utilisez des variables d'environnement et des secrets sécurisés.

## 🔧 Technologies utilisées

- **Frontend :** Next.js 15.4.6, React 19.1.0, Tailwind CSS 4
- **Backend :** Express.js, Node.js
- **Base de données :** Azure SQL Database
- **Visualisation :** Recharts