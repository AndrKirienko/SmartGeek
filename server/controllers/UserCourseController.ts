import BaseController from "@utils/BaseController";

export class UserCourseController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { UserCourseService } = this.di;
    
    return UserCourseService.getAll();
  }
}
