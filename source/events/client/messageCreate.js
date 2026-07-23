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
  name: Events.MessageCreate,
  execute(message) {
    if (
      message.author.bot ||
      message.channel.type !== 0 ||
      !message.content.startsWith(config.client.prefix)
    )
      return;
    const args = message.content
      .slice(config.client.prefix.length)
      .trim()
      .split(/ +/g);
    const cmd = args.shift().toLowerCase();
    if (cmd.length == 0) return;
    let command = client.commands.get(cmd);
    if (!command) command = client.commands.get(client.aliases.get(cmd));

    function sendPermissionError(message, command, errorMessage) {
      const EmbeD = new EmbedBuilder()
        .setColor(config.them.color.Error)
        .setTitle(`${config.them.emoji.Error} ${errorMessage}`)
        .setDescription(
          `You don't have \`${command.userPerms}\` permissions to use this command!`,
        );

      return message
        .reply({ embeds: [EmbeD] })
        .then((msg) => setTimeout(() => msg.delete(), 10000));
    }

    if (command) {
      if (
        command.cooldown &&
        cooldown.has(`${command.name}_${message.author.id}`)
      ) {
        const EmbeD = new EmbedBuilder()
          .setColor(config.them.color.Error)
          .setDescription(
            `${config.them.emoji.Error} This Command is for you at cooldown*!*`,
          );

        return message
          .reply({ embeds: [EmbeD] })
          .then((msg) => setTimeout(() => msg.delete(), 10000));
      }

      if (command.userPerms || command.clientPerms) {
        if (
          !message.member.permissions.has(
            PermissionsBitField.resolve(command.userPerms || []),
          )
        ) {
          return sendPermissionError(
            message,
            command,
            "User Missing Permissions",
          );
        }

        if (
          !message.guild.members.cache
            .get(client.user.id)
            .permissions.has(
              PermissionsBitField.resolve(command.clientPerms || []),
            )
        ) {
          return sendPermissionError(
            message,
            command,
            "Bot Missing Permissions",
          );
        }
      }

      command.execute(client, message, args);

      if (command.cooldown) {
        cooldown.set(`${command.name}_${message.author.id}`, Date.now());
        setTimeout(() => {
          cooldown.delete(`${command.name}_${message.author.id}`);
        }, command.cooldown);
      }
    }
  },
};
