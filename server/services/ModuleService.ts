import BaseContext from "@server/di/BaseContext";
import { ServiceException } from "../exceptions/ServiceException";
import { StatusCodes } from "http-status-codes";

export class ModuleService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { ModuleModel } = this.di;
    return ModuleModel.findAll({ raw: true });
  }

  public async save(data: any): Promise<any> {
    const { ModuleModel } = this.di;

    const module = await ModuleModel.findOne({ where: { id: data.id } });

    if (!module) {
      throw new ServiceException(
        "Module save failed",
        StatusCodes.NOT_FOUND,
        "module_save_failed"
      );
    }

    return await module.update(data);
  }
}
