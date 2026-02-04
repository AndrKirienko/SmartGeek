"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [modules] = await queryInterface.sequelize.query(
      `SELECT id FROM modules`
    );

    const lessons = [];

    for (const module of modules) {
      for (let i = 1; i <= 4; i++) {
        const createdAt = faker.date.past({ years: 1 });
        const updatedAt = faker.date.between({
          from: createdAt,
          to: new Date(),
        });

        lessons.push({
          title: faker.lorem.sentence(3),
          description: faker.lorem.paragraph(),
          cover_image: faker.image.url(),
          lesson_order: i,
          module_id: module.id,
          created_at: createdAt,
          updated_at: updatedAt,
        });
      }
    }

    await queryInterface.bulkInsert("lessons", lessons);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("lessons", null, {});
  },
};
