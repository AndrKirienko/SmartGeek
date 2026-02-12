"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const courses = await qi.sequelize.query("SELECT id FROM courses", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (const course of courses) {
      const count = faker.number.int({ min: 3, max: 6 });

      for (let order = 1; order <= count; order++) {
        const ts = unix2025();
        rows.push({
          title: faker.lorem.words(3),
          description: faker.lorem.paragraph(),
          course_id: course.id,
          cover_image: faker.image.url(),
          module_order: order,
          created_at: ts,
          updated_at: ts,
        });
      }
    }

    await qi.bulkInsert("modules", rows);
  },

  async down(qi) {
    await qi.bulkDelete("modules", null, {});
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
