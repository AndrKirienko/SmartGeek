import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";
import { REDUCER } from "../decorators/reducer";

@REDUCER("categories")
export class CategoryController extends BaseController {
  @GET("/api/categories")
  @GET("/categories")
  @GET("/api/courses")
  @GET("/courses")
  public getAll() {
    return this.di.CategoryService.getAll();
  }
}
