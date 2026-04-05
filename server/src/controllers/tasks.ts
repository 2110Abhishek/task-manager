import { Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

export const getTasks = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { page = 1, limit = 10, status, search } = req.query;

  const pageNumber = parseInt(page as string);
  const limitNumber = parseInt(limit as string);
  const skip = (pageNumber - 1) * limitNumber;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const where: any = { userId };

    if (status && status !== 'ALL') {
      where.status = status;
    }

    if (search) {
      where.title = {
        contains: search as string,
        mode: 'insensitive',
      };
    }

    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: limitNumber,
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.task.count({ where });

    res.json({
      tasks: tasks || [],
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    });
  } catch (error) {
    console.error('getTasks logic error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createTask = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { title, description } = req.body;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  if (!title) return res.status(400).json({ message: 'Title is required' });

  try {
    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId,
      },
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('createTask logic error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getTaskById = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;
  const { title, description, status } = req.body;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { title, description, status },
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });

    await prisma.task.delete({ where: { id } });

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const toggleTask = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        status: task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED',
      },
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
