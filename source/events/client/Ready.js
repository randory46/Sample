const {
  Events,
  ActivityType,
  ChannelType,
  PresenceUpdateStatus,
} = require("discord.js");
const client = require("../../..");

module.exports = {
  name: Events.ClientReady,
  async execute() {
    let Guild = client.guilds.cache.get(process.env.ServerID);

    // client.user.setAvatar(Guild.iconURL());

    client.user.setPresence({
      status: PresenceUpdateStatus.Idle,
      activities: [
        {
          name: Guild.name,
          type: ActivityType.Watching,
        },
      ],
    });
  },
};
