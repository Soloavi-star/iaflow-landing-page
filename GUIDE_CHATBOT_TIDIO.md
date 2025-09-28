# Guide de Configuration du Chatbot Tidio pour IAflow

## 🤖 Configuration du Chatbot Gratuit

Votre landing page est prête à recevoir un chatbot Tidio gratuit. Voici comment l'intégrer.

### Étape 1 : Créer un Compte Tidio Gratuit

1. Allez sur `https://www.tidio.com`
2. Cliquez sur **"Sign up for free"**
3. Créez votre compte avec l'email : `iaflow.michael@gmail.com`
4. Confirmez votre email

### Étape 2 : Configurer le Chatbot

#### Configuration de Base
1. Dans le tableau de bord Tidio, allez dans **"Chatbots"**
2. Cliquez sur **"Create Chatbot"**
3. Choisissez **"Custom Chatbot"**
4. Nommez-le **"IAflow Assistant"**

#### Personnalisation de l'Apparence
1. Allez dans **"Appearance"** > **"Chat Widget"**
2. **Couleur principale** : `#9F7AEA` (violet IAflow)
3. **Couleur d'accent** : `#FF4D6D` (rose IAflow)
4. **Message de bienvenue** : "👋 Salut ! Je suis l'assistant IAflow. Comment puis-je t'aider ?"

### Étape 3 : Programmer les Réponses Automatiques

#### Réponses Scriptées Essentielles

**Question : "Comment vous contacter ?"**
```
Réponse : "Voici mes coordonnées :
📧 Email : iaflow.michael@gmail.com
📱 WhatsApp : +225 0564913103
🔗 Facebook : @IAflow by Michael
📸 Instagram : @iaflowbymichael
💼 LinkedIn : @Kouassi Michael N'GUESSAN"
```

**Question : "Qu'est-ce que vous proposez ?"**
```
Réponse : "Je propose deux types de services :

🚀 POUR LES ENTREPRENEURS :
• Automatisation des réseaux sociaux
• Sites web intelligents avec IA
• Optimisation WhatsApp avec agents IA
• Solutions sur mesure

📚 POUR LES RÊVEURS :
• Formations complètes à l'IA
• Accompagnement business
• Méthodes de scaling avec l'IA

Quel profil vous correspond le mieux ?"
```

**Question : "Formez-vous ?"**
```
Réponse : "Oui ! Je propose des formations complètes :

✅ Initiation à l'IA pour débutants
✅ Outils d'automatisation pratiques
✅ Création de business avec l'IA
✅ Stratégies de scaling digital

Tout se passe dans ma communauté WhatsApp où je partage mes méthodes et accompagne chaque membre personnellement.

Voulez-vous rejoindre la communauté ?"
```

### Étape 4 : Mots-Clés de Déclenchement

Configurez ces mots-clés pour déclencher les bonnes réponses :

- **Contact/Contacter** → Réponse contact
- **Services/Offre/Proposer** → Réponse services  
- **Formation/Apprendre/Cours** → Réponse formation
- **Prix/Tarif/Coût** → "Les détails tarifaires sont dans la communauté WhatsApp. Rejoignez-nous !"
- **WhatsApp/Communauté** → Lien direct vers la communauté

### Étape 5 : Intégrer le Chatbot à Votre Site

1. Dans Tidio, allez dans **"Settings"** > **"Developer"**
2. Copiez le **code d'intégration** (commence par `<script src="//code.tidio.co/...`)
3. Ouvrez le fichier `index.html` de votre landing page
4. Collez le code juste avant la balise `</body>`
5. Sauvegardez et poussez les modifications sur GitHub

### Étape 6 : Configuration Avancée

#### Horaires d'Activité
- **Disponible** : 24h/7j (chatbot automatique)
- **Réponse manuelle** : Lun-Ven 9h-18h (heure d'Abidjan)

#### Messages Automatiques
- **Après 30 secondes** : "Une question sur l'IA ou l'automatisation ? 🤖"
- **Si inactif 2 minutes** : "N'hésitez pas à rejoindre notre communauté WhatsApp pour plus d'infos ! 📱"

### Étape 7 : Optimisation Mobile

1. Testez le chatbot sur mobile
2. Ajustez la taille de l'icône si nécessaire
3. Vérifiez que le chatbot peut être réduit/agrandi facilement

## 🎯 Stratégie de Conversation

### Objectif Principal
Diriger les visiteurs vers la communauté WhatsApp tout en apportant de la valeur.

### Ton de Communication
- **Smart** : Réponses précises et informatives
- **Discret** : Pas trop insistant, respectueux
- **Respecté** : Professionnel mais accessible

### Phrases de Transition
- "Pour aller plus loin, je vous invite dans ma communauté WhatsApp..."
- "Tous les détails sont dans notre groupe privé..."
- "Rejoignez-nous pour découvrir mes méthodes complètes..."

## 📊 Suivi et Optimisation

### Métriques à Surveiller
- Nombre de conversations initiées
- Taux de clic vers WhatsApp
- Questions les plus fréquentes

### Améliorations Continues
- Ajoutez de nouvelles réponses selon les questions récurrentes
- Optimisez les messages selon les retours
- Testez différents appels à l'action

## 🔧 Dépannage

### Le chatbot ne s'affiche pas :
- Vérifiez que le code est bien intégré dans `index.html`
- Attendez quelques minutes après l'intégration
- Testez en navigation privée

### Les réponses ne fonctionnent pas :
- Vérifiez l'orthographe des mots-clés
- Testez avec des variantes (singulier/pluriel)
- Contactez le support Tidio si nécessaire

---

**Note** : La version gratuite de Tidio permet jusqu'à 100 conversations/mois, largement suffisant pour commencer !

**Support** : iaflow.michael@gmail.com

