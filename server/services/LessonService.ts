import BaseContext from "@server/di/BaseContext";

export class LessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { LessonModel } = this.di;

    return LessonModel.findAll({ raw: true });
  }
}
