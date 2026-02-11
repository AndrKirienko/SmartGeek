import BaseContext from "@server/di/BaseContext";

export class UserLessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }
  
  public getAll(): Promise<any> {
    const { UserLessonModel } = this.di;
    return UserLessonModel.findAll({ raw: true });
  }
}
