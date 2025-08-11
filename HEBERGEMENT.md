# 🌐 Guide d'Hébergement - Projet Bases de Données

## 🚀 Options d'Hébergement Recommandées

### 1. **Vercel** ⭐ (Recommandé)
**Prix :** Gratuit pour commencer
**Avantages :**
- Optimisé pour Next.js
- Déploiement automatique
- CDN global
- SSL gratuit
- Très simple à utiliser

**Étapes :**
1. Allez sur [vercel.com](https://vercel.com)
2. Créez un compte
3. Connectez votre repository GitHub
4. Configurez les variables d'environnement
5. Cliquez sur "Deploy"

### 2. **Netlify**
**Prix :** Gratuit pour commencer
**Avantages :**
- Interface simple
- Déploiement automatique
- Fonctions serverless
- Formulaires intégrés

**Étapes :**
1. Allez sur [netlify.com](https://netlify.com)
2. Connectez votre repository GitHub
3. Configurez : Build command = `npm run build`
4. Configurez : Publish directory = `.next`

### 3. **Railway** (pour le serveur Express)
**Prix :** Gratuit pour commencer
**Avantages :**
- Parfait pour les serveurs Node.js
- Base de données intégrée
- Déploiement automatique

**Étapes :**
1. Allez sur [railway.app](https://railway.app)
2. Connectez votre repository GitHub
3. Sélectionnez le dossier `server/`
4. Configurez les variables d'environnement

## 🔧 Configuration Requise

### Variables d'Environnement à Configurer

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

## 📋 Checklist de Déploiement

### Avant le Déploiement
- [ ] Code poussé sur GitHub
- [ ] Build local réussi (`npm run build`)
- [ ] Variables d'environnement préparées
- [ ] Bases de données Azure accessibles

### Pendant le Déploiement
- [ ] Créer un compte sur la plateforme choisie
- [ ] Connecter le repository GitHub
- [ ] Configurer les variables d'environnement
- [ ] Lancer le déploiement
- [ ] Vérifier que l'application fonctionne

### Après le Déploiement
- [ ] Tester toutes les pages
- [ ] Vérifier les connexions aux bases de données
- [ ] Tester sur mobile et desktop
- [ ] Configurer un domaine personnalisé (optionnel)

## 🛡️ Sécurité

### Important à Retenir
- ✅ Utilisez des variables d'environnement
- ✅ Activez HTTPS en production
- ✅ Ne commitez jamais les mots de passe
- ✅ Configurez les règles de pare-feu Azure

### Configuration Azure
1. Allez dans le portail Azure
2. Sélectionnez vos bases de données
3. Configurez les règles de pare-feu
4. Autorisez l'IP de votre plateforme d'hébergement

## 🎯 Déploiement Rapide (Vercel)

### Étape 1 : Préparation
```bash
# Dans votre terminal
git add .
git commit -m "Préparation pour déploiement"
git push origin main
```

### Étape 2 : Déploiement
1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "New Project"
3. Importez votre repository GitHub
4. Vercel détectera automatiquement Next.js
5. Cliquez sur "Deploy"

### Étape 3 : Configuration
1. Dans le dashboard Vercel
2. Allez dans Settings > Environment Variables
3. Ajoutez toutes les variables d'environnement
4. Redéployez si nécessaire

## 🔄 Déploiement Continu

### Avec Vercel/Netlify
- Chaque push sur `main` = nouveau déploiement automatique
- Pull requests = previews automatiques
- Branches = environnements de test

### Avec Railway
- Déploiement automatique configurable
- Variables d'environnement par environnement
- Logs en temps réel

## 📞 Support

### En Cas de Problème
1. **Vérifiez les logs** dans le dashboard
2. **Testez localement** avec `npm run build`
3. **Vérifiez les variables d'environnement**
4. **Consultez la documentation** de la plateforme

### Ressources Utiles
- [Documentation Vercel](https://vercel.com/docs)
- [Documentation Netlify](https://docs.netlify.com)
- [Documentation Railway](https://docs.railway.app)
- [Documentation Azure SQL](https://docs.microsoft.com/azure/sql-database)

## 🎉 Félicitations !

Une fois déployé, votre application sera accessible en ligne et vous pourrez :
- Partager l'URL avec vos utilisateurs
- Collecter des données d'utilisation
- Mettre à jour facilement avec de nouveaux commits
- Surveiller les performances

**Votre application de statistiques canadiennes sera maintenant accessible partout dans le monde ! 🌍**
