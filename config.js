const merge = require("lodash/merge");
require('dotenv').config();

const isDev = process.env.NODE_ENV !== "production";

const prodConfig = {
  dev: isDev,
  environment: process.env.NODE_ENV,
  baseUrl: process.env.BASE_URL,
  dbOptions: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: "mysql",
    logging: isDev ? console.log : false,
    migrationStorageTableName: "migrations",
    dialectOptions: !isDev
      ? {
          ssl: { rejectUnauthorized: true },
        }
      : {},
  },
};

let localConfig = {};

if (isDev) {
  try {
    localConfig = require("./config.local.js");
  } catch (ex) {
    console.log("config.local.js does not exist, using process.env only.");
  }
}

const config = merge({}, prodConfig, localConfig);

const xConfig = {
  development: config.dbOptions,
  test: config.dbOptions,
  production: config.dbOptions,
};

module.exports = xConfig;
