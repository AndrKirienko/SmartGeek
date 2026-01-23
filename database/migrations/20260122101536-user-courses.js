"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE user_courses (
        id int unsigned NOT NULL AUTO_INCREMENT,
        course_id int unsigned DEFAULT NULL,
        student_user_id int unsigned NOT NULL,
        status enum('in_progress','completed') NOT NULL DEFAULT 'in_progress',
        started_at datetime DEFAULT NULL,
        created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        last_entered datetime DEFAULT NULL,
        PRIMARY KEY (id),
        UNIQUE KEY uniq_student_course (course_id, student_user_id),
        KEY fk_uc_student (student_user_id),
        CONSTRAINT fk_uc_course FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT fk_uc_student FOREIGN KEY (student_user_id) REFERENCES users (id) ON DELETE CASCADE ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
        `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE user_courses;
    `);
  },
};
