import { Sequelize } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Database {
  public sequelize: Sequelize;

  constructor({ config }: IServerContainer) {
    const env = process.env.NODE_ENV || "development";
    const options = config[env] || config.development;

    if (!options) {
      throw new Error(
        `Database configuration for environment "${env}" not found`
      );
    }

    options.dialectModule = require("mysql2");
    this.sequelize = new Sequelize(options);
  }
}
