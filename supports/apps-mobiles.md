# Formation Création d'applications mobiles — Supports de cours (8 modules)

Outils : **MIT App Inventor** (navigateur + compte Google), smartphone Android avec l'app « MIT AI2 Companion ».

---

## Module 1 — Découverte du développement mobile

**Objectifs**
- Comprendre le cycle de vie d'une application mobile
- Créer et tester sa première application

**Contenu de la séance**
- Applications natives vs web ; exemples d'apps du quotidien
- MIT App Inventor : Designer (interface) vs Blocks (logique)
- Connecter son smartphone : MIT AI2 Companion (même Wi-Fi) ou émulateur
- Structure d'un projet : Screen1, propriétés, test en direct

**Activité pratique en séance**
- Créer le projet `BonjourApp` : un bouton qui affiche « Salut Bamako ! »
- Tester immédiatement sur le smartphone via le Companion

**Exercice de fin de module**
1. Modifiez `BonjourApp` : le bouton change le texte de l'écran à chaque clic (3 messages différents qui tournent).
2. Ajoutez un second bouton qui change la couleur de fond de l'écran.
3. Faites une capture d'écran de votre app en fonctionnement.

**Corrigé / indicateurs de réussite**
- Composant `Button` relié à un bloc d'événement `Click`
- Un compteur (variable) ou des conditions font tourner les 3 messages

---

## Module 2 — Interfaces : designer une belle app

**Objectifs**
- Structurer l'écran avec des dispositions (layouts)
- Utiliser les propriétés pour rendre l'interface claire

**Contenu de la séance**
- Composants de base : `Label`, `Button`, `TextBox`, `Image`, `CheckBox`, `Switch`
- Dispositions : `HorizontalArrangement`, `VerticalArrangement`, `TableArrangement`
- Propriétés utiles : `TextColor`, `BackgroundColor`, `FontSize`, `Width/Height` (pourcentages !)
- Alignement et espacement ; une interface lisible vaut mieux qu'une interface chargée

**Activité pratique en séance**
- Reproduire l'écran d'une app de contact : photo, nom, 2 boutons (Appeler / Message)

**Exercice de fin de module**
Créez l'écran d'accueil d'une app de restaurant bamakois :
1. Logo ou image d'un plat (en haut, pleine largeur).
2. Nom du restaurant + slogan (tailles différentes).
3. 3 boutons empilés : « Voir le menu », « Commander », « Appeler ».
4. Chaque bouton, quand on clique, affiche un message différent en bas de l'écran.

**Corrigé / indicateurs de réussite**
- Largeurs en pourcentages (l'app s'adapte aux écrans)
- Hiérarchie visuelle claire : titre plus grand que le reste

---

## Module 3 — Logique par blocs : événements et conditions

**Objectifs**
- Programmer la logique de l'app avec des blocs
- Utiliser conditions et variables dans une app

**Contenu de la séance**
- Blocs d'événements (`when ... .Click`) ; ce qui déclenche une action
- Blocs de contrôle : `if/else`, comparaisons, `and/or` (transposés du papier)
- Variables : `initialize global ... to` ; incrementer un compteur
- Lecture d'un bloc : de gauche à droite, comme une phrase

**Activité pratique en séance**
- App « Compteur » : bouton +1, bouton -1, remise à zéro
- App « Quiz » à une question : bonne/mauvaise réponse avec message

