"use strict";
const { faker } = require("@faker-js/faker");

module.exports = {
  async up(queryInterface) {
    const users = [];
    const roles = [
      { role: "admin", count: 1 },
      { role: "mentor", count: 4 },
      { role: "student", count: 15 },
    ];

    for (const r of roles) {
      for (let i = 0; i < r.count; i++) {
        const createdAt = unix2025();
        users.push({
          email: faker.internet.email().toLowerCase(),
          password: "$2b$10$seed.fake.hash",
          first_name: faker.person.firstName(),
          last_name: faker.person.lastName(),
          avatar: faker.image.avatar(),
          role: r.role,
          created_at: createdAt,
          updated_at: createdAt,
        });
      }
    }

    await queryInterface.bulkInsert("users", users);
  },

  async down(qi) {
    await qi.bulkDelete("users", null, {});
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
