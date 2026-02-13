import BaseController from "@utils/BaseController";

export class CategoryController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { CategoryService } = this.di;
    
    return CategoryService.getAll();
  }
}
