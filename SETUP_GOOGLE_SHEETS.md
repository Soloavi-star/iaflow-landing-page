# Configuration Google Sheets - Guide d'installation

## Étapes pour connecter le formulaire à votre Google Sheets

### 1. Accéder à Google Apps Script
1. Allez sur [script.google.com](https://script.google.com)
2. Connectez-vous avec votre compte Google (le même que celui de votre Google Sheets)
3. Cliquez sur "Nouveau projet"

### 2. Configurer le script
1. Supprimez le code par défaut dans l'éditeur
2. Copiez-collez le contenu du fichier `google-apps-script.js` de ce projet
3. Renommez le projet en "IAflow Lead Capture" (ou un nom de votre choix)
4. Cliquez sur "Enregistrer" (Ctrl+S)

### 3. Déployer comme Web App
1. Cliquez sur "Déployer" > "Nouveau déploiement"
2. Cliquez sur l'icône d'engrenage à côté de "Type" et sélectionnez "Application Web"
3. Configurez les paramètres :
   - **Description** : "IAflow Lead Capture API"
   - **Exécuter en tant que** : "Moi"
   - **Qui a accès** : "Tout le monde"
4. Cliquez sur "Déployer"
5. **IMPORTANT** : Copiez l'URL de déploiement qui s'affiche (elle ressemble à : `https://script.google.com/macros/s/AKfyc...`)

### 4. Autoriser les permissions
1. Lors du premier déploiement, Google vous demandera d'autoriser les permissions
2. Cliquez sur "Autoriser l'accès"
3. Connectez-vous si nécessaire
4. Cliquez sur "Avancé" puis "Accéder à [nom du projet] (non sécurisé)"
5. Cliquez sur "Autoriser"

### 5. Mettre à jour le code JavaScript
1. Ouvrez le fichier `script.js` de votre projet
2. Trouvez la ligne qui commence par `const GOOGLE_SHEETS_URL = `
3. Remplacez l'URL par celle que vous avez copiée à l'étape 3.5
4. Sauvegardez le fichier

### 6. Tester l'intégration
1. Ouvrez votre landing page dans un navigateur
2. Remplissez le formulaire de contact
3. Vérifiez que les données apparaissent dans votre Google Sheets

## Structure de votre Google Sheets

Votre feuille de calcul aura automatiquement les colonnes suivantes :
- **Date/Heure** : Moment de la soumission
- **Prénom** : Prénom du prospect
- **Nom** : Nom du prospect  
- **Email** : Adresse email
- **Téléphone** : Numéro de téléphone
- **Objectif/Besoin** : Ce que recherche le prospect
- **Source** : Comment il a entendu parler de vous

## Dépannage

### Erreur "Script non autorisé"
- Retournez dans Google Apps Script
- Allez dans "Déployer" > "Gérer les déploiements"
- Cliquez sur "Modifier" et redéployez

### Les données n'apparaissent pas
- Vérifiez que l'URL dans `script.js` est correcte
- Vérifiez que l'ID de votre Google Sheets est correct dans le script
- Ouvrez la console du navigateur (F12) pour voir les erreurs

### Erreur de permissions
- Assurez-vous d'avoir autorisé toutes les permissions demandées
- Le script doit pouvoir accéder à Google Sheets

## Support
Si vous rencontrez des difficultés, vérifiez :
1. Que vous êtes connecté au bon compte Google
2. Que l'URL de déploiement est correcte
3. Que les permissions sont accordées
4. Que l'ID de votre Google Sheets est correct

