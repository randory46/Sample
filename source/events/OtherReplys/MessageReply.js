const {
  Events,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Collection,
} = require("discord.js");
const config = require("../../../config");
const client = require("../../..");
const cooldown = new Collection();

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    let Guild = client.guilds.cache.get(process.env.ServerID);

    if (!interaction.isModalSubmit()) return;
    if (interaction.customId == "ModalReplyMsgContexT") {
      let newContent = interaction.fields.getTextInputValue(
        "ReplyMsgModalBox1text"
      );
      let MessageID = interaction.fields.getTextInputValue(
        "ReplyMsgModalBox2text"
      );

      const targetMessage = await interaction.channel.messages.fetch(MessageID);
      targetMessage.reply(newContent);
      await interaction.reply({ content: "Action Done", ephemeral: true });
    }
  },
};
