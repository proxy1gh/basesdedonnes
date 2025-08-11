# 🚀 Guide de Déploiement - Projet Bases de Données

## 📋 Prérequis

- Compte GitHub avec votre code
- Compte Vercel (gratuit)
- Bases de données Azure SQL configurées

## 🎯 Option 1: Vercel (Recommandé)

### Étape 1: Préparer le projet

1. **Assurez-vous que votre code est sur GitHub :**
   ```bash
   git add .
   git commit -m "Préparation pour déploiement"
   git push origin main
   ```

2. **Vérifiez que le build fonctionne localement :**
   ```bash
   npm install
   npm run build
   ```

### Étape 2: Déployer sur Vercel

1. **Allez sur [vercel.com](https://vercel.com) et créez un compte**

2. **Connectez votre repository GitHub :**
   - Cliquez sur "New Project"
   - Importez votre repository GitHub
   - Vercel détectera automatiquement que c'est un projet Next.js

3. **Configurez les variables d'environnement :**
   Dans le dashboard Vercel, allez dans Settings > Environment Variables et ajoutez :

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

4. **Déployez :**
   - Cliquez sur "Deploy"
   - Vercel construira et déploiera automatiquement votre application
   - Vous recevrez une URL (ex: `https://votre-projet.vercel.app`)

### Étape 3: Configuration du domaine personnalisé (optionnel)

1. Dans le dashboard Vercel, allez dans Settings > Domains
2. Ajoutez votre domaine personnalisé
3. Suivez les instructions pour configurer les DNS

## 🌐 Option 2: Netlify

### Étape 1: Préparer le projet

```bash
npm install
npm run build
```

### Étape 2: Déployer

1. **Allez sur [netlify.com](https://netlify.com)**

2. **Connectez votre repository GitHub**

3. **Configurez le build :**
   - Build command: `npm run build`
   - Publish directory: `.next`

4. **Ajoutez les variables d'environnement :**
   - Site settings > Environment variables
   - Ajoutez les mêmes variables que pour Vercel

## 🚂 Option 3: Railway (pour le serveur Express)

### Étape 1: Déployer le serveur

1. **Allez sur [railway.app](https://railway.app)**

2. **Connectez votre repository GitHub**

3. **Sélectionnez le dossier `server/`**

4. **Configurez les variables d'environnement**

5. **Déployez le serveur**

### Étape 2: Mettre à jour l'URL de l'API

1. **Récupérez l'URL de votre serveur Railway**

2. **Mettez à jour votre application Next.js :**
   - Créez une variable d'environnement `NEXT_PUBLIC_API_URL`
   - Utilisez cette URL dans vos appels API

## 🔧 Configuration de la production

### Variables d'environnement importantes

```bash
# Bases de données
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

# API URL (si vous utilisez un serveur séparé)
NEXT_PUBLIC_API_URL=https://votre-serveur.railway.app
```

### Sécurité

⚠️ **Important :** 
- Ne commitez jamais les mots de passe dans le code
- Utilisez toujours des variables d'environnement
- Activez HTTPS en production
- Configurez les règles de pare-feu Azure pour vos bases de données

## 🧪 Tests après déploiement

1. **Vérifiez que l'application se charge :**
   - Testez l'URL de déploiement
   - Vérifiez que toutes les pages fonctionnent

2. **Testez les connexions aux bases de données :**
   - Vérifiez que les données s'affichent
   - Testez les requêtes spécialisées

3. **Vérifiez les performances :**
   - Testez sur mobile et desktop
   - Vérifiez les temps de chargement

## 🔄 Déploiement continu

### Avec Vercel/Netlify
- Chaque push sur la branche `main` déclenche automatiquement un nouveau déploiement
- Les pull requests créent des previews automatiques

### Avec Railway
- Configurez le déploiement automatique dans les paramètres du projet

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez les logs de déploiement** dans le dashboard de votre plateforme
2. **Testez localement** avec `npm run build`
3. **Vérifiez les variables d'environnement**
4. **Consultez la documentation** de votre plateforme d'hébergement

## 🎉 Félicitations !

Votre application est maintenant en ligne ! Partagez l'URL avec vos utilisateurs et commencez à collecter des données d'utilisation.
