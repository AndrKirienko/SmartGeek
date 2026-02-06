import { Sequelize } from "sequelize";

export class Database {
  public sequelize: Sequelize;

  constructor({ config }: any) {
    const options = config.dbOptions;
    options.dialectModule = require("mysql2");

    this.sequelize = new Sequelize(options);
  }
}
