# ProjetHub

Une application web simple pour la gestion des collaborateurs et de leurs tâches.

![Page d'accueil](assets/images/home-projetHub.png)

## 🚀 Comment lancer le projet

### Prérequis
- [Node.js](https://nodejs.org/) installé sur votre machine
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)

### Installation et lancement

1. **Extraire le fichier ZIP** dans un dossier de votre choix

2. **Ouvrir un terminal/invite de commande** dans le dossier du projet

3. **Installer le serveur HTTP** (une seule fois) :
   ```bash
   npm install -g http-server
   ```

4. **Lancer le serveur** :
   ```bash
   http-server
   ```

5. **Ouvrir le projet** dans votre navigateur à l'adresse indiquée (généralement `http://localhost:8080`)

## 📋 Fonctionnalités

### Gestion des collaborateurs
- Affichage de la liste des collaborateurs
- Recherche par nom, email ou entreprise
- Tri par nom ou nombre de tâches complétées

![Page utilisateur](assets/images/user-projetHub.png)

### Gestion des tâches
- Création de nouvelles tâches
- Suivi du statut des tâches (en cours/terminé)
- Définition des priorités

![Nouvelle tâche](assets/images/new-task.png)

![Tâche complétée](assets/images/task-sucess.png)

## 🛠️ Structure du projet

```
projetHub-E1/
├── index.html          # Page principale (liste des collaborateurs)
├── user.html           # Page de détail d'un utilisateur
├── css/
│   ├── style.css       # Styles principaux
│   └── responsive.css  # Styles responsifs
├── js/
│   ├── main.js         # Script principal
│   ├── api.js          # Gestion des appels API
│   └── utils.js        # Fonctions utilitaires
└── assets/
    └── images/         # Images du projet
```
## 📄 Documentation du projet

### Cahier des charges
Le projet a été développé selon les spécifications définies dans le document officiel :

📋 **[Épreuves Certifiantes E1](assets/doc/EPREUVES-CERTIFIANTES-E1.pdf)**

Ce document contient :
- Les objectifs pédagogiques du projet
- Les fonctionnalités attendues
- Les critères d'évaluation
- Les contraintes techniques

---
## 📱 Responsive Design

L'application est entièrement responsive et s'adapte aux différentes tailles d'écran (desktop, tablette, mobile).

*Développé avec HTML5, CSS3 et JavaScript ES6+*