# Formation Programmation Python — Supports de cours (7 modules)

---

## Module 1 — Découverte de Python

**Objectifs**
- Installer et ouvrir Python, exécuter un premier programme
- Lire un message d'erreur sans paniquer

**Contenu de la séance**
- Qu'est-ce qu'un programme ? Un langage ? Pourquoi Python ?
- Installation (python.org) ; l'éditeur (VS Code ou IDLE) ; la console
- `print("...")` — afficher du texte ; exécuter un script (F5 / Run)
- Anatomie d'une erreur : `SyntaxError`, `NameError` — lire la **dernière ligne** d'abord

**Activité pratique en séance**
- Écrire et exécuter `print("Bonjour Bamako !")`
- Provoquer volontairement 2 erreurs et les corriger

**Exercice de fin de module**
1. Créez `presentation.py` qui affiche 3 lignes : votre nom, votre quartier, votre objectif dans la formation.
2. Ajoutez une ligne qui provoque une erreur volontaire (texte sans guillemets), exécutez, **copiez le message d'erreur** et expliquez-le en une phrase dans un commentaire (`# ...`).
3. Corrigez et vérifiez que tout s'affiche.

**Corrigé / indicateurs de réussite**
- Le script s'exécute sans erreur finale ; les 3 lignes s'affichent
- L'apprenant reformule l'erreur avec ses mots (« il manquait les guillemets »)

---

## Module 2 — Variables et types

**Objectifs**
- Stocker des données dans des variables
- Convertir et afficher des informations saisies par l'utilisateur

**Contenu de la séance**
- Variable = boîte étiquetée ; `nom = "Aïcha"` ; bien nommer ses variables
- Types : `str`, `int`, `float`, `bool`
- `input()` renvoie toujours du texte → `int()`, `float()`
- f-strings : `print(f"Total : {total} FCFA")`

**Activité pratique en séance**
- « Fiche d'étudiant » : demander nom, âge, filière et tout afficher
- Calculer l'âge dans 5 ans à partir de l'année de naissance

**Exercice de fin de module**
Créez `conversion_fcfa.py` :
1. Demandez un montant en euros (`input`).
2. Convertissez en FCFA (taux fixé dans une constante `TAUX = 655.957`).
3. Affichez `X euros = Y FCFA` (f-string, 2 décimales).
4. Bonus : conversion inverse FCFA → euros.

**Corrigé / indicateurs de réussite**
- `float()` appliqué au `input`
- Le taux est une **variable**, pas un nombre collé dans le calcul

---

## Module 3 — Conditions (if / else)

**Objectifs**
- Faire prendre des décisions au programme
- Combiner des conditions

**Contenu de la séance**
- `if / elif / else` ; l'indentation structure le code (4 espaces)
- Comparaisons : `==`, `!=`, `<`, `>`, `<=`, `>=`
- `and`, `or`, `not`
- Piège : `=` (affectation) vs `==` (comparaison)

**Activité pratique en séance**
- Programme « mention » : note → Exc./Très bien/Bien/Passable/Insuffisant
- Vérificateur de mot de passe : longueur minimum 8

**Exercice de fin de module**
Créez `tarif-bus.py` :
1. Demandez l'âge du passager et s'il est étudiant (oui/non).
2. Tarif : gratuit si moins de 5 ans ; 100 FCFA si étudiant OU moins de 18 ans ; 300 FCFA sinon.
3. Affichez le tarif avec une phrase complète.
4. Testez 4 cas (5 ans, 12 ans étudiant, 25 ans non étudiant, 4 ans) et collez les résultats en commentaires.

**Corrigé / indicateurs de réussite**
- 4 branches minimum ; les 4 tests sont montrés
- Le « oui/non » géré en minuscules/majuscules (`.lower()`)

---

## Module 4 — Boucles

**Objectifs**
- Répéter des actions sans répéter du code
- Construire un premier jeu interactif

**Contenu de la séance**
- `for i in range(...)` : nombre de répétitions connu
- `while` : répéter tant que la condition est vraie ; éviter les boucles infinies
- `break` et `continue`
- Compteurs et cumuls (total, moyenne) dans une boucle

