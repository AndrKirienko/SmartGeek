import BaseController from "@utils/BaseController";

export class LessonController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { LessonService } = this.di;
    
    return LessonService.getAll();
  }
}
