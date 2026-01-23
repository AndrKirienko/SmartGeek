"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [userCourses] = await queryInterface.sequelize.query(`
      SELECT uc.id, uc.student_user_id, c.owner_user_id
      FROM user_courses uc
      JOIN courses c ON c.id = uc.course_id
      JOIN users s ON s.id = uc.student_user_id AND s.role = 'student'
      JOIN users o ON o.id = c.owner_user_id AND o.role = 'mentor'

    `);

    const messages = [];

    for (const uc of userCourses) {
      for (let i = 0; i < 5; i++) {
        const createdAt = faker.date.past({ years: 1 });
        const updatedAt = faker.date.between({
          from: createdAt,
          to: new Date(),
        });

        messages.push({
          user_course_id: uc.id,
          sender_user_id: i % 2 === 0 ? uc.student_user_id : uc.owner_user_id,
          message: faker.lorem.sentence(),
          created_at: createdAt,
          updated_at: updatedAt,
        });
      }
    }

    await queryInterface.bulkInsert("messages", messages);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("messages", null, {});
  },
};
