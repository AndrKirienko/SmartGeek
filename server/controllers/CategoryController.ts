import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class CategoryController extends BaseController {
  @GET("/api/categories")
  @GET("/categories")
  @GET("/api/courses")
  @GET("/courses")
  public getAll() {
    return this.di.CategoryService.getAll();
  }
}
