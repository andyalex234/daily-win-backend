import dotenv from "dotenv";
import express from "express";
import taskRoutes from "./routes/taskRoutes";
import { logger } from "./middleware/logger";

dotenv.config();

const app = express();

app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from Express and Prisma!');
});

app.use("/api", taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handling middleware (must be last)
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("[ERROR] Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}).on('error', (err: Error) => {
  console.error("[ERROR] Failed to start server:", err);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('[ERROR] Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('[ERROR] Uncaught Exception:', error);
  process.exit(1);
});
