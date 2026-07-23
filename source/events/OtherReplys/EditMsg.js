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
    if (interaction.customId == "ModalEditMsgContexT") {
      let newContent = interaction.fields.getTextInputValue(
        "EditMsgModalBox1text"
      );
      let MessageID = interaction.fields.getTextInputValue(
        "EditMsgModalBox2text"
      );

      const targetMessage = await interaction.channel.messages.fetch(MessageID);
      targetMessage.edit(newContent);
      await interaction.reply({ content: "Action Done", ephemeral: true });
    }
  },
};
