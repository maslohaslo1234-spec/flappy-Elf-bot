import { config } from "dotenv";
import { App } from "@slack/bolt";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  receiver,
  deferInitialization: true,
});

const GIFTS = [
  "🧈 A golden block of encrypted Maslo!",
  "🕹️ A VIP ticket to play *Flappy Santa*! 👉 https://maslohaslo.itch.io/flappy-santa",
  "📡 A custom NFC Flappy Santa game card! 👉 https://github.com/maslohaslo1234-spec/NFC-Card",
  "🧦 Warm Hack Club Christmas coding socks!",
  "🍪 A tray of fresh-baked gingerbread cookies straight from Santa's oven!",
  "🛷 Nitro-boosted reindeer sleigh upgrade!",
] as const;

let snowballsThrown = 0;

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] ?? items[0]!;
}

function getChristmasCountdownText(): string {
  const now = new Date();
  let christmas = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now > christmas) {
    christmas = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  }
  const diffMs = christmas.getTime() - now.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);

  return `🎄 *${days}d ${hours}h ${minutes}m* left until Christmas Day!`;
}

// 1. Rich Block Kit Welcome + Auto Reactions
app.event("member_joined_channel", async ({ event, say, client }) => {
  if (event.channel !== process.env.CHANNEL_ID!) return;

  const result = await say({
    text: `🎄 Ho ho ho! Welcome <@${event.user}> to <#${event.channel}> — Santa's North Pole workshop!`,
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `🎄 *Ho ho ho!* Welcome <@${event.user}> to <#${event.channel}> — Santa's North Pole workshop! 🧝‍♂️✨\nPick a festive action below:`,
        },
      },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: { type: "plain_text", text: "🎁 Unwrap Gift", emoji: true },
            style: "primary",
            action_id: "unwrap_gift",
          },
          {
            type: "button",
            text: { type: "plain_text", text: "⏳ Christmas Countdown", emoji: true },
            action_id: "christmas_countdown",
          },
          {
            type: "button",
            text: { type: "plain_text", text: "❄️ Throw Snowball", emoji: true },
            action_id: "throw_snowball",
          },
        ],
      },
    ],
  });

  if (result.ts && result.channel) {
    await client.reactions.add({
      channel: result.channel,
      timestamp: result.ts,
      name: "christmas_tree",
    });
    await client.reactions.add({
      channel: result.channel,
      timestamp: result.ts,
      name: "sparkles",
    });
  }
});

// 2. Interactive Button Actions
app.action("unwrap_gift", async ({ ack, body, client }) => {
  await ack();
  const userId = "user" in body ? body.user.id : "friend";
  const channelId = ("channel" in body && body.channel?.id) || process.env.CHANNEL_ID!;
  const gift = pickRandom(GIFTS);
  await client.chat.postMessage({
    channel: channelId,
    text: `🎁 <@${userId}> unwrapped a mystery present: ${gift}`,
  });
});

app.action("christmas_countdown", async ({ ack, body, client }) => {
  await ack();
  const userId = "user" in body ? body.user.id : "friend";
  const channelId = ("channel" in body && body.channel?.id) || process.env.CHANNEL_ID!;
  await client.chat.postMessage({
    channel: channelId,
    text: `⏰ Hey <@${userId}>! ${getChristmasCountdownText()}`,
  });
});

app.action("throw_snowball", async ({ ack, body, client }) => {
  await ack();
  snowballsThrown += 1;
  const userId = "user" in body ? body.user.id : "friend";
  const channelId = ("channel" in body && body.channel?.id) || process.env.CHANNEL_ID!;
  await client.chat.postMessage({
    channel: channelId,
    text: `❄️ *SPLAT!* <@${userId}> threw a giant snowball across the workshop! (Total snowballs thrown: *${snowballsThrown}* ⛄)`,
  });
});

// 3. Secret Codewords Listener
app.message(async ({ message, say }) => {
  if (message.channel !== process.env.CHANNEL_ID!) return;
  if (message.subtype !== undefined || !("text" in message) || !message.text) return;

  const text = message.text.toLowerCase();

  if (text.includes("flappy")) {
    await say(
      "🎅 Did someone say *Flappy*? Check out my creator's Advent Day 2 game *Flappy Santa*: https://maslohaslo.itch.io/flappy-santa 🎮"
    );
  } else if (text.includes("maslo") || text.includes("butter")) {
    await say("🧈 *MasloHaslo Protocol Activated!* Extra butter added to Santa's sleigh!");
  } else if (text.includes("ho ho ho")) {
    await say("🧝‍♂️ Ho ho ho! The elves are working overtime in the workshop!");
  }
});

export default { fetch: receiver.fetch };