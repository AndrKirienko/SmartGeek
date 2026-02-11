"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const modules = await qi.sequelize.query("SELECT id FROM modules", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (const m of modules) {
      const count = faker.number.int({ min: 3, max: 6 });

      for (let order = 1; order <= count; order++) {
        const ts = unix2025();
        rows.push({
          title: faker.lorem.words(4),
          description: faker.lorem.paragraph(),
          cover_image: faker.image.url(),
          lesson_order: order,
          module_id: m.id,
          created_at: ts,
          updated_at: ts,
        });
      }
    }

    await qi.bulkInsert("lessons", rows);
  },

  async down(qi) {
    await qi.bulkDelete("lessons", null, {});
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
