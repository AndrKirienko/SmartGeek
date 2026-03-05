import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { container } from "@server/di/container";
import bcrypt from "bcrypt";

function json(params: any) {
  //!services .then((data) => data?.get({ plain: true }))
  return JSON.parse(JSON.stringify(params));
}

passport.serializeUser((user, done) => {
  console.log("Serializing user ID:", user.id);
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const userService = container.resolve("UserService");
  userService.getUserById(id).then(
    (user) => {
      const u = json(user);
      //! services attributes: { exclude: ["password"] },
      if (u) delete u.password;
      done(null, u);
    },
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
        .findForAuth(email)
        .then(async (user) => {
          if (user) {
            const isMatch = await bcrypt.compare(password, user.password);
            if (isMatch) {
              delete user.password;
              return done(null, user);
            }
          }
          return done(null, false, {
            message: "Email or password is incorrect",
            code: "unauthorized",
          });
        })
        .catch((error) => done(error));
    }
  )
);

export default passport;
