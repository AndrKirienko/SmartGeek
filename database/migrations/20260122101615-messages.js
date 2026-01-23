"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id int unsigned NOT NULL AUTO_INCREMENT,
        user_course_id int unsigned DEFAULT NULL,
        sender_user_id int unsigned NULL,
        message text NOT NULL,
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY fk_message_sender_user (sender_user_id),
        KEY fk_message_user_course (user_course_id),
        CONSTRAINT fk_message_sender_user FOREIGN KEY (sender_user_id) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT fk_message_user_course FOREIGN KEY (user_course_id) REFERENCES user_courses (id) ON DELETE SET NULL ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE messages;
    `);
  },
};
