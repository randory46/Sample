const { GatewayIntentBits, Guild } = require("discord.js");

module.exports = {
  client: {
    prefix: "!",
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
    Devs: ["934067721602228315"],
  },
  them: {
    color: {
      Done: "#00ffea",
      Faild: "#a50000",
      Error: "#590000",
      Replys: "#cfcdcd",
      EmbeDs: "#cfcdcd",
    },
    emoji: {
      Done: "✅",
      Faild: "❗",
      Error: "‼",
    },
  },
  channelIDs: {},
  Emojis: {},
  RolesIDs: {},
};
