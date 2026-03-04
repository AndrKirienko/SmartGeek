import { POST } from "@server/decorators";
import { USE } from "@server/decorators/use";
import BaseController from "@utils/BaseController";
import sessionMiddleware from "@server/middlewares/session";
import { registerSchema } from "@utils/validation/authSchema";
import { BODY } from "@server/decorators/request";

export class AuthController extends BaseController {
  @POST("/api/sign-up")
  @BODY(registerSchema)
  @USE(sessionMiddleware)
  public async signUp({ body, req, res }) {
    const user = await this.di.UserService.save(body);
    await new Promise<void>((resolve, reject) => {
      req.logIn(user, { session: true }, async (err) => {
        if (err) {
          console.error("Passport logIn error:", err);
          return reject(err);
        }

        if (req.session && req.session.commit) {
          await req.session.commit();
        }
        resolve();
      });
    });
    this.message(
      `User successfully registered: ${user.first_name} ${user.last_name}`
    );

    return user;
  }
}
