"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [students] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE role = 'student'`
    );

    const [courses] = await queryInterface.sequelize.query(
      `SELECT id FROM courses`
    );

    const records = [];

    for (const student of students) {
      const course = faker.helpers.arrayElement(courses);

      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      records.push({
        student_user_id: student.id,
        course_id: course.id,
        status: "in_progress",
        started_at: faker.date.recent({ days: 30 }),
        created_at: createdAt,
        updated_at: updatedAt,
        last_entered: faker.date.recent({ days: 5 }),
      });
    }

    await queryInterface.bulkInsert("user_courses", records);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("user_courses", null, {});
  },
};
