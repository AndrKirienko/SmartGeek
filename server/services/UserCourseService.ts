import BaseContext from "@server/di/BaseContext";

export class UserCourseService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }
  
  public getAll(): Promise<any> {
    const { UserCourseModel } = this.di;

    return UserCourseModel.findAll({ raw: true });
  }
}
