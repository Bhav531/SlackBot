const axios = require("axios");

require("dotenv").config();

const { App } = require("@slack/bolt");

const app =  new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/bambolino-joke", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/bambolino-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/bambolino-joke - Check bot latency
/bambolino-catfact - Get a cat fact
/bambolino-jokeman - Get a random joke
/bambolino-coinflip - Flip a coin`
  });
});

app.command("/bambolino-coinflip", async ({ ack, respond }) => {
  await ack();

  const result = Math.random() < 0.5 ? "Heads" : "Tails";

  await respond({
    text: result
  });
});

app.command("/bambolino-color", async ({ ack, respond }) => {
  await ack();

  const color =
    "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

  await respond({
    text: `Random Color: ${color}`
  });
}); 

app.command("/bambolino-jokeman", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({
      text:
`${response.data.setup}

${response.data.punchline}`
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a joke." });
  }
});

app.command("/bambolino-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});



(async () => {
  await app.start();
  console.log("bot is running!");
})();

