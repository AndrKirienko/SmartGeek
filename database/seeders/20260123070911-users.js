"use strict";

const { faker } = require("@faker-js/faker");

function generateTimestamps() {
  const now = Date.now();

  // created_at: будь-яка випадкова дата, але не пізніше зараз
  const createdAtMs = faker.number.int({
    min: 0, // 1970-01-01
    max: now,
  });

  // updated_at: між created_at і зараз
  const updatedAtMs = faker.number.int({
    min: createdAtMs,
    max: now,
  });

  return {
    created_at: Math.floor(createdAtMs / 1000),
    updated_at: Math.floor(updatedAtMs / 1000),
  };
}

module.exports = {
  async up(queryInterface) {
    const users = [];

    // Admin
    const adminTimestamps = generateTimestamps();

    users.push({
      email: "admin@smartgeek.dev",
      password: "hashed_password",
      first_name: "Admin",
      last_name: "SmartGeek",
      avatar: faker.image.url(),
      role: "admin",
      ...adminTimestamps,
    });

    // Mentors
    for (let i = 0; i < 5; i++) {
      const timestamps = generateTimestamps();

      users.push({
        email: faker.internet.email(),
        password: "hashed_password",
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        avatar: faker.image.url(),
        role: "mentor",
        ...timestamps,
      });
    }

    // Students
    for (let i = 0; i < 20; i++) {
      const timestamps = generateTimestamps();

      users.push({
        email: faker.internet.email(),
        password: "hashed_password",
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        avatar: faker.image.url(),
        role: "student",
        ...timestamps,
      });
    }

    await queryInterface.bulkInsert("users", users);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
