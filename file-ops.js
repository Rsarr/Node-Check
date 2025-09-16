// file-ops.js
const fs = require('fs');

// Créer le fchier welcome.txt avec une ligne "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node');

// Lire les données de hello.txt et les afficher dans la console
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err);
    return;
  }
  console.log("Contenu de hello.txt :", data);
});

