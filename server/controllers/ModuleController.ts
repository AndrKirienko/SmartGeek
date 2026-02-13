import BaseController from "@utils/BaseController";

export class ModuleController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { ModuleService } = this.di;
    
    return ModuleService.getAll();
  }
}
