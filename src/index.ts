import { config } from "dotenv";
import { App } from "@slack/bolt";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  await app.start(process.env.PORT || 3000);

  app.logger.info("⚡️ Flappy Elf is running!");
})();