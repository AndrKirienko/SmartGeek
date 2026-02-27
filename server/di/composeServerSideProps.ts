import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import BaseController from "@utils/BaseController";
import { ControllerException } from "../exceptions/ControllerException";
import { StatusCodes } from "http-status-codes";

export function composeServerSideProps(controllers: BaseController[]) {
  return async (
    context: GetServerSidePropsContext
  ): Promise<GetServerSidePropsResult<any>> => {
    const props: Record<string, any> = {};

    for (const controller of controllers) {
      try {
        if (!controller?.SSR) continue;

        const result = await controller.SSR()(context);

        if ("props" in result) {
          props[controller.constructor.name] = result.props;
        }
      } catch (error) {
        throw new ControllerException(
          error.message,
          StatusCodes.NOT_FOUND,
          "not_found"
        );
      }
    }

    return { props };
  };
}
