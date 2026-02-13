import BaseController from "@utils/BaseController";

export class UserLessonController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { UserLessonService } = this.di;
    
    return UserLessonService.getAll();
  }
}
