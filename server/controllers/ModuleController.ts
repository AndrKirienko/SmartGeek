import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class ModuleController extends BaseController {
  @GET("/api/modules")
  public getAll() {
    return this.di.ModuleService.getAll();
  }
}
