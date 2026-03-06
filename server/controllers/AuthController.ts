import { StatusCodes } from "http-status-codes";
import { POST } from "@server/decorators";
import { USE } from "@server/decorators/use";
import BaseController from "@utils/BaseController";
import sessionMiddleware from "@server/middlewares/session";
import { loginSchema, registerSchema } from "@utils/validation/authSchema";
import { BODY } from "@server/decorators/request";
import passport, { actions } from "@server/middlewares/passport";
import { ControllerException } from "@server/exceptions/ControllerException";

@USE([sessionMiddleware, ...actions])
export class AuthController extends BaseController {
  @POST("/api/sign-up")
  @BODY(registerSchema)
  public async signUp({ body, req, res }) {
    const user = await this.di.UserService.save(body);
    await new Promise<void>((resolve, reject) => {
      req.logIn(user, { session: true }, async (error) => {
        if (error) {
          console.error("Passport logIn error:", error);
          return reject(error);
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

  @POST("/api/login")
  @BODY(loginSchema)
  public async login({ req, res }: { req: any; res: any }) {
    return new Promise((resolve, reject) => {
      passport.authenticate("local", (err, user, info) => {
        if (err) {
          return reject(err);
        }

        if (!user) {
          throw new ControllerException(
            info.message,
            StatusCodes.UNAUTHORIZED,
            info.code
          );
        }

        req.logIn(user, async (error) => {
          if (error) {
            return reject(error);
          }

          if (req.session && req.session.commit) {
            await req.session.commit();
          }

          this.message("Successfully logged in");

          resolve(user);
        });
      })(req, res);
    });
  }

  @POST("/api/logout")
  public async logout({ req, res }: { req: any; res: any }) {
    return new Promise<object>((resolve, reject) => {
      req.logout(async (error: any) => {
        if (error) return reject(error);

        try {
          if (req.session && req.session.destroy) {
            await req.session.destroy();
          }

          res.setHeader(
            "Set-Cookie",
            "sid=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Strict"
          );

          this.message("Logged out");
          resolve({});
        } catch (error) {
          reject(error);
        }
      });
    });
  }
}
