import merge from "lodash/merge";

if (typeof window !== "undefined") {
  throw new Error("Do not import config from inside the client-side code!");
}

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
    localConfig =
      require("./config.local").default || require("./config.local");
  } catch (ex) {
    console.log("config.local.ts does not exist, using process.env only.");
  }
}
const config = merge({}, prodConfig, localConfig);

export type AppConfigType = typeof prodConfig;
export default config;
