# Script de déploiement PowerShell pour le projet Bases de Données
Write-Host "🚀 Démarrage du déploiement..." -ForegroundColor Green

# Vérifier que nous sommes dans le bon répertoire
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Erreur: package.json non trouvé. Assurez-vous d'être dans le répertoire du projet." -ForegroundColor Red
    exit 1
}

# Installer les dépendances
Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
npm install

# Construire l'application
Write-Host "🔨 Construction de l'application..." -ForegroundColor Yellow
npm run build

# Vérifier que le build a réussi
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build réussi !" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎯 Prochaines étapes pour le déploiement :" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Poussez votre code sur GitHub :" -ForegroundColor White
    Write-Host "   git add ." -ForegroundColor Gray
    Write-Host "   git commit -m 'Préparation pour déploiement'" -ForegroundColor Gray
    Write-Host "   git push origin main" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Déployez sur Vercel :" -ForegroundColor White
    Write-Host "   - Allez sur https://vercel.com" -ForegroundColor Gray
    Write-Host "   - Créez un compte et connectez votre repository GitHub" -ForegroundColor Gray
    Write-Host "   - Configurez les variables d'environnement (voir DEPLOYMENT.md)" -ForegroundColor Gray
    Write-Host "   - Cliquez sur Deploy" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Ou déployez sur Netlify :" -ForegroundColor White
    Write-Host "   - Allez sur https://netlify.com" -ForegroundColor Gray
    Write-Host "   - Connectez votre repository GitHub" -ForegroundColor Gray
    Write-Host "   - Configurez le build command: npm run build" -ForegroundColor Gray
    Write-Host "   - Configurez le publish directory: .next" -ForegroundColor Gray
    Write-Host ""
    Write-Host "📖 Consultez DEPLOYMENT.md pour plus de détails" -ForegroundColor Cyan
} else {
    Write-Host "❌ Erreur lors du build. Vérifiez les erreurs ci-dessus." -ForegroundColor Red
    exit 1
}
