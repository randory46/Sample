const { Collection } = require('discord.js');
const { readdirSync } = require('node:fs');

module.exports = (client) => {
    try {
        client.commands = new Collection();
        client.aliases = new Collection();
    
        readdirSync('./source/commands/').forEach(Folders => {
            readdirSync(`./source/commands/${Folders}/`).filter(file => file.endsWith('.js')).forEach((File) => {
                let Dates = require(`../source/commands/${Folders}/${File}`)
    
                client.commands.set(Dates.name, Dates)
                if(Dates.aliases && Array.isArray(Dates.aliases)) {
                    Dates.aliases.forEach(alias => client.aliases.set(alias, Dates.name))
                }
            });
        });
    } catch(err) {
        console.error(err.message);
    }
};