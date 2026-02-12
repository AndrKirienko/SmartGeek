"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(qi) {
    const mentors = await qi.sequelize.query(
      "SELECT id FROM users WHERE role = 'mentor'",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    const categories = await qi.sequelize.query("SELECT id FROM categories", {
      type: qi.sequelize.QueryTypes.SELECT,
    });

    const rows = [];

    for (let i = 0; i < 12; i++) {
      const ts = unix2025();
      const mentor = faker.helpers.arrayElement(mentors);
      const category = faker.helpers.arrayElement(categories);

      rows.push({
        title: faker.company.catchPhrase() + " Course " + i,
        description: faker.lorem.paragraphs(2),
        creator_user_id: mentor.id,
        owner_user_id: mentor.id,
        cover_image: faker.image.url(),
        status: faker.helpers.arrayElement(["draft", "published"]),
        category_id: category.id,
        created_at: ts,
        updated_at: ts,
      });
    }

    await qi.bulkInsert("courses", rows);
  },

  async down(qi) {
    await qi.bulkDelete("courses", null, {});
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
