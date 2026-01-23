"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [users] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE role = 'student'`
    );
    const [lessons] = await queryInterface.sequelize.query(
      `SELECT id FROM lessons`
    );

    const records = [];

    for (const user of users) {
      const lesson = faker.helpers.arrayElement(lessons);

      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      records.push({
        user_id: user.id,
        lesson_id: lesson.id,
        status: faker.helpers.arrayElement(["in_progress", "completed"]),
        completed_at: faker.datatype.boolean()
          ? faker.date.recent({ days: 10 })
          : null,
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    await queryInterface.bulkInsert("user_lessons", records);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("user_lessons", null, {});
  },
};
