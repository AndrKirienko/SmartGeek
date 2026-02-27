import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { StatusCodes } from "http-status-codes";
import { IServerContainer } from "@server/di/container";
import { IControllerContainer } from "@server/controllers";
import { ControllerException } from "@server/exceptions/ControllerException";

export type ControllerKeys = keyof IControllerContainer;

export function composeServerSideProps(cradle: IServerContainer) {
  return (controllers: ControllerKeys[]) => {
    return async (
      context: GetServerSidePropsContext
    ): Promise<GetServerSidePropsResult<any>> => {
      const props: Record<string, any> = {};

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

          props[name as string] = controller.responseFormatting(result);
        } catch (error: any) {
          return { notFound: true };
        }
      }

      return { props };
    };
  };
}
