#!/bin/bash

# Script de déploiement pour le projet Bases de Données
echo "🚀 Démarrage du déploiement..."

# Vérifier que nous sommes dans le bon répertoire
if [ ! -f "package.json" ]; then
    echo "❌ Erreur: package.json non trouvé. Assurez-vous d'être dans le répertoire du projet."
    exit 1
fi

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

# Construire l'application
echo "🔨 Construction de l'application..."
npm run build

# Vérifier que le build a réussi
if [ $? -eq 0 ]; then
    echo "✅ Build réussi !"
    echo ""
    echo "🎯 Prochaines étapes pour le déploiement :"
    echo ""
    echo "1. Poussez votre code sur GitHub :"
    echo "   git add ."
    echo "   git commit -m 'Préparation pour déploiement'"
    echo "   git push origin main"
    echo ""
    echo "2. Déployez sur Vercel :"
    echo "   - Allez sur https://vercel.com"
    echo "   - Créez un compte et connectez votre repository GitHub"
    echo "   - Configurez les variables d'environnement (voir DEPLOYMENT.md)"
    echo "   - Cliquez sur Deploy"
    echo ""
    echo "3. Ou déployez sur Netlify :"
    echo "   - Allez sur https://netlify.com"
    echo "   - Connectez votre repository GitHub"
    echo "   - Configurez le build command: npm run build"
    echo "   - Configurez le publish directory: .next"
    echo ""
    echo "📖 Consultez DEPLOYMENT.md pour plus de détails"
else
    echo "❌ Erreur lors du build. Vérifiez les erreurs ci-dessus."
    exit 1
fi
