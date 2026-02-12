"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const users = await qi.sequelize.query(
      "SELECT id FROM users WHERE role = 'student'",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    const lessons = await qi.sequelize.query("SELECT id FROM lessons", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (const user of users) {
      const selectedLessons = faker.helpers.arrayElements(
        lessons,
        faker.number.int({ min: 10, max: 25 })
      );

      for (const lesson of selectedLessons) {
        const createdAt = unix2025();
        const completed = faker.datatype.boolean();

        rows.push({
          lesson_id: lesson.id,
          user_id: user.id,
          status: completed ? "completed" : "in_progress",
          created_at: createdAt,
          updated_at: createdAt,
          completed_at: completed ? faker.date.recent().getTime() : null,
        });
      }
    }

    await qi.bulkInsert("user_lessons", rows);
  },

  async down(qi) {
    await qi.bulkDelete("user_lessons", null, {});
  },
};

function unix2025() {
  return faker.date
    .between({
      from: new Date("2025-01-01T00:00:00Z"),
      to: new Date(),
    })
    .getTime();
}
