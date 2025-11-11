import { Tag, Priority } from "../../prisma/generated/prisma/client";
import { prisma } from "../config/database";

export interface CreateTaskData {
  title: string;
  description?: string;
  tag: Tag;
  priority: Priority;
  time: string;
  date: string;
}

export interface FilterTasksParams {
  tag?: Tag;
  priority?: Priority;
  date?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export const taskService = {
  async createTask(data: CreateTaskData) {
    return await prisma.task.create({
      data,
    });
  },

  async getTasks(params: FilterTasksParams = {}) {
    const {
      tag,
      priority,
      date,
      search,
      page = 1,
      limit = 10,
    } = params;

    const skip = (page - 1) * limit;

    const where: any = {};
    if (tag) where.tag = tag;
    if (priority) where.priority = priority;
    if (date) where.date = date;
    if (search) {
      where.title = {
        contains: search,
        mode: "insensitive",
      };
    }

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.task.count({ where }),
    ]);

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
};

