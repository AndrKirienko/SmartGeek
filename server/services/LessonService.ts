import BaseContext from "@server/di/BaseContext";

export class LessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { LessonModel } = this.di;

    return await LessonModel.findAll({ raw: true });
  }
}
