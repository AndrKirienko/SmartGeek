import { createDefaultRouter, routerOptions } from "@api/router";
import { UserService } from "@services/user.service";

const router = createDefaultRouter();

router
  .get(async (req, res) => {
    const id = Number(req.query.id);

    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    try {
      const mentor = await UserService.getMentorWithCourses(id);
      res.status(200).json(mentor);
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  })
  .delete(async (req, res) => {
    const id = Number(req.query.id);

    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    await UserService.deleteMentor(id);

    res.status(200).json({ success: true });
  })
  .put(async (req, res) => {
    const id = Number(req.query.id);
    const { first_name, last_name, email } = req.body;

    if (!id || !first_name || !last_name || !email) {
      return res.status(400).json({ error: "Invalid data" });
    }

    try {
      const updatedMentor = await UserService.updateMentor(id, {
        first_name,
        last_name,
        email,
      });

      res.status(200).json(updatedMentor);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || "Failed to update mentor" });
    }
  });

export default router.handler(routerOptions);
