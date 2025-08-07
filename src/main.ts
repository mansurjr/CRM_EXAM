import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { WinstonModule } from "nest-winston";
import * as winston from "winston";
import * as cookieParser from "cookie-parser";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import * as chalk from "chalk";

const emojiLevels = {
  error: "❌",
  warn: "⚠️ ",
  info: "ℹ️ ",
  http: "🌐",
  verbose: "🔍",
  debug: "🐞",
};

const winstonConfig = {
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.colorize({ all: true }),
        winston.format.printf(
          ({ timestamp, level, message, context, ...meta }) => {
            const emoji = emojiLevels[level] ?? "";
            const contextStr = context ? chalk.bold(`[${context}]`) : "";
            const metaStr = Object.keys(meta).length
              ? ` ${JSON.stringify(meta)}`
              : "";
            return `${chalk.gray(timestamp)} ${emoji} ${chalk.bold(level)} ${contextStr} ${message}${metaStr}`;
          }
        )
      ),
    }),
    new winston.transports.File({
      filename: "logs/combined.log",
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.json()
      ),
    }),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.json()
      ),
    }),
  ],
};

const logger = winston.createLogger(winstonConfig);

process.on("uncaughtException", (err) => {
  logger.error("Unhandled Exception", err.stack);
});

process.on("unhandledRejection", (reason: any) => {
  logger.error("Unhandled Rejection", reason?.stack || reason);
});

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger(winstonConfig),
  });

  app.use(cookieParser());

  app.enableCors({
    origin: ["https://studio.apollographql.com"],
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      disableErrorMessages: false,
    })
  );

  const config = new DocumentBuilder()
    .setTitle("CRM API")
    .setDescription("API documentation for the CRM system")
    .setVersion("1.0")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("swagger", app, document);
  app.setGlobalPrefix("api");

  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(
    chalk.greenBright(`\n🚀 Server is running at: http://localhost:${port}`)
  );
  console.log(
    chalk.blueBright(
      `📚 Swagger docs available at: http://localhost:${port}/swagger\n`
    )
  );
}

bootstrap();
