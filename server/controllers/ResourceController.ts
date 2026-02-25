import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class ResourceController extends BaseController {
  @GET("/api/resources")
  @GET("/resources")
  public getAll() {
    return this.di.ResourceService.getAll();
  }
}
