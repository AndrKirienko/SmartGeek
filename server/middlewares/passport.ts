import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { container } from "@server/di/container";
import bcrypt from "bcrypt";

function json(params: any) {
  return JSON.parse(JSON.stringify(params));
}

passport.serializeUser((user, done) => {
  console.log("Serializing user ID:", user.id);
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  console.log("Deserialize user ID", id);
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
        .findUserWithEmailAndPassword(email)
        .then(async (user) => {
          if (user) {
            const u = json(user);
            const isMatch = await bcrypt.compare(password, u.password);
            if (isMatch) {
              delete u.password;
              done(null, u);
            } else {
              done(null, false, {
                message: "Email or password is incorrect",
                code: "unauthorized",
              });
            }
          }
        })
        .catch((error) => done(error));
    }
  )
);

export default passport;
