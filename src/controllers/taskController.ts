import { Request, Response } from "express";
import { taskService } from "../services/taskService";
import { Tag, Priority } from "../../prisma/generated/prisma/client";

export const taskController = {
  async createTask(req: Request, res: Response) {
    try {
      const { title, description, tag, priority, time, date } = req.body;

      if (!title || !tag || !priority || !time || !date) {
        return res.status(400).json({
          error: "Missing required fields: title, tag, priority, time, date",
        });
      }

      if (!Object.values(Tag).includes(tag)) {
        return res.status(400).json({ error: "Invalid tag value" });
      }

      if (!Object.values(Priority).includes(priority)) {
        return res.status(400).json({ error: "Invalid priority value" });
      }

      const task = await taskService.createTask({
        title,
        description,
        tag,
        priority,
        time,
        date,
      });

      res.status(201).json(task);
    } catch (error) {
      console.error("[ERROR] Failed to create task:", error instanceof Error ? error.message : error);
      if (error instanceof Error && error.stack) {
        console.error("[ERROR] Stack trace:", error.stack);
      }
      res.status(500).json({ error: "Failed to create task" });
    }
  },

  async getTasks(req: Request, res: Response) {
    try {
      const {
        tag,
        priority,
        date,
        search,
        page,
        limit,
      } = req.query;

      const params: any = {};
      if (tag) params.tag = tag as Tag;
      if (priority) params.priority = priority as Priority;
      if (date) params.date = date as string;
      if (search) params.search = search as string;
      if (page) params.page = parseInt(page as string, 10);
      if (limit) params.limit = parseInt(limit as string, 10);

      const result = await taskService.getTasks(params);
      res.json(result);
    } catch (error) {
      console.error("[ERROR] Failed to fetch tasks:", error instanceof Error ? error.message : error);
      if (error instanceof Error && error.stack) {
        console.error("[ERROR] Stack trace:", error.stack);
      }
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  },
};

