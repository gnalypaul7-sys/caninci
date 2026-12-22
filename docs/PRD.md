# PRD – CaninCI

## Objectif
Moderniser la vente d'aliments et accessoires canins en Côte d'Ivoire en connectant les vendeurs avec les clients via un catalogue en ligne.

## Utilisateurs finaux

### Vendeurs (éleveurs, animaleries)
- **Problème** : Peinent à toucher une clientèle au-delà de leur quartier, manquent de visibilité en ligne
- **Gain** : Présenter leurs produits à une large audience nationale, gérer leur catalogue facilement

### Clients (particuliers propriétaires de chiens)
- **Problème** : Manquent d'informations détaillées sur les aliments et accessoires avant d'acheter, difficile de comparer
- **Gain** : Consulter les produits en ligne, voir les prix et caractéristiques, contacter directement le vendeur

## Fonctionnalités V1 (2 maximum)

1. **Catalogue de produits**
   - Les vendeurs peuvent créer un compte et ajouter/modifier leurs produits (photo, nom, description, prix)
   - Les clients peuvent parcourir le catalogue sans compte
   - Recherche et filtre basique

2. **Contact vendeur**
   - Bouton "Contacter" sur chaque produit qui ouvre WhatsApp ou appelle directement le vendeur
   - Pas de système de messagerie intégré

## Hors cadre (repoussé à V2+)

1. **Chat en temps réel** entre clients et vendeurs
   - Remplacé par contact direct WhatsApp/téléphone en V1
2. **Commande et paiement en ligne**
   - Pas de transaction financière dans l'app V1
   - La vente est finalisée hors ligne
3. **Système de livraison intégré**
   - Géré directement entre vendeur et client
4. **Application mobile native** (iOS/Android)
   - Version web responsive d'abord
5. **Programme de fidélité / avis clients**
   - Non essentiel pour valider le concept

## V2 (après mise en ligne)

- Chat intégré entre clients et vendeurs
- Système de commande avec panier
- Paiement mobile (Wave, Orange Money)
- Géolocalisation des vendeurs
- Application mobile native
- Système d'avis et notes

## Niveau d'ambition

- **Usage** : Catalogue public en ligne, gestion produits pour vendeurs authentifiés
- **Utilisateurs année 1** : 100 à 1 000 utilisateurs
- **Gravité perte de données** : Ennuyeux mais gérable (quelques heures pour tout recréer)

## Stack

| Couche | Technologie | Coût/mois |
|-----------|-------------|-----------|
| **Front** | HTML/CSS/JavaScript pur (responsive) | 0fr |
| **Auth + Base de données** | Supabase (PostgreSQL + Auth) | 0fr (offre gratuite) |
| **Hébergement** | Netlify | 0fr (offre gratuite) |
| **Total** | | **0fr/mois** |

## Design

- **Style** : Moderne, chaleureux, adapté au marché ivoirien
- **Plateformes** : Responsive (mobile-first, tablet, desktop)
- **Couleurs** : Palette chaleureuse (tons terre, orange/ambre pour l'énergie)
- **Langue** : Français (interface principale)
