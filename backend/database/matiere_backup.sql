-- Sauvegarde initiale de la base `matiere`
-- Compatible MySQL 8.x et MariaDB 10.x/11.x.
-- Attention : la restauration remplace les tables applicatives existantes.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `matiere`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE `matiere`;

DROP TABLE IF EXISTS `nomenclature`;
DROP TABLE IF EXISTS `appreciatif`;
DROP TABLE IF EXISTS `fcc`;
DROP TABLE IF EXISTS `bordereau`;
DROP TABLE IF EXISTS `dossier`;
DROP TABLE IF EXISTS `depositaire`;
DROP TABLE IF EXISTS `etablissement`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(80) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'agent') NOT NULL DEFAULT 'agent',
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB;

CREATE TABLE `etablissement` (
  `id_etab` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nom_etab` VARCHAR(150) NOT NULL,
  `localisation` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id_etab`)
) ENGINE=InnoDB;

CREATE TABLE `depositaire` (
  `idpos` INT UNSIGNED NOT NULL,
  `nom` VARCHAR(100) NOT NULL,
  `prenom` VARCHAR(150) NOT NULL,
  `id_etab` INT UNSIGNED NOT NULL,
  `telephone` VARCHAR(30) NOT NULL,
  PRIMARY KEY (`idpos`),
  KEY `idx_depositaire_etablissement` (`id_etab`),
  CONSTRAINT `fk_depositaire_etablissement`
    FOREIGN KEY (`id_etab`) REFERENCES `etablissement` (`id_etab`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE `dossier` (
  `numdos` INT UNSIGNED NOT NULL,
  `idpos` INT UNSIGNED NOT NULL,
  `objet` VARCHAR(500) NOT NULL,
  `exercice` SMALLINT UNSIGNED NOT NULL,
  `date_arrive` DATE NOT NULL,
  `observation` VARCHAR(100) NOT NULL DEFAULT '',
  `motif` TEXT NULL,
  `sortie_cf` DATE NULL,
  `arrive_cf` DATE NULL,
  `date_sortie` DATE NULL,
  PRIMARY KEY (`numdos`),
  KEY `idx_dossier_depositaire` (`idpos`),
  KEY `idx_dossier_date_arrive` (`date_arrive`),
  CONSTRAINT `fk_dossier_depositaire`
    FOREIGN KEY (`idpos`) REFERENCES `depositaire` (`idpos`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE `bordereau` (
  `numdos` INT UNSIGNED NOT NULL,
  `sigle` VARCHAR(30) NOT NULL,
  `date_bor` DATE NOT NULL,
  PRIMARY KEY (`numdos`),
  CONSTRAINT `fk_bordereau_dossier`
    FOREIGN KEY (`numdos`) REFERENCES `dossier` (`numdos`)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE `fcc` (
  `numdos` INT UNSIGNED NOT NULL,
  `codeSOA` VARCHAR(20) NOT NULL,
  `budget` VARCHAR(30) NOT NULL,
  PRIMARY KEY (`numdos`),
  CONSTRAINT `fk_fcc_dossier`
    FOREIGN KEY (`numdos`) REFERENCES `dossier` (`numdos`)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE `appreciatif` (
  `numAp` INT UNSIGNED NOT NULL,
  `numdos` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`numAp`),
  UNIQUE KEY `uq_appreciatif_numdos` (`numdos`),
  CONSTRAINT `fk_appreciatif_dossier`
    FOREIGN KEY (`numdos`) REFERENCES `dossier` (`numdos`)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE `nomenclature` (
  `id_nomenclature` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `numAp` INT UNSIGNED NOT NULL,
  `nom_nomenclature` VARCHAR(150) NOT NULL,
  `montant` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  PRIMARY KEY (`id_nomenclature`),
  KEY `idx_nomenclature_appreciatif` (`numAp`),
  CONSTRAINT `fk_nomenclature_appreciatif`
    FOREIGN KEY (`numAp`) REFERENCES `appreciatif` (`numAp`)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- Petit jeu de données permettant de vérifier immédiatement le tableau de bord.
-- Compte initial : admin / helloworld (le mot de passe est haché avec bcrypt).
INSERT INTO `users` (`username`, `password_hash`, `role`) VALUES
  ('admin', '$2b$12$rG2nRFEtNT5UBy9HW.PmpeycPsLowdWiw7MyBkpECeIq01QZl73Bq', 'admin');

INSERT INTO `etablissement` (`id_etab`, `nom_etab`, `localisation`) VALUES
  (1, 'Établissement de démonstration', 'Fianarantsoa');

INSERT INTO `depositaire` (`idpos`, `nom`, `prenom`, `id_etab`, `telephone`) VALUES
  (1, 'RAKOTO', 'Utilisateur Démo', 1, '0340000000');

INSERT INTO `dossier`
  (`numdos`, `idpos`, `objet`, `exercice`, `date_arrive`, `observation`, `motif`, `sortie_cf`, `arrive_cf`, `date_sortie`)
VALUES
  (1, 1, 'Compte Matières Démonstration', 2026, '2026-08-12', 'Traiter', NULL, NULL, NULL, NULL);

INSERT INTO `bordereau` (`numdos`, `sigle`, `date_bor`) VALUES
  (1, 'DEMO/2026', '2026-08-12');

INSERT INTO `fcc` (`numdos`, `codeSOA`, `budget`) VALUES
  (1, '00-00-0-000-00000', 'Génerale');

INSERT INTO `appreciatif` (`numAp`, `numdos`) VALUES
  (1, 1);

INSERT INTO `nomenclature` (`numAp`, `nom_nomenclature`, `montant`) VALUES
  (1, 'Nomenclature 3', 100000.00),
  (1, 'Nomenclature 5', 50000.00),
  (1, 'Nomenclature 6', 25000.00);

SET FOREIGN_KEY_CHECKS = 1;
