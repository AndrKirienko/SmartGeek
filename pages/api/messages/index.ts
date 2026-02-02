import { MessageService } from "@services/message.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const messages = await MessageService.getAll();
  res.status(200).json(messages);
});

export default router.handler(routerOptions);
