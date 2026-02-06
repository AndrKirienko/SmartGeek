import "dotenv/config";

export class config {
  public get dbOptions() {
    return {
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      dialect: "mysql",
      logging: process.env.NODE_ENV === "development" ? console.log : false,
      migrationStorageTableName: "migrations",
      dialectOptions:
        process.env.NODE_ENV === "production"
          ? {
              ssl: {
                rejectUnauthorized: true,
              },
            }
          : {},
    };
  }

  public get isProduction() {
    return process.env.NODE_ENV === "production";
  }
}
