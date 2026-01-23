"use strict";

const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const users = [];

    const createdAtAdmin = faker.date.past({ years: 1 });
    const updatedAtAdmin = faker.date.between({
      from: createdAtAdmin,
      to: new Date(),
    });

    users.push({
      email: "admin@smartgeek.dev",
      password: "hashed_password",
      first_name: "Admin",
      last_name: "SmartGeek",
      avatar: faker.image.url(),
      role: "admin",
      created_at: createdAtAdmin,
      updated_at: updatedAtAdmin,
    });

    for (let i = 0; i < 5; i++) {
      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      users.push({
        email: faker.internet.email(),
        password: "hashed_password",
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        avatar: faker.image.url(),
        role: "mentor",
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    for (let i = 0; i < 20; i++) {
      const createdAt = faker.date.past({ years: 1 });
      const updatedAt = faker.date.between({
        from: createdAt,
        to: new Date(),
      });

      users.push({
        email: faker.internet.email(),
        password: "hashed_password",
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        avatar: faker.image.url(),
        role: "student",
        created_at: createdAt,
        updated_at: updatedAt,
      });
    }

    await queryInterface.bulkInsert("users", users);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
