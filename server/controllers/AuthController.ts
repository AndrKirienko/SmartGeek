import { StatusCodes } from "http-status-codes";
import { POST } from "@server/decorators";
import { USE } from "@server/decorators/use";
import BaseController from "@utils/BaseController";
import sessionMiddleware from "@server/middlewares/session";
import { loginSchema, registerSchema } from "@utils/validation/authSchema";
import { BODY } from "@server/decorators/request";
import { actions, passportAuth } from "@server/middlewares/passport";

@USE([sessionMiddleware, ...actions])
export class AuthController extends BaseController {
  private async logIn(req: any, user: any): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      req.logIn(user, (err: any) => {
        if (err) return reject(err);
        resolve();
      });
    });
    if (req.session?.commit) await req.session.commit();
  }

  @POST("/api/sign-up")
  @BODY(registerSchema)
  public async signUp({ body, req }) {
    const user = await this.di.UserService.save(body);
    await this.logIn(req, user);
    this.message(
      `User successfully registered: ${user.first_name} ${user.last_name}`
    );
    return user;
  }

  @POST("/api/login")
  @USE(passportAuth)
  @BODY(loginSchema)
  public async login({ user }) {
    this.message("Successfully logged in");
    return user;
  }

  @POST("/api/logout")
  public async logout({ session }) {
    await session.destroy();
    this.message("Logged out");
    return {};
  }
}
