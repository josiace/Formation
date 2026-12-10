# Formation Sketchware — Supports de cours (6 modules)

Outil : **Sketchware** (app Android). Tout se fait depuis le smartphone — aucun ordinateur requis.

---

## Module 1 — Découverte de Sketchware

**Objectifs**
- Installer Sketchware, créer un projet, comprendre l'interface
- Compiler et installer sa première application

**Contenu de la séance**
- Sketchware : programmation par blocs directement sur Android ; ce qu'on peut créer
- Interface : vue Design (glisser-déposer), vue Logique (blocs), palette de composants
- Créer un projet ; propriétés de l'écran (titre, couleur, orientation)
- Compiler (Run) et installer son APK sur son propre téléphone

**Activité pratique en séance**
- Projet `Bonjour` : un texte + un bouton qui change le texte au clic
- Compiler et installer — l'app apparaît dans le menu du téléphone

**Exercice de fin de module**
1. Créez une app « Carte de visite » : votre nom, votre quartier, votre ambition (3 textes stylés).
2. Un bouton « Changer de couleur » fait varier la couleur de fond à chaque clic (3 couleurs).
3. Compilez en APK et envoyez une capture d'écran à votre formateur.

**Corrigé / indicateurs de réussite**
- APK installé (pas seulement l'aperçu dans Sketchware)
- Le clic déclenche bien un bloc d'événement ; couleurs qui changent

---

## Module 2 — Interfaces : boutons, textes et images

**Objectifs**
- Construire une interface claire et utilisable
- Organiser l'écran avec des dispositions linéaires

**Contenu de la séance**
- Composants : `TextView`, `EditText`, `Button`, `ImageView`, `CheckBox`
- Linear (vertical/horizontal) : organiser les éléments ; marges et padding
- Propriétés : taille du texte, couleurs, image de fond
- UX de base : boutons assez grands, contrastes lisibles

**Activité pratique en séance**
- Reproduire l'écran de connexion d'une app connue (nom + 2 champs + bouton)

**Exercice de fin de module**
Créez l'écran d'inscription d'une app de tontine (épargne partagée) :
1. Titre de l'app en haut.
2. 3 champs : nom complet, téléphone, montant mensuel (FCFA).
3. Bouton « Rejoindre la tontine ».
4. Au clic : les 3 infos saisies s'affichent en résumé en bas (texte de confirmation).

**Corrigé / indicateurs de réussite**
- Les 3 champs récupèrent le texte saisi (bloc `getText`)
- Résumé complet et lisible ; champs assez grands sur petit écran

---

## Module 3 — Logique : variables, conditions, événements

**Objectifs**
- Programmer la logique de l'app avec les blocs Sketchware
- Utiliser conditions et variables dans une app réelle

**Contenu de la séance**
- Blocs d'événements (`onClick`, `onCreate`) ; blocs de contrôle (if/else, repeat)
- Variables : créer, affecter, incrémenter
- Comparaisons et opérateurs logiques ; bloc `Toast` (messages)
- Convertir du texte en nombre (`to number`) — piège classique

**Activité pratique en séance**
- App « Compteur d'invités » : +1/-1, remise à zéro, message si on descend sous 0

**Exercice de fin de module**
Créez `CalculateurTontine` :
1. L'utilisateur saisit sa part mensuelle et le nombre de mois.
2. Un bouton calcule : total = part × mois.
3. Si le total dépasse 100 000 FCFA : « Bravo, objectif atteint ! » sinon « Continuez ! ».
4. Testez avec 2 cas (en dessous / au-dessus du seuil).

**Corrigé / indicateurs de réussite**
- Conversion texte → nombre faite avant le calcul
- Les 2 branches du `if` sont testées et affichées

---

## Module 4 — Listes et applications interactives

**Objectifs**
- Gérer des collections de données
- Créer des apps de type liste (quiz, gestionnaires)

**Contenu de la séance**
- Blocs de listes : créer, ajouter, supprimer, taille, élément à l'index i
- `ListView` : afficher une liste ; événement de clic sur un élément
- Boucles (`repeat`) pour parcourir une liste
- Aléatoire (`random`) : piocher un élément — base des quiz

**Activité pratique en séance**
- App « Liste de courses » : ajouter, afficher, supprimer un article

**Exercice de fin de module**
Créez `QuizCultureML` :
1. Une liste de questions + une liste de réponses (au moins 5 paires sur le Mali).
2. L'app affiche une question au hasard ; l'utilisateur répond via un champ.
3. Bonne/mauvaise réponse : message + score incrémenté.
4. Bouton « Question suivante » ; score final affiché après 5 questions.

**Corrigé / indicateurs de réussite**
- Question ET réponse correspondante prises au même index
- Score exact ; la même question ne revient pas deux fois de suite

---

## Module 5 — Stocker des données

**Objectifs**
- Enregistrer des données qui survivent à la fermeture de l'app
- Comprendre les bases des données synchronisées (aperçu)

**Contenu de la séance**
- Le problème : sans stockage, tout disparaît à la fermeture
- Shared Preferences : enregistrer (`Save`), relire (`Load`) au démarrage
- Stocker une liste ; charger au lancement (`onCreate`)
- Aperçu Firebase : des données partagées entre plusieurs téléphones (démo du formateur)

**Activité pratique en séance**
- Ajouter la persistance à « Liste de courses » : la liste réapparaît au démarrage

**Exercice de fin de module**
Créez `CarnetDepenses` :
1. Saisir une dépense (libellé + montant) → ajoutée à la liste enregistrée.
2. Au démarrage, toutes les dépenses précédentes réapparaissent.
3. Label affichant le total en FCFA, recalculé à chaque ajout.
4. Bonus : bouton « Tout effacer » avec confirmation.

**Corrigé / indicateurs de réussite**
- Fermer puis rouvrir : les données sont là
- Total recalculé après chaque ajout

---

## Module 6 — Projet final et publication

**Objectifs**
- Concevoir une app complète de A à Z
- Générer un APK propre et le partager

**Contenu de la séance**
- Méthode : idée → cahier des charges (5 fonctionnalités) → écrans → logique → tests
- Soigner la publication : nom de l'app, icône, splash screen, couleur
- Générer l'APK ; partager par WhatsApp ; présenter son travail

**Projet final (à rendre et présenter)**
1. Une app complète : **2 écrans minimum**, données persistantes, au moins une liste ou un calcul.
2. Idées : gestionnaire de dépenses, suivi de tontine, carnet de cours, quiz éducatif local, rappels quotidiens.
3. APK installé sur le téléphone du formateur.
4. Présentation de 10 minutes : problème visé, démonstration, logique expliquée.

**Corrigé / indicateurs de réussite**
- L'app répond au cahier des charges sans crash sur les cas normaux
- Données persistantes ; navigation fluide
- Nom et icône personnalisés (pas les valeurs par défaut)
