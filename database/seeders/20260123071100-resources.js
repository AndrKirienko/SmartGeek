"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [lessons] = await queryInterface.sequelize.query(
      `SELECT id FROM lessons`
    );

    const resources = [];

    for (const lesson of lessons) {
      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      resources.push({
        lesson_id: lesson.id,
        link: faker.internet.url(),
        resource_type: faker.helpers.arrayElement(["video", "doc", "text"]),
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    await queryInterface.bulkInsert("resources", resources);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("resources", null, {});
  },
};
