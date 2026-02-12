import BaseContext from "@server/di/BaseContext";

export class UserCourseService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { UserCourseModel } = this.di;

    return await UserCourseModel.findAll({ raw: true });
  }
}
