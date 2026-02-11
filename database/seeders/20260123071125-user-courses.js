"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const students = await qi.sequelize.query(
      "SELECT id FROM users WHERE role = 'student'",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    const courses = await qi.sequelize.query("SELECT id FROM courses", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (const student of students) {
      const selectedCourses = faker.helpers.arrayElements(
        courses,
        faker.number.int({ min: 2, max: 5 })
      );

      for (const course of selectedCourses) {
        const startedAt = unix2025();

        rows.push({
          course_id: course.id,
          student_user_id: student.id,
          status: faker.helpers.arrayElement(["in_progress", "completed"]),
          started_at: startedAt,
          last_entered: faker.date.recent().getTime(),
          created_at: startedAt,
          updated_at: startedAt,
        });
      }
    }

    await qi.bulkInsert("user_courses", rows);
  },

  async down(qi) {
    await qi.bulkDelete("user_courses", null, {});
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
