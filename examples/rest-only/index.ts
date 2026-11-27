import { ChannelTypes } from 'smolcord/constants';
import { API } from 'smolcord/rest';

// Just the REST API, for scripts, dashboards or workers that never connect to the gateway.
const api = new API({ token: process.env.DISCORD_TOKEN! });

const me = await api.users.getCurrent();
const guilds = await api.users.getCurrentGuilds();
console.log(`${me.username} is in ${guilds.length} guilds`);

for (const guild of guilds) {
	const channels = await api.guilds.getChannels(guild.id);
	const text = channels.filter((channel) => channel.type === ChannelTypes.GUILD_TEXT).length;
	console.log(`${guild.name}: ${channels.length} channels, ${text} text`);
}
