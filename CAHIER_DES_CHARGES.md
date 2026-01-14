# Cahier des Charges - E-Shop React

## 1. Présentation du Projet

### 1.1 Contexte
E-Shop est une application web de commerce électronique développée en React. Ce projet a pour objectif de créer une boutique en ligne moderne, responsive et intuitive permettant aux utilisateurs de parcourir et acheter des produits.

### 1.2 Objectifs
- Fournir une interface utilisateur moderne et attrayante
- Permettre la navigation et la consultation de produits
- Offrir un système de filtrage par catégories
- Proposer une expérience responsive sur tous les appareils

---

## 2. Spécifications Fonctionnelles

### 2.1 Navigation et En-tête
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Logo | Affichage du logo "E-Shop" avec icône panier | ✅ Implémenté |
| Menu navigation | Liens vers Accueil, Produits, Contact | ✅ Implémenté |
| Recherche | Bouton de recherche de produits | ⏳ Interface uniquement |
| Compte utilisateur | Accès au compte client | ⏳ Interface uniquement |
| Panier | Icône panier avec compteur d'articles | ⏳ Interface uniquement |

### 2.2 Section Hero (Bannière)
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Titre promotionnel | Affichage du titre de l'offre | ✅ Implémenté |
| Sous-titre | Description de la promotion | ✅ Implémenté |
| Bouton CTA | Bouton d'appel à l'action | ✅ Implémenté |

### 2.3 Catalogue Produits
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Grille de produits | Affichage en grille responsive | ✅ Implémenté |
| Carte produit | Image, titre, description, prix | ✅ Implémenté |
| Badges | Nouveau, Promo, Best-seller | ✅ Implémenté |
| Bouton "Ajouter au panier" | Action d'ajout au panier | ⏳ Interface uniquement |

### 2.4 Barre Latérale (Sidebar)
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Liste des catégories | 6 catégories avec icônes | ✅ Implémenté |
| Compteur produits | Nombre de produits par catégorie | ✅ Implémenté |
| État actif | Indication visuelle de la catégorie sélectionnée | ✅ Implémenté |
| Filtrage | Filtrer les produits par catégorie | ⏳ À implémenter |

### 2.5 Newsletter
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Formulaire email | Champ de saisie email | ✅ Implémenté |
| Bouton inscription | Soumission du formulaire | ⏳ Interface uniquement |
| Message confidentialité | Assurance sur les données | ✅ Implémenté |

### 2.6 Pied de Page (Footer)
| Fonctionnalité | Description | Statut |
|----------------|-------------|--------|
| Section À propos | Présentation de l'entreprise | ✅ Implémenté |
| Informations contact | Email et téléphone | ✅ Implémenté |
| Réseaux sociaux | Liens Facebook, Instagram, Twitter | ✅ Implémenté |
| Copyright | Mention légale | ✅ Implémenté |

---

## 3. Spécifications Techniques

### 3.1 Stack Technologique
| Technologie | Version | Utilisation |
|-------------|---------|-------------|
| React | 19.2.0 | Framework frontend |
| Vite | 7.2.4 | Outil de build |
| CSS Modules | - | Styles scopés |
| ESLint | 9.39.1 | Qualité du code |

### 3.2 Architecture des Composants

```
src/
├── components/
│   ├── header/         # Navigation principale
│   ├── hero/           # Bannière promotionnelle
│   ├── productCard/    # Carte produit individuelle
│   ├── sidebar/        # Filtres par catégorie
│   ├── categoryCard/   # Élément de catégorie
│   ├── badge/          # Badges produits
│   ├── newsLetter/     # Section inscription newsletter
│   └── footer/         # Pied de page
├── assets/             # Ressources statiques
├── App.jsx             # Composant principal
└── main.jsx            # Point d'entrée
```

### 3.3 Modèles de Données

#### Produit
```javascript
{
  id: number,           // Identifiant unique
  title: string,        // Nom du produit
  description: string,  // Description courte
  price: number,        // Prix en euros
  image: string,        // URL de l'image
  category: string      // Catégorie du produit
}
```

#### Catégorie
```javascript
{
  id: number,           // Identifiant unique
  name: string,         // Nom de la catégorie
  icon: string,         // Icône emoji
  count: number,        // Nombre de produits
  isActive: boolean     // État de sélection
}
```

---

## 4. Design et Interface Utilisateur

### 4.1 Charte Graphique

#### Palette de Couleurs
| Élément | Couleur | Code Hex |
|---------|---------|----------|
| Header/Footer | Bleu foncé | #2c3e50 |
| Accent primaire | Bleu | #3498db |
| Succès | Vert | #27ae60 |
| Dégradé Hero | Violet | #667eea → #764ba2 |
| Fond page | Gris clair | #f5f5f5 |

#### Typographie
- Police principale : "Segoe UI", Tahoma, Geneva, Verdana, sans-serif
- Tailles : 0.8rem - 2.5rem selon les éléments

### 4.2 Responsive Design
| Breakpoint | Comportement |
|------------|--------------|
| > 768px | Affichage complet avec sidebar |
| ≤ 768px | Sidebar masquée, grille en colonne unique |

---

## 5. Catégories de Produits

| ID | Catégorie | Icône | Produits |
|----|-----------|-------|----------|
| 1 | Électronique | 📱 | 42 |
| 2 | Vêtements | 👕 | 38 |
| 3 | Maison | 🏠 | 25 |
| 4 | Sports | ⚽ | 31 |
| 5 | Livres | 📚 | 67 |
| 6 | Jouets | 🎮 | 19 |

---

## 6. Évolutions Futures

### 6.1 Phase 2 - Fonctionnalités Panier
- [ ] Gestion d'état global (Context API ou Redux)
- [ ] Ajout/suppression de produits au panier
- [ ] Mise à jour du compteur panier
- [ ] Page panier détaillée

### 6.2 Phase 3 - Filtrage et Recherche
- [ ] Filtrage par catégorie fonctionnel
- [ ] Barre de recherche opérationnelle
- [ ] Tri par prix/popularité

### 6.3 Phase 4 - Backend et API
- [ ] Intégration API REST
- [ ] Base de données produits
- [ ] Authentification utilisateur
- [ ] Gestion des commandes

### 6.4 Phase 5 - Améliorations UX
- [ ] Pages de détail produit
- [ ] Processus de checkout
- [ ] Avis et notes produits
- [ ] Wishlist

---

## 7. Contraintes et Prérequis

### 7.1 Environnement de Développement
- Node.js (version LTS recommandée)
- npm ou yarn
- Navigateur moderne (Chrome, Firefox, Edge, Safari)

### 7.2 Compatibilité Navigateurs
- Chrome (dernières 2 versions)
- Firefox (dernières 2 versions)
- Safari (dernières 2 versions)
- Edge (dernières 2 versions)

---

## 8. Livrables

1. **Code source** - Repository Git avec historique complet
2. **Documentation** - README.md avec instructions d'installation
3. **Composants React** - Architecture modulaire et réutilisable
4. **Styles CSS** - Design responsive avec CSS Modules

---

*Document créé le : Janvier 2026*
*Version : 1.0*
