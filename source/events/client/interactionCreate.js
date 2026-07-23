const {
  Events,
  EmbedBuilder,
  Collection,
  PermissionsBitField,
} = require("discord.js");
const client = require("../../..");
const config = require("../../../config");
const cooldown = new Collection();

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (interaction.type !== 2) return;

    try {
      const command = client.interaction.get(interaction.commandName);

      if (
        command.clientPerms &&
        !interaction.guild.members.cache
          .get(client.user.id)
          .permissions.has(command.clientPerms)
      ) {
        const EmbeD = new EmbedBuilder()
          .setColor(config.them.color.Error)
          .setTitle(config.them.emoji.Error + " Bot Missing Permissions")
          .setDescription(
            `Bot don't have \`${command.clientPerms}\` permissions to use this command!`,
          );
        return interaction.reply({ embeds: [EmbeD], ephemeral: true });
      }

      if (
        command.cooldown &&
        cooldown.has(`${command.name}_${interaction.user.id}`)
      ) {
        const EmbeD = new EmbedBuilder()
          .setColor(config.them.color.Error)
          .setDescription(
            config.them.emoji.Error + "This Command is for you at cooldown*!*",
          );
        return interaction.reply({ embeds: [EmbeD], ephemeral: true });
      }

      command.execute(client, interaction);

      if (command.cooldown) {
        cooldown.set(`${command.name}_${interaction.user.id}`, Date.now());
        setTimeout(() => {
          cooldown.delete(`${command.name}_${interaction.user.id}`);
        }, command.cooldown);
      }
    } catch (err) {
      console.error(err);
    }
  },
};
