import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {
    app.event('member_joined_channel', async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            await say(`<@${event.user}>!`)
        }
    })
    app.message(':wave:', async ({ message, say }) => {

        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`:wave: <@${message.user}>`);
        }
    })
    app.message(':ok_hand:', async ({ message, say }) => {

        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Fairs :ok_hand:`);
        }
    })
    app.command('/echo', async ({ command, ack, respond }) => {
        // Acknowledge command request
        await ack();

        await respond(`${command.text}`);
    })


    await app.start(process.env.PORT || 3000);
    app.logger.info('Your  :) Slack bot is running :)');
})();