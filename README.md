# 🚀 ProjetHub

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

Une application web moderne pour la gestion des collaborateurs et de leurs tâches, développée dans le cadre d'un projet académique.

## 📸 Aperçu

![Page d'accueil](assets/images/home-projetHub.png)

## 🚀 Installation et démarrage rapide

### Prérequis
- [Node.js](https://nodejs.org/) (version 14+ recommandée)
- Un navigateur web moderne

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/projetHub-E1.git

# Naviguer dans le dossier
cd projetHub-E1

# Installer http-server globalement (si pas déjà fait)
npm install -g http-server
```

### Lancement

```bash
# Démarrer le serveur de développement
http-server

# Le projet sera accessible sur http://localhost:8080
```

### Alternative sans installation

Si vous préférez ne pas installer http-server :

```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (npx)
npx http-server
```

## ✨ Fonctionnalités

### 👥 Gestion des collaborateurs
- ✅ Affichage de la liste des collaborateurs
- 🔍 Recherche avancée (nom, email, entreprise)
- 📊 Tri intelligent (nom, tâches complétées)
- 📱 Interface responsive

| ![Page utilisateur](assets/images/user-projetHub.png) |
|:--:|
| *Interface utilisateur détaillée* |

### 📝 Gestion des tâches
- ➕ Création de nouvelles tâches
- 🎯 Système de priorités (Faible, Moyenne, Élevée, Urgente)
- ✔️ Suivi du statut (En cours/Terminé)
- 📋 Interface intuitive de gestion

| ![Nouvelle tâche](assets/images/new-task.png) | ![Tâche complétée](assets/images/task-sucess.png) |
|:--:|:--:|
| *Création de tâche* | *Tâche terminée* |

## 🏗️ Architecture du projet

```
projetHub-E1/
├── 📄 index.html              # Page principale (liste des collaborateurs)
├── 📄 user.html               # Page de détail d'un utilisateur
├── 📁 css/
│   ├── 🎨 style.css           # Styles principaux
│   └── 📱 responsive.css      # Styles responsifs
├── 📁 js/
│   ├── ⚡ main.js             # Script principal et logique UI
│   ├── 🌐 api.js              # Gestion des appels API (JSONPlaceholder)
│   └── 🔧 utils.js            # Fonctions utilitaires
└── 📁 assets/
    ├── 🖼️ images/             # Captures d'écran et images
    └── 📋 doc/                # Documentation du projet
```

## 🔧 Technologies utilisées

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) pour les données de test
- **Serveur de développement**: http-server (Node.js)
- **Design**: CSS Grid, Flexbox, Responsive Design
## 📄 Documentation

### 📋 Cahier des charges
Le projet répond aux spécifications académiques définies dans :
**[📄 Épreuves Certifiantes E1](assets/doc/EPREUVES-CERTIFIANTES-E1.pdf)**

**Contenu du document :**
- 🎯 Objectifs pédagogiques
- ⚙️ Fonctionnalités requises  
- 📊 Critères d'évaluation
- 🔧 Contraintes techniques

## 📱 Responsive Design

✅ **Breakpoints supportés :**
- 📱 Mobile : < 768px
- 📟 Tablette : 768px - 1024px  
- 🖥️ Desktop : > 1024px

## 📄 Licence

Ce projet est développé dans un cadre pédagogique.