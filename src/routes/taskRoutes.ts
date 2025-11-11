import { Router } from "express";
import { taskController } from "../controllers/taskController";

const router = Router();

router.post("/tasks", taskController.createTask);
router.get("/tasks", taskController.getTasks);

export default router;

