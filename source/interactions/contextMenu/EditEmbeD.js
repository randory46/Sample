const {
  ApplicationCommandType,
  TextInputStyle,
  TextInputBuilder,
  ActionRowBuilder,
  ModalBuilder,
  PermissionsBitField,
} = require("discord.js");
const config = require("../../../config");

module.exports = {
  name: "EditEmbeDMsg",
  /**
   *
   * @param {import("discord.js").ContextMenuCommandBuilder} interaction
   * @returns
   */
  type: ApplicationCommandType.Message,
  clientPerms: ["Administrator"],
  userPerms: ["Administrator"],
  async execute(client, interaction) {
    const targetMessage = await interaction.channel.messages.fetch(
      interaction.targetId,
    );
    const Guild = client.guilds.cache.get(process.env.ServerID);

    if (targetMessage.author.id !== client.user.id) {
      return interaction.reply({
        content: "You can only edit my messages!",
        ephemeral: true,
      });
    }

    if (!(targetMessage.embeds.length > 0)) {
      return interaction.reply({
        content: "You can only edit my embeds messages!",
        ephemeral: true,
      });
    }

    let EditEmbeDMsgModal = new ModalBuilder()
      .setCustomId("ModalEditEmbeDMsgContexT")
      .setTitle("EditEmbeDMsg Request");

    let EditEmbeDMsgModalBox1 = new TextInputBuilder()
      .setCustomId("EditEmbeDMsgModalBox1text")
      .setLabel("ٍEnter New Message :")
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);
    let EditEmbeDMsgModalBox2 = new TextInputBuilder()
      .setCustomId("EditEmbeDMsgModalBox2text")
      .setLabel("ٍEnter Message ID :")
      .setValue(interaction.targetId)
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const EditEmbeDMsgModal1 = new ActionRowBuilder().addComponents(
      EditEmbeDMsgModalBox1,
    );
    const EditEmbeDMsgModal2 = new ActionRowBuilder().addComponents(
      EditEmbeDMsgModalBox2,
    );

    EditEmbeDMsgModal.addComponents(EditEmbeDMsgModal1, EditEmbeDMsgModal2);

    await interaction.showModal(EditEmbeDMsgModal);
  },
};
