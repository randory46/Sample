require("dotenv").config();
const colors = require("colors");
const { Client } = require("discord.js");
const { readdirSync } = require("node:fs");



const client = new Client({
    intents: Object.values(require("./config").client.intents).reduce(
        (acc, value) => acc | value,
        0
    ),
});

module.exports = client;

readdirSync("./handler").forEach((file) =>
    require(`./handler/${file}`)(client)
);

client.login(process.env.Token)
    .then(() => {
        console.log(
            colors.green("Successfully logged in as ") +
            colors.yellow(client.user.tag)
        );
    })
    .catch(console.error);

process.on("unhandledRejection", (e) => {
    console.error(colors.red(e));
});

client.on("error", (e) => {
    console.error(colors.red(e));
});

client.on("shardError", (e) => {
    console.error(colors.red(e));
});