**Exercice de fin de module**
Créez `MiniQuiz` (3 questions) :
1. Une question affichée, 2 boutons de réponse (vrai/faux ou A/B).
2. Bonne réponse → message vert « Correct ! », score +1 ; mauvaise → message rouge.
3. Un bouton « Question suivante » affiche la question suivante (variable d'index).
4. À la fin : affichez le score final sur 3.

**Corrigé / indicateurs de réussite**
- Variable d'index qui progresse correctement (pas de blocage à la question 2)
- Le score ne compte une bonne réponse qu'une seule fois par question

---

## Module 4 — Listes et répétitions

**Objectifs**
- Gérer des collections de données dans une app
- Créer des apps qui affichent du contenu variable

**Contenu de la séance**
- Blocs de listes : `create empty list`, `add items`, `select list item`
- Parcourir une liste ; taille d'une liste
- `ListView` : afficher une liste directement à l'écran
- Générer du contenu aléatoire (`random integer`) — bases du quiz qui varie

**Activité pratique en séance**
- App « Liste de courses » : ajouter un article via TextBox, l'afficher dans la ListView

**Exercice de fin de module**
Créez `GestionnaireTaches` :
1. Une TextBox + bouton « Ajouter » : la tâche apparaît dans la liste.
2. Un clic long (ou bouton) sur « Terminer » retire la première tâche terminée.
3. Un Label affiche en permanence le nombre de tâches restantes.
4. Bonus : bouton « Tout effacer » avec confirmation (`Notifier` + condition).

**Corrigé / indicateurs de réussite**
- La liste se met à jour à l'écran après chaque opération
- Le compteur de tâches est toujours exact

---

## Module 5 — Multimédia et capteurs

**Objectifs**
- Utiliser caméra, sons et capteurs dans une app
- Enrichir l'expérience utilisateur

**Contenu de la séance**
- Composants `Camera`, `Player`, `Sound`, `TextToSpeech`
- Prendre une photo et l'afficher ; jouer un son au clic
- `TextToSpeech` : faire parler l'app (français)
- Capteur d'orientation (`OrientationSensor`) : détecter le mouvement du téléphone

**Activité pratique en séance**
- App « Photo-profil » : prendre une photo qui devient l'image de profil de l'écran
- App qui prononce le texte saisi par l'utilisateur

**Exercice de fin de module**
Créez `BoiteAVoice` :
1. L'utilisateur saisit un texte ; un bouton le fait prononcer par le téléphone.
2. Un bouton prend une photo et l'affiche.
3. Bonus : la couleur d'arrière-plan change selon l'orientation du téléphone (paysage/portrait).

**Corrigé / indicateurs de réussite**
- Photo prise ET affichée dans le composant `Image`
- Voix audible et lisible (texte nettoyé des caractères spéciaux)

---

## Module 6 — Données : TinyDB

**Objectifs**
- Enregistrer des données qui survivent à la fermeture de l'app
- Construire des apps utiles au quotidien

**Contenu de la séance**
- Le problème : tout disparaît quand on ferme l'app
- TinyDB : `StoreValue` (enregistrer), `GetValue` (relire, avec valeur par défaut)
- Enregistrer au bon moment (quand on modifie) et charger au démarrage (`Screen1.Initialize`)
- Mini-liste persistante : recharger la liste au démarrage

**Activité pratique en séance**
- Ajouter la persistance à `GestionnaireTaches` du Module 4

**Exercice de fin de module**
Créez `CarnetDepenses` :
1. Saisir une dépense (montant + libellé) → enregistrée dans TinyDB.
2. Au démarrage, toutes les dépenses déjà saisies réapparaissent.
3. Un Label affiche le total des dépenses en FCFA.
4. Bonus : bouton pour effacer tout l'historique.

**Corrigé / indicateurs de réussite**
- Fermer puis rouvrir l'app : les données sont toujours là
- Total recalculé à chaque ajout (pas seulement au démarrage)

---

## Module 7 — Publier son application

**Objectifs**
- Générer un APK installable et partageable
- Comprendre le chemin vers le Play Store

**Contenu de la séance**
- `Build > Android App (.apk)` : compilation, téléchargement, installation (autoriser sources inconnues)
- Partager l'APK par WhatsApp / Bluetooth
- icône et nom de l'app (`Screen1.Icon`, `AppName`) ; soigner sa publication
- Le Play Store : compte développeur, exigences — aperçu (pour la culture)

**Activité pratique en séance**
- Compiler le projet de son choix et l'installer sur son propre téléphone
- Choisir un nom et une icône propres

**Exercice de fin de module**
1. Choisissez votre meilleure app des modules 1–6.
2. Donnez-lui un nom sérieux, une icône, et compilez l'APK final.
3. Installez-la sur votre téléphone et sur celui d'un proche.
4. Rédigez 5 lignes de « description d'app » comme si vous la publiiez.

**Corrigé / indicateurs de réussite**
- APK installé et fonctionnel sur un vrai téléphone (pas seulement le Companion)
- Nom et icône définis (pas « Screen1 » par défaut)

---

## Module 8 — Ouverture Flutter et projet final

**Objectifs**
- Découvrir le code réel (Flutter) au-delà des blocs
- Réaliser un projet complet et le présenter

**Contenu de la séance**
- Ce qu'est Flutter (Dart) ; pourquoi les pros l'utilisent ; similitudes avec les blocs (widgets = composants)
- Lecture guidée d'un petit code Flutter : un bouton, un texte
- Méthode de projet : cahier des charges → écrans → logique → tests

**Projet final (à rendre et présenter)**
1. Une application App Inventor **complète** (2 écrans minimum, données persistantes, au moins une fonctionnalité multimédia ou capteur).
2. Exemples : gestionnaire de dépenses personnelles, carnet de santé familiale, app de location de matériel, quiz éducatif.
3. APK installé sur le téléphone du formateur.
4. Présentation de 10 minutes : problème visé, démo, ce que vous apprendriez pour aller plus loin (Flutter).

**Corrigé / indicateurs de réussite**
- L'app répond au cahier des charges sans crash sur les cas normaux
- Les données persistent ; navigation entre écrans fluide
- L'apprenant explique sa logique bloc par bloc
