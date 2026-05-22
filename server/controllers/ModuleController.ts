import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";
import { REDUCER } from "../decorators/reducer";

@REDUCER("modules")
export class ModuleController extends BaseController {
  @GET("/api/modules")
  @GET("/modules")
  public getAll() {
    return this.di.ModuleService.getAll();
  }
}
