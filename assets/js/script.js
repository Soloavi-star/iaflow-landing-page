// Variables globales
let memberCount = 0;

// Initialisation de la page
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    loadMemberCount();
});

// Initialisation de la page
function initializePage() {
    console.log('IAflow Landing Page - Initialized');
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Bouton pour ouvrir le formulaire de capture de leads
    const joinBtn = document.getElementById('join-community-btn');
    if (joinBtn) {
        joinBtn.addEventListener('click', openJoinForm);
    }

    // Bouton de fermeture du modal
    const closeBtn = document.querySelector('.close-button');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeJoinForm);
    }

    // Fermeture du modal en cliquant à l'extérieur
    const modal = document.getElementById('joinModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeJoinForm();
            }
        });
    }

    // Soumission du formulaire
    const joinForm = document.getElementById('joinForm');
    if (joinForm) {
        joinForm.addEventListener('submit', handleFormSubmission);
    }
}

// Ouvrir le formulaire de capture de leads
function openJoinForm() {
    const modal = document.getElementById('joinModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Empêcher le scroll de la page
    }
}

// Fermer le formulaire de capture de leads
function closeJoinForm() {
    const modal = document.getElementById('joinModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Rétablir le scroll de la page
    }
}

// Gestion de la soumission du formulaire
async function handleFormSubmission(event) {
    event.preventDefault();
    
    // Récupération des données du formulaire
    const formData = new FormData(event.target);
    const leadData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        objective: formData.get('objective'),
        source: formData.get('source'),
        timestamp: new Date().toISOString(),
        id: generateUniqueId()
    };

    try {
        // Sauvegarder les données du lead
        await saveLeadData(leadData);
        
        // Générer le diagnostic personnalisé
        const diagnosis = generateDiagnosis(leadData.objective);
        
        // Afficher la page de remerciement avec diagnostic
        showThankYouPage(leadData, diagnosis);
        
        // Mettre à jour le compteur de membres
        updateMemberCount();
        
    } catch (error) {
        console.error('Erreur lors de la soumission du formulaire:', error);
        alert('Une erreur est survenue. Veuillez réessayer.');
    }
}

// Générer un ID unique pour chaque lead
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Sauvegarder les données du lead dans le localStorage (simulation du stockage JSON)
async function saveLeadData(leadData) {
    try {
        // Récupérer les leads existants
        let existingLeads = [];
        const storedLeads = localStorage.getItem('iaflow_leads');
        if (storedLeads) {
            existingLeads = JSON.parse(storedLeads);
        }
        
        // Ajouter le nouveau lead
        existingLeads.push(leadData);
        
        // Sauvegarder dans le localStorage
        localStorage.setItem('iaflow_leads', JSON.stringify(existingLeads));
        
        // Simuler la sauvegarde dans un fichier JSON (pour GitHub Pages)
        console.log('Lead sauvegardé:', leadData);
        
        return true;
    } catch (error) {
        console.error('Erreur lors de la sauvegarde:', error);
        throw error;
    }
}

// Générer un diagnostic personnalisé basé sur la méthode N-E-U-R-A-L
function generateDiagnosis(objective) {
    const diagnoses = {
        'Notifier': {
            title: 'Stratégie de Notification Intelligente',
            description: 'Votre priorité est l\'automatisation de la communication. Voici vos prochaines étapes :',
            strategies: [
                'Mise en place d\'un système de notifications automatisées par e-mail et SMS',
                'Création de séquences de communication personnalisées selon le comportement client',
                'Intégration d\'alertes intelligentes pour ne jamais manquer une opportunité'
            ],
            nextStep: 'Rejoignez la communauté pour découvrir les outils d\'automatisation que j\'utilise quotidiennement.'
        },
        'Engager': {
            title: 'Stratégie d\'Engagement Client',
            description: 'Votre objectif est d\'améliorer l\'interaction avec vos clients. Voici votre feuille de route :',
            strategies: [
                'Développement de chatbots conversationnels pour un engagement 24/7',
                'Création de contenu interactif qui génère des réactions',
                'Mise en place de systèmes de feedback automatisés'
            ],
            nextStep: 'Dans la communauté, vous découvrirez comment créer des interactions qui convertissent.'
        },
        'Unifier': {
            title: 'Stratégie d\'Unification des Données',
            description: 'Vous voulez intégrer vos outils et centraliser vos données. Voici comment procéder :',
            strategies: [
                'Connexion de tous vos outils via des APIs intelligentes',
                'Création d\'un tableau de bord unifié pour piloter votre business',
                'Automatisation des transferts de données entre plateformes'
            ],
            nextStep: 'Rejoignez-nous pour apprendre à créer un écosystème digital cohérent.'
        },
        'Rentabiliser': {
            title: 'Stratégie de Rentabilisation IA',
            description: 'Votre focus est sur l\'optimisation des ventes et revenus. Voici votre plan d\'action :',
            strategies: [
                'Automatisation des processus de vente pour augmenter les conversions',
                'Analyse prédictive pour identifier les meilleures opportunités',
                'Optimisation des prix et offres grâce à l\'IA'
            ],
            nextStep: 'Dans la communauté, découvrez comment l\'IA peut multiplier vos revenus.'
        },
        'Automatiser': {
            title: 'Stratégie d\'Automatisation Complète',
            description: 'Vous voulez libérer du temps en automatisant les tâches répétitives. Voici comment :',
            strategies: [
                'Identification et automatisation des tâches chronophages',
                'Création de workflows intelligents pour vos processus métier',
                'Mise en place d\'assistants IA pour les tâches administratives'
            ],
            nextStep: 'Rejoignez la communauté pour découvrir mes templates d\'automatisation prêts à l\'emploi.'
        },
        'Learner': {
            title: 'Parcours d\'Apprentissage IA',
            description: 'Vous débutez avec l\'IA et voulez apprendre. Voici votre parcours personnalisé :',
            strategies: [
                'Formation progressive aux outils IA les plus accessibles',
                'Projets pratiques pour appliquer immédiatement vos connaissances',
                'Accompagnement pour identifier votre niche d\'expertise IA'
            ],
            nextStep: 'La communauté est votre espace d\'apprentissage avec d\'autres passionnés comme vous.'
        }
    };

    return diagnoses[objective] || diagnoses['Learner'];
}

