# Installation de MySQL et restauration de `matiere`

Ces commandes sont prévues pour Ubuntu/Debian.

## 1. Installer et démarrer MySQL

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl enable --now mysql
sudo systemctl status mysql --no-pager
```

## 2. Restaurer la base

Depuis le dossier `backend` :

Si le compte `root` utilise encore l'authentification système, définir d'abord
son mot de passe conformément au fichier `.env` :

```bash
sudo mysql
```

```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'helloworld';
FLUSH PRIVILEGES;
EXIT;
```

Restaurer ensuite la base :

```bash
mysql -u root -p < database/matiere_backup.sql
```

Saisir `helloworld` lorsque MySQL demande le mot de passe.

Si une base `matiere` existante contient déjà des données, ne pas restaurer le
backup complet. Ajouter seulement l'authentification, sans supprimer les données :

```bash
mysql -u root -p < database/add_authentication.sql
```

Le script recrée les tables applicatives. Il contient un petit jeu de données de
démonstration afin que le tableau de bord ne soit pas vide.

## 3. Compte de connexion à l'application

Le backup crée le compte initial suivant :

- identifiant : `admin`
- mot de passe : `helloworld`

Le mot de passe est stocké sous forme de hash bcrypt, jamais en clair dans la
table `users`. Il est conseillé de le remplacer avant une mise en production.

## 4. Option recommandée : utilisateur MySQL réservé à l'application

Ouvrir MySQL :

```bash
sudo mysql
```

Puis exécuter :

```sql
CREATE USER IF NOT EXISTS 'matiere_app'@'localhost'
  IDENTIFIED BY 'change-moi-avec-un-vrai-mot-de-passe';
GRANT SELECT, INSERT, UPDATE, DELETE ON matiere.*
  TO 'matiere_app'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 5. Lancer le backend

```bash
cd backend
DB_HOST=localhost \
DB_PORT=3306 \
DB_NAME=matiere \
DB_USER=matiere_app \
DB_PASSWORD='change-moi-avec-un-vrai-mot-de-passe' \
npm start
```

Dans un autre terminal, vérifier l'API :

```bash
curl http://localhost:8800/dossierNombre
```

La réponse attendue après restauration est `1`.

## 6. Créer une nouvelle sauvegarde plus tard

```bash
mysqldump -u matiere_app -p \
  --single-transaction --routines --triggers \
  matiere > database/matiere_backup_$(date +%F).sql
```

Ne pas versionner un mot de passe réel dans le projet.
