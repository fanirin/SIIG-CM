# SIIG-CM

Application web de gestion des comptes matières du Service Régional du Budget.
Elle permet de gérer les établissements, les dépositaires et le cycle de
traitement des dossiers jusqu'à la génération du quitus.

## Fonctionnalités

- tableau de bord et statistiques ;
- gestion des établissements et dépositaires ;
- création, recherche, traitement et suivi des dossiers ;
- gestion des bordereaux, FCC et états appréciatifs ;
- génération d'un document de quitus imprimable ;
- authentification par mot de passe haché et JWT ;
- routes frontend et API protégées.

## Technologies

- frontend : React 18, Material UI, React Router et Axios ;
- backend : Node.js, Express et JWT ;
- base de données : MySQL 8 avec le pilote `mysql2`.

## Organisation

```text
backend/                 API Express
  database/              backup, migration et guide MySQL
react-admin/             interface React
```

## Prérequis

- Node.js et npm ;
- MySQL 8 ;
- Ubuntu/Debian pour les commandes d'installation proposées.

## Installation

### 1. Installer MySQL

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl enable --now mysql
```

Si nécessaire, définir le mot de passe local de `root` :

```bash
sudo mysql
```

```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'helloworld';
FLUSH PRIVILEGES;
EXIT;
```

### 2. Restaurer la base

Pour une installation vide, le backup crée le schéma et un petit jeu de données :

```bash
mysql -u root -p < backend/database/matiere_backup.sql
```

Pour une ancienne base `matiere` à conserver, ajouter uniquement
l'authentification :

```bash
mysql -u root -p < backend/database/add_authentication.sql
```

Le guide détaillé se trouve dans
[`backend/database/README.md`](backend/database/README.md).

### 3. Configurer le backend

Créer la configuration locale à partir du modèle :

```bash
cp backend/.env.example backend/.env
```

Variables disponibles :

```dotenv
PORT=8800
CORS_ORIGIN=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=matiere
DB_USER=root
DB_PASSWORD=change-me
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=8h
```

Générer un secret JWT robuste avec :

```bash
openssl rand -hex 32
```

Le fichier `.env` contient des secrets locaux et ne doit jamais être envoyé sur
GitHub. Il est déjà exclu par `.gitignore`.

### 4. Installer les dépendances

```bash
cd backend
npm ci

cd ../react-admin
npm ci --legacy-peer-deps
```

Le mode `--legacy-peer-deps` est nécessaire car une dépendance historique de la
barre latérale déclare encore React 16/17 alors que le projet utilise React 18.

## Lancement

Terminal 1 :

```bash
cd backend
npm start
```

Terminal 2 :

```bash
cd react-admin
npm start
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Compte initial de démonstration :

```text
Identifiant : admin
Mot de passe : helloworld
```

Ce mot de passe doit être changé avant toute mise en production.

## Vérifications

Compiler le frontend :

```bash
cd react-admin
npm run build
```

Vérifier la syntaxe du backend :

```bash
node --check backend/index.js
```

## Sauvegarder la base

```bash
mysqldump -u root -p \
  --single-transaction --routines --triggers \
  matiere > backend/database/matiere_backup_$(date +%F).sql
```

## Sécurité

- les mots de passe applicatifs sont hachés avec bcrypt ;
- l'API exige un JWT sur les routes métier ;
- le JWT expire après la durée configurée ;
- le CORS est limité à l'origine frontend configurée ;
- les fichiers `.env`, dépendances, builds et journaux sont exclus du dépôt.
