# Supports de cours SETG-Tech

Base de travail pour créer les **supports électroniques (PDF) distribués à chaque séance**.

## Organisation

Un fichier par formation. Chaque module contient :
- **Objectifs** — ce que l'apprenant saura faire à la fin de la séance
- **Contenu de la séance** — les points clés à expliquer (avec exemples)
- **Activité pratique en séance** — manipulations guidées avec le formateur
- **Exercice de fin de module** — à rendre, corrigé à la séance suivante
- **Corrigé / indicateurs de réussite** — grille de correction

## Mode d'emploi

1. Avant chaque séance : relire le module, adapter les exemples au contexte local (Bamako).
2. Après la séance : exporter la fiche du module en PDF (VS Code → extension Markdown PDF, ou pandoc : `pandoc module.md -o module.pdf`).
3. Envoyer le PDF à l'apprenant (WhatsApp / email) **à la fin de la séance**.
4. Corriger l'exercice du module précédent en début de séance suivante.
5. Cocher la progression dans la fiche de suivi de l'apprenant.

## Rythme (toutes formations)

- 2 séances par semaine, 2h par séance, **en individuel**
- 1 séance = 1 module = 1 support PDF
- Exercice obligatoire à la fin de chaque module
- Premier cours gratuit = module 1

## Fichiers

| Formation | Fichier | Modules |
|---|---|---|
| Informatique de base | `informatique-base.md` | 6 |
| Programmation Python | `python.md` | 7 |
| Applications mobiles | `apps-mobiles.md` | 8 |
| Sketchware | `sketchware.md` | 6 |
| Montage vidéo | `montage-video.md` | 6 |
| Création graphique | `graphisme.md` | 6 |
