"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS user_lessons (
        id int unsigned NOT NULL AUTO_INCREMENT,
        lesson_id int unsigned NOT NULL,
        user_id int unsigned NOT NULL,
        status enum('in_progress','completed') NOT NULL DEFAULT 'in_progress',
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        completed_at datetime DEFAULT NULL,
        PRIMARY KEY (id),
        UNIQUE KEY uniq_user_lesson (lesson_id, user_id),
        KEY fk_user_lessons_user (user_id),
        CONSTRAINT fk_user_lessons_lesson FOREIGN KEY (lesson_id) REFERENCES lessons (id) ON DELETE CASCADE ON UPDATE CASCADE,
        CONSTRAINT fk_user_lessons_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE user_lessons;
    `);
  },
};
