"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const [users] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE role IN ('mentor','admin')`
    );

    const [categories] = await queryInterface.sequelize.query(
      `SELECT id FROM categories`
    );

    const courses = [];

    for (let i = 0; i < 10; i++) {
      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      courses.push({
        title: faker.lorem.words(3),
        description: faker.lorem.paragraph(),
        creator_user_id: faker.helpers.arrayElement(users).id,
        owner_user_id: faker.helpers.arrayElement(users).id,
        cover_image: faker.image.url(),
        status: faker.helpers.arrayElement(["draft", "published", "closed"]),
        category_id: faker.helpers.arrayElement(categories).id,
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    await queryInterface.bulkInsert("courses", courses);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("courses", null, {});
  },
};
