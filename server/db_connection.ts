import { Sequelize } from "sequelize";
import { ICradle } from "@server/di/container";

export class Database {
  public sequelize: Sequelize;

  constructor({ config }: ICradle) {
    const options = config.dbOptions;
    options.dialectModule = require("mysql2");

    this.sequelize = new Sequelize(options);
  }
}
