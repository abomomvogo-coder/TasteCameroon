# TasteCameroon — Application de Scrum

## Équipe et rôles

Ce projet a été réalisé en solo. Pour respecter le cadre Scrum exigé par le cours, Abomo Mvogo Thérèse Damaris a endossé les deux rôles suivants tout au long du projet :

| Rôle | Responsable | Responsabilités assumées |
|---|---|---|
| Product Owner | Abomo Mvogo Thérèse Damaris | Définition des user stories, priorisation du backlog, validation de chaque livrable par rapport aux exigences du cours |
| Scrum Master | Abomo Mvogo Thérèse Damaris | Planification des sprints, suivi de l'avancement, animation des rétrospectives, levée des blocages techniques |

## Product Backlog

Liste des user stories du projet, priorisées (Haute / Moyenne / Basse) et estimées en points (échelle Fibonacci simplifiée : 1, 2, 3, 5, 8).

| # | User Story | Priorité | Points |
|---|---|---|---|
| 1 | En tant qu'utilisateur, je veux voir une liste de plats camerounais par région pour découvrir la cuisine locale | Haute | 5 |
| 2 | En tant qu'utilisateur, je veux rechercher un plat par nom ou ingrédient | Haute | 3 |
| 3 | En tant qu'utilisateur, je veux créer un compte et me connecter pour sauvegarder mes plats favoris | Haute | 5 |
| 4 | En tant qu'utilisateur connecté, je veux ajouter/retirer des plats de mes favoris | Moyenne | 3 |
| 5 | En tant que développeuse, je veux conteneuriser chaque service avec Docker pour un déploiement cohérent | Haute | 5 |
| 6 | En tant que développeuse, je veux orchestrer les services avec Kubernetes pour la scalabilité | Haute | 8 |
| 7 | En tant que développeuse, je veux un pipeline CI/CD Jenkins pour automatiser build/test/déploiement | Haute | 5 |
| 8 | En tant que développeuse, je veux superviser l'état du système avec Prometheus/Grafana | Moyenne | 3 |
| 9 | En tant que développeuse, je veux automatiser la configuration de l'infrastructure avec Ansible | Moyenne | 3 |
| 10 | En tant que développeuse, je veux des tests automatisés pour garantir la fiabilité du code | Haute | 5 |
| 11 | En tant que développeuse, je veux une documentation complète (README, API, guide utilisateur) | Moyenne | 3 |
| 12 | En tant qu'évaluateur, je veux un document d'architecture avec diagrammes pour comprendre les choix techniques | Haute | 5 |

## Sprints

Le projet a été découpé en 3 sprints d'environ une semaine chacun.

### Sprint 1 — Fondations de l'application
**Objectif :** avoir une application fonctionnelle en local avec les fonctionnalités de base.
- User stories : #1, #2, #3, #4, #5
- Réalisé : architecture microservices (api-gateway, recipes-service, users-service, frontend), conteneurisation Docker Compose, authentification JWT, données des 10 régions camerounaises intégrées.

**Sprint Review :** l'application tourne en local sur `docker compose up`, toutes les fonctionnalités de base (navigation, recherche, comptes, favoris) sont opérationnelles.

**Rétrospective :**
- *Ce qui a bien marché :* la séparation claire des microservices a facilité le développement indépendant de chaque service.
- *Difficultés :* configuration initiale de Docker Compose sous Windows (chemins, volumes).
- *Amélioration pour le sprint suivant :* documenter les commandes Docker au fur et à mesure pour gagner du temps.

### Sprint 2 — Infrastructure et automatisation
**Objectif :** mettre en place l'orchestration, le pipeline CI/CD et le monitoring.
- User stories : #6, #7, #8, #9
- Réalisé : manifests Kubernetes (8 fichiers, rolling updates, probes), pipeline Jenkins (Checkout → Build → Test → Deploy), dashboard Grafana avec 6 panneaux, 2 playbooks Ansible.

**Sprint Review :** déploiement Kubernetes fonctionnel avec scaling démontré, pipeline Jenkins vert, monitoring en place, Ansible exécuté avec succès.

**Rétrospective :**
- *Ce qui a bien marché :* une fois Jenkins configuré, les builds automatiques ont fait gagner beaucoup de temps.
- *Difficultés :* instabilité réseau Docker Desktop/WSL ayant bloqué temporairement Ansible ; résolu par redémarrage de WSL.
- *Amélioration pour le sprint suivant :* prévoir une marge de temps pour les imprévus liés à l'environnement local.

### Sprint 3 — Qualité, documentation et finalisation
**Objectif :** garantir la fiabilité du code et préparer la soutenance.
- User stories : #10, #11, #12
- Réalisé : tests unitaires et d'intégration (88%+ et 85%+ de couverture), README complet, documentation API, guide utilisateur, document d'architecture avec diagrammes, présentation PowerPoint.

**Sprint Review :** couverture de tests au-delà de l'objectif de 80%, documentation complète poussée sur GitHub, présentation prête pour la défense.

**Rétrospective :**
- *Ce qui a bien marché :* écrire les tests avec mocks a permis de tester la logique métier sans dépendre d'une base de données réelle, rendant les tests rapides et fiables en CI.
- *Difficultés :* premières tentatives de configuration des tests ont buté sur des conflits entre le serveur applicatif et le lanceur de tests Node.
- *Amélioration :* vérifier systématiquement qu'un script npm ne cible qu'un fichier précis plutôt qu'un dossier entier, pour éviter les effets de bord.

## Outil de suivi

Le suivi des tâches a été effectué via un tableau Kanban (À faire / En cours / Terminé) sur GitHub Projects, lié directement au dépôt `TasteCameroon`, permettant de suivre l'avancement de chaque user story du backlog.
