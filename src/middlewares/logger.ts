// logger.js
import pino from "pino";

const transport = pino.transport({
  target: "pino/file",
  options: { destination: "./logs/app.log", mkdir: true },
});

export const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
    formatters: {
      level(label) {
        return { level: label };
      },
    },
  },
  transport,
);
