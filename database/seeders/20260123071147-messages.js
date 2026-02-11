"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const userCourses = await qi.sequelize.query(
      "SELECT id, student_user_id FROM user_courses",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    const mentors = await qi.sequelize.query(
      "SELECT id FROM users WHERE role = 'mentor'",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    const rows = [];

    for (const uc of userCourses) {
      const count = faker.number.int({ min: 3, max: 6 });

      for (let i = 0; i < count; i++) {
        const sender = faker.datatype.boolean()
          ? uc.student_user_id
          : faker.helpers.arrayElement(mentors).id;

        const ts = faker.date.recent({ days: 30 }).getTime();

        rows.push({
          user_course_id: uc.id,
          sender_user_id: sender,
          message: faker.lorem.sentences(2),
          created_at: ts,
          updated_at: ts,
        });
      }
    }

    await qi.bulkInsert("messages", rows);
  },

  async down(qi) {
    await qi.bulkDelete("messages", null, {});
  },
};
