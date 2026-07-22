# TasteCameroon — Innovation

## Ce qui distingue TasteCameroon

### 1. Authenticité culturelle vérifiée
Contrairement aux plateformes culinaires génériques, chaque plat de TasteCameroon a été validé région par région pour garantir l'exactitude culturelle : origine géographique correcte (ex. Ndolé = Littoral, Achu = Northwest, Koki = West), ingrédients traditionnels réels, et note de contexte culturel expliquant la signification du plat. La majorité des applications culinaires africaines en ligne mélangent ou généralisent les origines régionales — TasteCameroon corrige cette lacune.

### 2. Mission ciblée : la diaspora camerounaise
Le projet répond à un besoin réel et sous-desservi : les Camerounais de la diaspora et les personnes curieuses de la cuisine camerounaise n'ont aujourd'hui aucune ressource centralisée, fiable et organisée par région. TasteCameroon comble ce vide avec une expérience pensée spécifiquement pour ce public.

### 3. Chaîne DevOps complète, rare dans un projet étudiant
La majorité des projets académiques de ce niveau s'arrêtent à une application conteneurisée. TasteCameroon va au-delà avec une chaîne complète et fonctionnelle :
- Orchestration Kubernetes avec scaling et rolling updates démontrés
- Pipeline CI/CD Jenkins automatisé (build → test → deploy)
- Observabilité en production avec Prometheus + Grafana + cAdvisor (métriques applicatives et infrastructure)
- Infrastructure as Code avec Ansible
- Suite de tests automatisés avec couverture de code supérieure à 80% sur les deux microservices backend

### 4. Architecture pensée pour la scalabilité réelle
La séparation entre `recipes-service` (contenu public à forte charge de lecture) et `users-service` (authentification sensible) permet de scaler chaque service indépendamment selon son profil de charge réel — une décision architecturale réfléchie plutôt qu'un découpage arbitraire.

### 5. Tests fiables sans dépendance à une base de données en CI
La suite de tests utilise le mocking natif de Node.js (`node:test`) pour simuler la base de données PostgreSQL, permettant des tests rapides, déterministes et exécutables dans n'importe quel environnement (y compris Jenkins) sans nécessiter une base de données réelle — une approche professionnelle qui accélère considérablement le pipeline CI/CD.

### 6. Identité visuelle distinctive
La palette dorée et crème, inspirée des couleurs du palmier et des épices camerounaises, ainsi que la navigation par bande régionale interactive, donnent à TasteCameroon une identité visuelle cohérente et mémorable, loin des gabarits génériques.
