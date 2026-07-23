const { ApplicationCommandType } = require("discord.js");

module.exports = {
  name: "ping",
  description: "ping SlashCommand",
  type: ApplicationCommandType.ChatInput,
  userPerms: ["Administrator"],
  cooldown: 15000,
  execute(client, interaction) {
    interaction.reply("🏓pong: " + client.ws.ping);
  },
};
