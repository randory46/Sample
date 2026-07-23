const { ApplicationCommandType, EmbedBuilder } = require("discord.js");
const config = require("../../../config");

module.exports = {
  name: "Userinfo",
  type: ApplicationCommandType.User,
  userPerms: ["SendMessages"],
  clientPerms: ["Administrator"],
  execute(client, interaction) {
    const Target = interaction.targetUser;

    const EmbeD = new EmbedBuilder()
      .setColor(config.them.color.Done)
      .setTitle("User Info")
      .setDescription(
        `User: ${Target.tag}\n User id: ${Target.id}\n User age: ${Target.createdAt}\n Req By: ${interaction.user.tag} `,
      )
      .setThumbnail(Target.displayAvatarURL());

    interaction.reply({
      content: `<@${Target.id}>`,
      embeds: [EmbeD],
      ephemeral: true,
    });
  },
};
