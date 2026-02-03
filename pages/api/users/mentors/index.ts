import { UserService } from "@services/user.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router
  .get(async (req, res) => {
    const users = await UserService.getAllMentors();
    res.status(200).json(users);
  })
  .post(async (req, res) => {
    try {
      const { first_name, last_name, email } = req.body;

      if (!first_name || !last_name || !email) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const newMentor = await UserService.createMentor({
        first_name,
        last_name,
        email,
      });

      res.status(201).json(newMentor);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: err.message || "Server error" });
    }
  });

export default router.handler(routerOptions);
