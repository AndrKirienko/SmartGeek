"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id int unsigned NOT NULL AUTO_INCREMENT,
        title varchar(255) NOT NULL,
        description text NOT NULL,
        creator_user_id int unsigned DEFAULT NULL,
        owner_user_id int unsigned DEFAULT NULL,
        cover_image varchar(255) DEFAULT NULL,
        status enum('draft','published','closed') NOT NULL DEFAULT 'draft',
        category_id int unsigned DEFAULT NULL,
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_courses_title (title),
        KEY fk_courses_creator (creator_user_id),
        KEY fk_courses_owner (owner_user_id),
        KEY fk_courses_category (category_id),
        CONSTRAINT fk_courses_category FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT fk_courses_creator FOREIGN KEY (creator_user_id) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT fk_courses_owner FOREIGN KEY (owner_user_id) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE courses;
    `);
  },
};
