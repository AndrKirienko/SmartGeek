import { POST } from "@server/decorators";
import { USE } from "@server/decorators/use";
import BaseController from "@utils/BaseController";
import sessionMiddleware from "@server/middlewares/session";
import { loginSchema, registerSchema } from "@utils/validation/authSchema";
import { BODY } from "@server/decorators/request";
import { actions, passportAuth } from "@server/middlewares/passport";

@USE([sessionMiddleware, ...actions])
export class AuthController extends BaseController {
  @POST("/api/sign-up")
  @BODY(registerSchema)
  public async signUp({ body, session }) {
    const user = await this.di.UserService.save(body);
    session.passport = { user: user.id };
    await session.commit();
    this.message(
      `User successfully registered: ${user.first_name} ${user.last_name}`
    );
    return user;
  }

  @POST("/api/login")
  @USE(passportAuth)
  @BODY(loginSchema)
  public async login({ user: { id } }) {
    const data = this.di.UserService.getUserById(id);
    this.message("Successfully logged in");
    return data;
  }

  @POST("/api/logout")
  public async logout({ session }) {
    await session.destroy();
    this.message("Logged out");
    return {};
  }
}
