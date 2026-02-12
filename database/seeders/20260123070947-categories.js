"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const rows = [];

    for (let i = 0; i < 10; i++) {
      const ts = unix2025();
      rows.push({
        title: faker.commerce.department() + " " + i,
        cover_image: faker.image.url(),
        created_at: ts,
        updated_at: ts,
      });
    }

    await qi.bulkInsert("categories", rows);
  },

  async down(qi) {
    await qi.bulkDelete("categories", null, {});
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
