import { GetServerSidePropsContext, type GetServerSidePropsResult } from "next";
import { StatusCodes } from "http-status-codes";
import { IServerContainer } from "@server/di/container";
import { IControllerContainer } from "@server/controllers";
import { ControllerException } from "@server/exceptions/ControllerException";
import type { AppStore } from "@/client/store";
import { ADD_ENTITIES } from "@/client/store/entitiesReducer";
import { ENTITY_SLICES, type Entities } from "@/client/store/entitySlices";
import { clientContainer } from "@/client/di/ClientContainer";
import BaseEntity from "@/client/di/BaseEntity";
import { SSR_ENTITY_KEY } from "@/utils/constants/metadata";

export type ControllerKeys = keyof IControllerContainer;

export function composeServerSideProps(cradle: IServerContainer) {
  return (controllers: ControllerKeys[]) => {
    return (store: AppStore) => {
      return async (
        context: GetServerSidePropsContext
      ): Promise<GetServerSidePropsResult<any>> => {
        const mergedEntities: Partial<Entities> = {};

        for (const name of controllers) {
          try {
            const controller = cradle[name] as any;

            if (
              !controller ||
              typeof controller.handleRouteRequest !== "function"
            ) {
              throw new ControllerException(
                `Controller ${String(name)} not found`,
                StatusCodes.INTERNAL_SERVER_ERROR,
                "controller_not_found"
              );
            }

            const result = await controller.handleRouteRequest(
              context.req,
              context.res,
              context.req.method || "GET",
              {
                query: context.query,
              }
            );

            if (!result) {
              return { notFound: true };
            }

            const entityKey = Reflect.getMetadata(
              SSR_ENTITY_KEY,
              controller.constructor
            );

            const entity = clientContainer.resolve(
              ENTITY_SLICES[entityKey]
            ) as BaseEntity;
            const normalized = entity.normalizeEntities(result);

            (Object.keys(normalized) as (keyof Entities)[]).forEach((key) => {
              const slice = normalized[key];
              if (!slice) return;
              mergedEntities[key] = {
                ...(mergedEntities[key] ?? {}),
                ...slice,
              };
            });
          } catch {
            return { notFound: true };
          }
        }

        store.dispatch({ type: ADD_ENTITIES, payload: mergedEntities });
      };
    };
  };
}
