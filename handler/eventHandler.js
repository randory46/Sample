const { readdirSync } = require('node:fs');

module.exports = (client) => {
    try {
        readdirSync('./source/events').forEach((Folders) => {
            readdirSync(`./source/events/${Folders}`).filter((f) => f.endsWith('.js')).forEach((File) => {
                const Dates = require(`../source/events/${Folders}/${File}`);
                if (Dates.once) {
                    client.once(Dates.name, (...args) => Dates.execute(...args));
                } else {
                    client.on(Dates.name, (...args) => Dates.execute(...args));
                }
            });
        });
    } catch(err){
        console.error(err.message);
    }
};