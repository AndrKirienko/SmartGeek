import BaseContext from "@server/di/BaseContext";

export class UserLessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { UserLessonModel } = this.di;

    return await UserLessonModel.findAll({ raw: true });
  }
}
