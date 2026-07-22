# SlackBot-Bambolino
Bambolino is a feature-rich Slack bot engineered with Node.js and the Slack Bolt framework to enhance productivity, engagement, and workplace interaction. It delivers an extensive collection of utility-driven and entertainment-oriented slash commands, seamlessly integrating with external APIs to provide real-time information, random facts, motivational content, and interactive experiences. Deployed as a persistent systemd service on a Linux server, Bambolino ensures continuous availability, reliability, and scalable performance, making it a robust foundation for modern Slack workspace automation.

# Available Slash Commands

/bambolino-joke - Check bot latency
/bambolino-catfact - Get a cat fact
/bambolino-jokeman - Get a random joke
/bambolino-coinflip - Flip a coin

**Features**
Instant Entertainment: Fetch curated jokes (/bambolino-jokeman) or random feline trivia (/bambolino-catfact) on demand to lighten the mood.

Quick Decision Making: Settle office debates instantly with a randomized coin toss (/bambolino-coinflip).

Health & Diagnostics: Built-in latency checking (/bambolino-joke)* to ensure the bot and Slack's API are communicating flawlessly.

Always Online: Deployed as a persistent background service, ensuring the bot is always awake and ready to respond to your workspace.

**How to run it locally**
If you want to run your own instance of Bambolino or add new slash commands, you will need Node.js (v18+) and a Slack App configured in your workspace.

**Clone the repository and install dependencies**:

Bash
git clone https://github.com/Bhav531/SlackBot.git
cd SlackBot-Bambolino
npm install

**Create a .env file in the root directory and add your Slack credentials:**

Code snippet
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
SLACK_APP_TOKEN=xapp-your-app-token # If using Socket Mode

**Start the bot:**
npm start

**How it works**
Bambolino is built on top of Node.js using the official Slack Bolt framework, which abstracts away the complexity of Slack's API and allows for rapid routing of slash commands.

Instead of relying on webhooks that require a public IP or tunneling (like ngrok) during development, it uses Slack's Socket Mode for secure, two-way communication. In production, the bot is deployed on a Linux server as a persistent systemd service. This means if the server reboots or the Node process crashes, the Linux OS automatically spins the bot back up, guaranteeing maximum uptime for the workspace.


Credits -

1 -   Built with the Slack Bolt for JavaScript framework.
2 - Deployment managed via Linux systemd.
