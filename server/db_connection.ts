import { Sequelize } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { AppException } from "./exceptions/AppException";
import { StatusCodes } from "http-status-codes";

export class Database {
  public sequelize: Sequelize;

  constructor({ config }: IServerContainer) {
    const env = process.env.NODE_ENV || "development";
    const options = config[env] || config.development;

    if (!options) {
      throw new AppException(
        `Database configuration for environment "${env}" not found`,
        StatusCodes.INTERNAL_SERVER_ERROR,
        "config_not_found"
      );
    }

    options.dialectModule = require("mysql2");
    this.sequelize = new Sequelize(options);
  }
}
