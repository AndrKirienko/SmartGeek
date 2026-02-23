import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class ModuleController extends BaseController {
  @GET("/api/modules")
  @GET("/modules")
  @GET("/courses/[id]")
  public getAll() {
    return this.di.ModuleService.getAll();
  }
}
