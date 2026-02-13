import BaseController from "@utils/BaseController";

export class ResourceController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { ResourceService } = this.di;
    
    return ResourceService.getAll();
  }
}
