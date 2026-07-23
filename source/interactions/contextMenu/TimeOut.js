const { ApplicationCommandType, EmbedBuilder } = require("discord.js");
const config = require("../../../config");

module.exports = {
  name: "TimeOut",
  type: ApplicationCommandType.User,
  userPerms: ["Administrator"],
  clientPerms: ["Administrator"],
  async execute(client, interaction) {
    const targetUser = interaction.targetUser;
    const guild = interaction.guild;

    // Get the GuildMember object
    const member = await guild.members.fetch(targetUser.id);

    const embed = new EmbedBuilder()
      .setColor(config.them.color.Done)
      .setTitle("Time Out Action")
      .addFields(
        {
          name: "User",
          value: `${member.displayName} | <@${member.id}>`,
        },
        {
          name: "Action By",
          value: `${interaction.user.displayName} | <@${interaction.user.id}>`,
        },
      );

    if (!member) {
      return interaction.reply({
        content: "Couldn't find the member in this server.",
        ephemeral: true,
      });
    }

    try {
      await member.timeout(1000 * 60 * 2, "2 Min Time Out");
      await member.roles.add(config.RolesIDs.TimeOut);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      await interaction.reply({
        content:
          "Failed to timeout the user. Make sure I have the necessary permissions.",
        ephemeral: true,
      });
    }
  },
};