**Activité pratique en séance**
- Tables de multiplication ; cumul des notes d'une classe
- Jeu « devine le nombre » (version guidée)

**Exercice de fin de module**
Créez `jeu-devine.py` :
1. Le programme choisit un nombre secret entre 1 et 50 (`random.randint`).
2. Le joueur propose des nombres ; le programme répond « plus grand » / « plus petit ».
3. Trouvé : « Bravo ! Trouvé en N essais. »
4. Bonus : proposer de rejouer.

**Corrigé / indicateurs de réussite**
- Condition de sortie correcte (pas de boucle infinie)
- Compteur d'essais exact ; messages clairs

---

## Module 5 — Listes

**Objectifs**
- Gérer plusieurs données dans une seule variable
- Parcourir et transformer une liste

**Contenu de la séance**
- Créer une liste, index (`notes[0]`), `len()`
- `append()`, `remove()`, `insert()`
- Parcours : `for note in notes:` ; `enumerate()`
- `sum()`, `min()`, `max()`, `sorted()`
- Construire une liste depuis plusieurs `input()`

**Activité pratique en séance**
- Gestionnaire de courses : ajouter, afficher, retirer
- Statistiques de notes (moyenne, min, max, tri)

**Exercice de fin de module**
Créez `carnet-notes.py` :
1. Demandez combien de notes saisir, puis saisissez-les dans une liste.
2. Affichez toutes les notes, la moyenne, la meilleure, la moins bonne.
3. Comptez les notes au-dessus de la moyenne.
4. Bonus : supprimer une note et réafficher les stats.

**Corrigé / indicateurs de réussite**
- Moyenne avec `sum()/len()` (pas d'addition manuelle)
- Le comptage se fait **après** le calcul de la moyenne

---

## Module 6 — Fonctions

**Objectifs**
- Découper un programme en blocs réutilisables
- Écrire du code lisible et testable

**Contenu de la séance**
- `def nom(parametres):` ; `return` vs `print`
- Paramètres, valeurs par défaut ; variables locales/globales
- Docstring ; appeler une fonction plusieurs fois avec des données différentes
- Refactoriser les modules précédents en fonctions

**Activité pratique en séance**
- `saluer(nom)`, `moyenne(liste)`, `tarif_bus(age, etudiant)` (reprise du Module 3)
- Réorganiser `jeu-devine` en fonctions

**Exercice de fin de module**
Créez `calculatrice-fcfa.py` avec **4 fonctions** minimum :
1. `saisir_montant()` — demande et retourne un nombre valide (re-demande en cas d'erreur, `try/except`).
2. `convertir(montant, taux)` — retourne le résultat.
3. `afficher_ticket(montants)` — reçoit une liste et affiche chaque montant + le total.
4. Programme principal : 3 montants, conversion (taux en constante), affichage du ticket.

**Corrigé / indicateurs de réussite**
- Chaque fonction fait **une** chose ; `return` dans `convertir` (pas de `print`)
- Programme principal court et lisible

---

## Module 7 — Projet final

**Objectifs**
- Concevoir et réaliser un programme complet de A à Z
- Présenter et défendre son code

**Contenu de la séance**
- Méthode : cahier des charges → étapes → fonctions → tests
- Rappel des briques : variables, conditions, boucles, listes, fonctions
- Idées : quiz de culture générale, gestionnaire de tâches, calculateur de notes avec mentions, convertisseur universel, jeu de cartes

**Activité pratique en séance**
- Choisir le projet, écrire le cahier des charges (5 fonctionnalités minimum), commencer le squelette

**Projet final (à rendre et présenter)**
1. Un programme avec **au moins 3 fonctions**, des conditions, des boucles et une liste.
2. Un `README` de 5 lignes : à quoi sert le programme, comment le lancer.
3. Présentation de 5 minutes : démonstration + explication du code.
4. 3 questions « pourquoi ce choix ? » posées par le formateur — l'apprenant défend son code.

**Corrigé / indicateurs de réussite**
- Le programme tourne sans erreur ; chaque fonctionnalité annoncée fonctionne
- Noms clairs, fonctions courtes, code lisible
- L'apprenant explique son code sans le lire mot à mot
