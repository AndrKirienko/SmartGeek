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

  getMentorById = async (req: any, res: any) => {
    const id = Number(req.query.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    try {
      const mentor = await this.userService.getMentorWithCourses(id);
      res.status(200).json(mentor);
    } catch (err: any) {
      res.status(404).json({ error: err.message });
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

  updateMentor = async (req: any, res: any) => {
    const id = Number(req.query.id);
    const { first_name, last_name, email } = req.body;

    if (!id || !first_name || !last_name || !email) {
      return res.status(400).json({ error: "Invalid data" });
    }

    try {
      const updatedMentor = await this.userService.updateMentor(id, {
        first_name,
        last_name,
        email,
      });

      res.status(200).json(updatedMentor);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || "Failed to update mentor" });
    }
  };

  deleteMentor = async (req: any, res: any) => {
    const id = Number(req.query.id);

    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    await this.userService.deleteMentor(id);

    res.status(200).json({ success: true });
  };
}
