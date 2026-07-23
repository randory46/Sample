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
  name: "EditMsg",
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

    let EditMsgModal = new ModalBuilder()
      .setCustomId("ModalEditMsgContexT")
      .setTitle("EditMsg Request");

    let EditMsgModalBox1 = new TextInputBuilder()
      .setCustomId("EditMsgModalBox1text")
      .setLabel("ٍEnter New Message :")
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);
    let EditMsgModalBox2 = new TextInputBuilder()
      .setCustomId("EditMsgModalBox2text")
      .setLabel("ٍEnter Message ID :")
      .setValue(interaction.targetId)
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const EditMsgModal1 = new ActionRowBuilder().addComponents(
      EditMsgModalBox1,
    );
    const EditMsgModal2 = new ActionRowBuilder().addComponents(
      EditMsgModalBox2,
    );

    EditMsgModal.addComponents(EditMsgModal1, EditMsgModal2);

    await interaction.showModal(EditMsgModal);
  },
};
