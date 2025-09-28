// Script Google Apps Script pour connecter le formulaire à Google Sheets
// Ce script doit être déployé sur Google Apps Script et configuré comme Web App

function doPost(e) {
  try {
    // ID de votre Google Sheets (extrait de l'URL)
    const SHEET_ID = '18QTfmD5-Qk9XNl58NRsLy8CJaOoa-HYjpxZ6JvlUGsE';
    
    // Ouvrir la feuille de calcul
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Parser les données reçues
    const data = JSON.parse(e.postData.contents);
    
    // Vérifier si c'est la première ligne (ajouter les en-têtes)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Date/Heure',
        'Prénom',
        'Nom',
        'Email',
        'Téléphone',
        'Objectif/Besoin',
        'Source'
      ]);
    }
    
    // Ajouter les données
    sheet.appendRow([
      new Date(),
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.objective,
      data.source
    ]);
    
    // Retourner une réponse de succès
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Données enregistrées avec succès'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retourner une réponse d'erreur
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Erreur: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Fonction pour tester le script
function testScript() {
  const testData = {
    firstName: 'Test',
    lastName: 'Utilisateur',
    email: 'test@example.com',
    phone: '+225 0123456789',
    objective: 'Test d\'intégration',
    source: 'Test'
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(mockEvent);
  console.log(result.getContent());
}

