# Guide d'Utilisation - Landing Page IAflow

## 🎯 Objectif de ce Guide

Ce guide vous explique comment utiliser et maintenir votre nouvelle landing page IAflow avec chatbot IA intégré.

## 🚀 Mise en Ligne de Votre Site

### Étape 1 : Activer GitHub Pages

1. **Allez sur votre dépôt GitHub** : https://github.com/Soloavi-star/iaflow-landing-page
2. **Cliquez sur "Settings"** (dans le menu horizontal)
3. **Descendez jusqu'à "Pages"** (dans le menu latéral gauche)
4. **Dans "Source"**, sélectionnez :
   - **Branch** : `main`
   - **Folder** : `/ (root)`
5. **Cliquez sur "Save"**
6. **Attendez 2-3 minutes** pour le déploiement
7. **Votre site sera accessible** à : `https://soloavi-star.github.io/iaflow-landing-page/`

### Étape 2 : Configurer Google Sheets (OBLIGATOIRE)

**Sans cette étape, le formulaire ne fonctionnera pas !**

1. **Ouvrez le fichier** `SETUP_GOOGLE_SHEETS.md` dans votre dépôt
2. **Suivez EXACTEMENT** toutes les étapes
3. **Testez** en remplissant le formulaire sur votre site
4. **Vérifiez** que les données apparaissent dans votre Google Sheets

## 💬 Utilisation du Chatbot

### Comment ça marche
- Le chatbot répond automatiquement aux questions fréquentes
- Il utilise l'IA de Hugging Face pour les conversations naturelles
- Il connaît vos services, contacts, et informations sur la communauté

### Questions qu'il gère bien
- "Comment te contacter ?"
- "Quels sont tes services ?"
- "Tu fais de la formation ?"
- "Comment rejoindre la communauté ?"

### Personnalisation
Pour modifier les réponses du chatbot :
1. Ouvrez le fichier `script.js`
2. Trouvez la section `SCRIPTED_RESPONSES`
3. Modifiez les réponses selon vos besoins
4. Sauvegardez et poussez vers GitHub

## 📋 Gestion des Leads

### Où voir vos prospects
- **Google Sheets** : https://docs.google.com/spreadsheets/d/18QTfmD5-Qk9XNl58NRsLy8CJaOoa-HYjpxZ6JvlUGsE/edit
- Les données arrivent automatiquement avec :
  - Date/heure de soumission
  - Informations complètes du prospect
  - Source de découverte

### Suivi des prospects
1. **Exportez régulièrement** vos données
2. **Contactez rapidement** les nouveaux prospects
3. **Utilisez les informations** pour personnaliser votre approche

## 🎨 Personnalisation du Design

### Modifier les couleurs
Dans le fichier `style.css`, cherchez :
```css
/* Couleurs principales */
background-color: #1A1A1A;  /* Arrière-plan */
color: #9F7AEA;             /* Titres */
color: #FF4D6D;             /* Accents */
```

### Modifier les textes
Dans le fichier `index.html`, vous pouvez changer :
- Les titres et sous-titres
- Les descriptions de services
- Les informations de contact

### Changer le logo
1. Remplacez le fichier `logo.png`
2. Gardez le même nom de fichier
3. Poussez vers GitHub

## 📱 Test sur Mobile

**Important** : Testez toujours votre site sur mobile !
1. Ouvrez votre site sur votre téléphone
2. Vérifiez que tout s'affiche correctement
3. Testez le formulaire et le chatbot

## 🔧 Maintenance Régulière

### Chaque semaine
- [ ] Vérifiez que le site fonctionne
- [ ] Testez le formulaire de contact
- [ ] Consultez vos nouveaux leads

### Chaque mois
- [ ] Sauvegardez vos données Google Sheets
- [ ] Vérifiez les performances du chatbot
- [ ] Mettez à jour les informations si nécessaire

## 🚨 Résolution de Problèmes

### Le formulaire ne fonctionne pas
1. **Vérifiez** que vous avez suivi le guide Google Sheets
2. **Testez** l'URL de votre script Google Apps Script
3. **Regardez** la console du navigateur (F12) pour les erreurs

### Le chatbot ne répond pas
1. **Vérifiez** votre connexion internet
2. **Attendez** quelques secondes (l'IA peut être lente)
3. **Rafraîchissez** la page si nécessaire

### Le site ne se charge pas
1. **Vérifiez** que GitHub Pages est activé
2. **Attendez** 5-10 minutes après un changement
3. **Videz** le cache de votre navigateur

## 📈 Optimisation des Conversions

### Conseils pour plus de leads
1. **Partagez** votre lien sur tous vos réseaux sociaux
2. **Ajoutez** le lien dans votre signature email
3. **Mentionnez** votre site dans vos conversations WhatsApp
4. **Créez** du contenu qui redirige vers votre site

### Analyse des performances
- Regardez quelles sources amènent le plus de prospects
- Identifiez les questions les plus posées au chatbot
- Ajustez votre contenu en conséquence

## 🎯 Prochaines Étapes Recommandées

1. **Domaine personnalisé** : Achetez iaflow.com ou iaflow.fr
2. **Google Analytics** : Suivez vos visiteurs
3. **Intégration CRM** : Connectez à un système de gestion client
4. **Email marketing** : Automatisez le suivi des prospects

## 📞 Besoin d'Aide ?

Si vous rencontrez des difficultés :

1. **Relisez** ce guide attentivement
2. **Consultez** les fichiers d'aide dans le dépôt
3. **Contactez** le support technique si nécessaire

---

**Félicitations ! Votre landing page IAflow est maintenant opérationnelle ! 🎉**

*N'hésitez pas à expérimenter et à personnaliser selon vos besoins.*