// Afficher la page de remerciement avec diagnostic
function showThankYouPage(leadData, diagnosis) {
    const modal = document.getElementById('joinModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <span class="close-button" onclick="closeJoinForm()">&times;</span>
        <h2>Merci ${leadData.firstName} !</h2>
        <div class="diagnosis-content">
            <h3>${diagnosis.title}</h3>
            <p>${diagnosis.description}</p>
            <ul class="diagnosis-strategies">
                ${diagnosis.strategies.map(strategy => `<li>${strategy}</li>`).join('')}
            </ul>
            <div class="next-step">
                <p><strong>Prochaine étape :</strong> ${diagnosis.nextStep}</p>
            </div>
            <div class="cta-buttons">
                <a href="https://chat.whatsapp.com/HdI1sWbPgrG8Q4O19OLfdr" target="_blank" class="btn btn-primary btn-large">
                    🚀 Rejoindre la Communauté WhatsApp
                </a>
                <button onclick="closeJoinForm()" class="btn btn-secondary" style="margin-top: 15px;">
                    Fermer
                </button>
            </div>
        </div>
    `;
}

// Charger le nombre de membres depuis le localStorage
function loadMemberCount() {
    const storedLeads = localStorage.getItem('iaflow_leads');
    if (storedLeads) {
        const leads = JSON.parse(storedLeads);
        memberCount = leads.length;
    }
    updateMemberCountDisplay();
}

// Mettre à jour le compteur de membres
function updateMemberCount() {
    memberCount++;
    updateMemberCountDisplay();
}

// Mettre à jour l'affichage du compteur de membres
function updateMemberCountDisplay() {
    const memberCountElement = document.getElementById('member-count');
    if (memberCountElement) {
        memberCountElement.textContent = memberCount;
    }
}

// Fonction pour exporter les leads (pour l'administrateur)
function exportLeads() {
    const storedLeads = localStorage.getItem('iaflow_leads');
    if (storedLeads) {
        const leads = JSON.parse(storedLeads);
        const dataStr = JSON.stringify(leads, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `iaflow_leads_${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    } else {
        alert('Aucun lead à exporter.');
    }
}

// Fonction pour vider les leads (pour les tests)
function clearLeads() {
    if (confirm('Êtes-vous sûr de vouloir supprimer tous les leads ?')) {
        localStorage.removeItem('iaflow_leads');
        memberCount = 0;
        updateMemberCountDisplay();
        console.log('Tous les leads ont été supprimés.');
    }
}

// Fonctions utilitaires pour le développement
window.iaflowAdmin = {
    exportLeads: exportLeads,
    clearLeads: clearLeads,
    viewLeads: function() {
        const storedLeads = localStorage.getItem('iaflow_leads');
        if (storedLeads) {
            console.table(JSON.parse(storedLeads));
        } else {
            console.log('Aucun lead enregistré.');
        }
    }
};

// CSS supplémentaire pour la page de diagnostic
const additionalCSS = `
<style>
.diagnosis-content {
    text-align: left;
    margin-top: 20px;
}

.diagnosis-content h3 {
    color: #9F7AEA;
    margin-bottom: 15px;
    font-size: 1.5rem;
}

.diagnosis-strategies {
    list-style: none;
    padding: 0;
    margin: 20px 0;
}

.diagnosis-strategies li {
    background: rgba(159, 122, 234, 0.1);
    padding: 12px 15px;
    margin-bottom: 8px;
    border-radius: 8px;
    border-left: 3px solid #FF4D6D;
    font-size: 0.95rem;
}

.next-step {
    background: rgba(255, 77, 109, 0.1);
    padding: 15px;
    border-radius: 10px;
    margin: 20px 0;
    border-left: 4px solid #FF4D6D;
}

.cta-buttons {
    text-align: center;
    margin-top: 25px;
}

.btn-secondary {
    background: transparent;
    color: #9F7AEA;
    border: 2px solid #9F7AEA;
}

.btn-secondary:hover {
    background: #9F7AEA;
    color: #FFFFFF;
}
</style>
`;

// Injecter le CSS supplémentaire
document.head.insertAdjacentHTML('beforeend', additionalCSS);

