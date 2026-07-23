const {
  ApplicationCommandType,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  name: "about",
  description: "about of this bot",
  type: ApplicationCommandType.ChatInput,
  cooldown: 15000,
  execute(client, interaction) {
    const Guild = client.guilds.cache.get(process.env.ServerID);

    const EmbeD = new EmbedBuilder()
      .setColor("Blurple")
      .setTitle(client.user.username + ` Information's`)
      .setURL(process.env.IntTeam)
      .setDescription(
        `**
      This bot is specific to the ${Guild.name} server and
      All its commands are to improve the quality of the server management team,
      And it has no function for server members.
      
      Also, ${client.user.username} Bot was designed and written by the [${process.env.FTexT}](${process.env.IntTeam}) development ,
        And if you need to contact to team, just use the button below.
      **`,
      )
      .setThumbnail(process.env.FIconURL)
      .setFooter({
        text: process.env.FTexT,
        iconURL: process.env.FIconURL,
      });

    let button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel(process.env.FTexT)
        .setStyle(ButtonStyle.Link)
        .setURL(process.env.IntTeam),
    );

    interaction.reply({
      embeds: [EmbeD],
      components: [button],
      ephemeral: true,
    });
  },
};
