"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [courses] = await queryInterface.sequelize.query(
      `SELECT id FROM courses`
    );

    const modules = [];

    for (const course of courses) {
      for (let i = 1; i <= 3; i++) {
        const createdAt = faker.date.past({ years: 1 });
        const updatedAt = faker.date.between({
          from: createdAt,
          to: new Date(),
        });

        modules.push({
          title: `Module ${i}`,
          description: faker.lorem.paragraph(),
          course_id: course.id,
          cover_image: faker.image.url(),
          module_order: i,
          created_at: createdAt,
          updated_at: updatedAt,
        });
      }
    }

    await queryInterface.bulkInsert("modules", modules);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("modules", null, {});
  },
};
