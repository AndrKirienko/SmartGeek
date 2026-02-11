"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const lessons = await qi.sequelize.query("SELECT id FROM lessons", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (const lesson of lessons) {
      const count = faker.number.int({ min: 2, max: 4 });

      for (let i = 0; i < count; i++) {
        const ts = unix2025();
        rows.push({
          lesson_id: lesson.id,
          link: faker.internet.url(),
          resource_type: faker.helpers.arrayElement(["video", "doc", "text"]),
          created_at: ts,
          updated_at: ts,
        });
      }
    }

    await qi.bulkInsert("resources", rows);
  },

  async down(qi) {
    await qi.bulkDelete("resources", null, {});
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
