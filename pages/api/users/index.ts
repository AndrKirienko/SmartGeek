import { UserService } from "../../../server/services/user.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const users = await UserService.getAll();
  res.status(200).json(users);
});

export default router.handler(routerOptions);
