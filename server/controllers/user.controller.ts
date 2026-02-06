export class UserController {
  private userService: any;

  constructor({ userService }: any) {
    this.userService = userService;
  }

  getMentors = async (req: any, res: any) => {
    try {
      const data = await this.userService.getAllMentors();
      res.status(200).json(data);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  };

  createMentor = async (req: any, res: any) => {
    try {
      const newMentor = await this.userService.createMentor(req.body);
      return res.status(201).json(newMentor);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };
}
