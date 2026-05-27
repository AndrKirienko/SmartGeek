import { action } from "@/client/decorators/action";
import BaseEntity from "@/client/di/BaseEntity";
import { schema } from "normalizr";

export class Lesson extends BaseEntity{
	constructor(opts: any) {
		super(opts);

		this.initSchema("lessons");
	}

	@action()
	public *read(_payload: void){
		yield* this.xRead("/api/lessons");
	}
}