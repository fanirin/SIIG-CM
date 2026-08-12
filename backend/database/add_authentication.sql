-- Migration non destructive : ajoute uniquement l'authentification.
USE `matiere`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(80) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'agent') NOT NULL DEFAULT 'agent',
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB;

INSERT INTO `users` (`username`, `password_hash`, `role`, `active`)
VALUES (
  'admin',
  '$2b$12$rG2nRFEtNT5UBy9HW.PmpeycPsLowdWiw7MyBkpECeIq01QZl73Bq',
  'admin',
  1
)
ON DUPLICATE KEY UPDATE
  `password_hash` = VALUES(`password_hash`),
  `role` = 'admin',
  `active` = 1;
