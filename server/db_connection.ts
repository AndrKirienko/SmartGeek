import { Sequelize } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Database {
  public sequelize: Sequelize;

  constructor({ config }: IServerContainer) {
    const options = config.dbOptions;
    options.dialectModule = require("mysql2");

    this.sequelize = new Sequelize(options);
  }
}
