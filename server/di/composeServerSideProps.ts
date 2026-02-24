import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import BaseController from "@utils/BaseController";
import { container } from "@server/di/container";

export function composeServerSideProps(
  controllerNames: (keyof typeof container.cradle)[]
) {
  return async (
    context: GetServerSidePropsContext
  ): Promise<GetServerSidePropsResult<any>> => {
    const props: Record<string, any> = {};

    for (const name of controllerNames) {
      try {
        const controller = container.cradle[name] as BaseController;
        if (!controller?.SSR) continue;

        const result = await controller.SSR()(context);

        if ("props" in result) {
          props[name] = result.props;
        }
      } catch (error) {
        console.error(`SSR failed for ${name}:`, error);
      }
    }

    return { props };
  };
}
