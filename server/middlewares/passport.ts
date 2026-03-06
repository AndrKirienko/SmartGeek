import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { container } from "@server/di/container";
import { Middleware } from "@server/decorators/use";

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
        .then(async (user) => {
          if (user) {
            done(null, json(user));
          } else {
            done(null, false, {
              message: "Email or password is incorrect",
              code: "unauthorized",
            });
          }
        })
        .catch((error) => done(error));
    }
  )
);

export const actions: Middleware[] = [
  (req, res, next) =>
    new Promise<void>((resolve, reject) => {
      passport.initialize()(req, res, (err?: any) => {
        if (err) return reject(err);
        next().then(resolve).catch(reject);
      });
    }),
  (req, res, next) =>
    new Promise<void>((resolve, reject) => {
      passport.session()(req, res, (err?: any) => {
        if (err) return reject(err);
        next().then(resolve).catch(reject);
      });
    }),
];

export const passportAuth: Middleware = (req, res, next) =>
  new Promise<void>((resolve, reject) => {
    passport.authenticate("local")(req, res, (err?: any) => {
      if (err) return reject(err);
      next().then(resolve).catch(reject);
    });
  });

export default passport;
