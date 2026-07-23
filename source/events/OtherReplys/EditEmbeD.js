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
    if (interaction.customId == "ModalEditEmbeDMsgContexT") {
      let newContent = interaction.fields.getTextInputValue(
        "EditEmbeDMsgModalBox1text"
      );
      let MessageID = interaction.fields.getTextInputValue(
        "EditEmbeDMsgModalBox2text"
      );

      const targetMessage = await interaction.channel.messages.fetch(MessageID);
      const existingEmbed = new EmbedBuilder(targetMessage.embeds[0]);
      existingEmbed.setDescription(newContent);
      targetMessage.edit({ embeds: [existingEmbed] });
      await interaction.reply({ content: "Action Done", ephemeral: true });
    }
  },
};
