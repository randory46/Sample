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
  name: "ReplyMsg",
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

    let ReplyMsgModal = new ModalBuilder()
      .setCustomId("ModalReplyMsgContexT")
      .setTitle("ReplyMsg Request");

    let ReplyMsgModalBox1 = new TextInputBuilder()
      .setCustomId("ReplyMsgModalBox1text")
      .setLabel("ٍEnter New Message :")
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);
    let ReplyMsgModalBox2 = new TextInputBuilder()
      .setCustomId("ReplyMsgModalBox2text")
      .setLabel("ٍEnter Message ID :")
      .setValue(interaction.targetId)
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const ReplyMsgModal1 = new ActionRowBuilder().addComponents(
      ReplyMsgModalBox1,
    );
    const ReplyMsgModal2 = new ActionRowBuilder().addComponents(
      ReplyMsgModalBox2,
    );

    ReplyMsgModal.addComponents(ReplyMsgModal1, ReplyMsgModal2);

    await interaction.showModal(ReplyMsgModal);
  },
};
