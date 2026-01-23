"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const categories = [];

    for (let i = 0; i < 5; i++) {
      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      categories.push({
        title: faker.commerce.department(),
        cover_image: faker.image.url(),
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    await queryInterface.bulkInsert("categories", categories);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("categories", null, {});
  },
};
