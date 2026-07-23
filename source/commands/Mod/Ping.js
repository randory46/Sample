const config = require("../../../config");

module.exports = {
  name: "ping",
  cooldown: 5000,
  userPerms: ["Administrator"],
  clientPerms: ["Administrator"],
  async execute(client, message, args) {
    setTimeout(() => {
      message.delete();
    }, 4000);

    console.log(args);

    message.reply("pong " + client.ws.ping).then((msg) => {
      setTimeout(() => {
        msg.delete();
      }, 4000);
    });
  },
};
