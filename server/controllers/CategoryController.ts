import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class CategoryController extends BaseController {
  @GET("/api/categories")
  @GET("/categories")
  public getAll() {
    return this.di.CategoryService.getAll();
  }
}
