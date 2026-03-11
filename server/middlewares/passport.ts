import passport from "passport";
import { StatusCodes } from "http-status-codes";
import { Strategy as LocalStrategy } from "passport-local";
import { container } from "@server/di/container";
import { Middleware } from "@server/decorators/use";
import { ControllerException } from "@server/exceptions/ControllerException";

function json(params: any) {
  return JSON.parse(JSON.stringify(params));
}

passport.serializeUser((user, done) => {
  console.log("Serializing user ID:", user.id);
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  console.log("Deserialize user ID:", id);
  const userService = container.resolve("UserService");
  userService.getUserById(id).then(
    (user) => done(null, json(user)),
    (err) => done(err)
  );
});

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passReqToCallback: true,
    },
    (req, email, password, done) => {
      const userService = container.resolve("UserService");

      userService
        .findUserWithEmailAndPassword(email, password)
        .then((user) => {
          if (user) {
            done(null, json(user));
          } else {
            done(
              new ControllerException(
                "Email or password is incorrect",
                StatusCodes.UNAUTHORIZED,
                "unauthorized"
              )
            );
          }
        })
        .catch((error) => {
          done(
            new ControllerException(
              error.message,
              StatusCodes.NOT_IMPLEMENTED,
              "not_implemented"
            )
          );
        });
    }
  )
);

function wrapMiddleware(fn: Function): Middleware {
  return (req, res, next) =>
    new Promise<void>((resolve, reject) => {
      fn(req, res, (err?: any) => {
        if (err) return reject(err);
        next().then(resolve).catch(reject);
      });
    });
}

export const actions: Middleware[] = [
  wrapMiddleware(passport.initialize()),
  wrapMiddleware(passport.session()),
];

export const passportAuth: Middleware = wrapMiddleware(
  passport.authenticate("local")
);

export default passport;
