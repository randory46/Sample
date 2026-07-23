const { Collection, PermissionsBitField, REST, Routes } = require("discord.js");
const colors = require("colors");
const { readdirSync } = require("node:fs");
const rest = new REST({ version: "10" }).setToken(process.env.Token);

module.exports = (client) => {
  client.interaction = new Collection();
  const interactions = [];
  readdirSync("./source/interactions").forEach((Folders) => {
    readdirSync(`./source/interactions/${Folders}`)
      .filter((f) => f.endsWith(".js"))
      .forEach((File) => {
        const Dates = require(`../source/interactions/${Folders}/${File}`);
        interactions.push({
          name: Dates.name,
          description: Dates.description,
          type: Dates.type,
          options: Dates.options ? Dates.options : null,
          default_member_permissions: Dates.userPerms
            ? PermissionsBitField.resolve(Dates.userPerms).toString()
            : null,
        });
        if (Dates.name) {
          client.interaction.set(Dates.name, Dates);
        }
      });
  });

  (async () => {
    try {
      console.log(
        colors.blue(`start refreshing `) +
          colors.green(`(/)`) +
          colors.blue(` interactions`)
      );
      await rest.put(Routes.applicationCommands(process.env.ClientID), {
        body: interactions,
      });
      console.log(
        colors.blue(`Successfully refreshed `) +
          colors.green(`(/)`) +
          colors.blue(` interactions`)
      );
    } catch (err) {
      console.error(err);
    }
  })();
};
