import * as awilix from "awilix";
import entities from "@/client/store/entities";

const clientContainer = awilix.createContainer({
  injectionMode: awilix.InjectionMode.PROXY,
});

clientContainer.register({
  ...entities,
});

export default clientContainer;
