import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { InteractionCallbackTypes, InteractionTypes, MessageFlags, verifyInteraction } from 'smolcord';

// No gateway connection at all: Discord POSTs interactions to this server.
// Set it as the Interactions Endpoint URL in the developer portal.
const publicKey = process.env.DISCORD_PUBLIC_KEY!;
const port = Number(process.env.PORT ?? 3000);

interface Interaction {
	type: number;
	data?: { name: string };
	member?: { user: { username: string } };
	user?: { username: string };
}

const handle = (interaction: Interaction): object => {
	if (interaction.type === InteractionTypes.PING) return { type: InteractionCallbackTypes.PONG };

	if (interaction.type === InteractionTypes.APPLICATION_COMMAND && interaction.data?.name === 'hello') {
		const user = interaction.member?.user ?? interaction.user;
		return {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: { content: `Hello ${user?.username ?? 'there'}!`, flags: MessageFlags.EPHEMERAL },
		};
	}

	return { type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE, data: { content: 'Unknown command' } };
};

const onRequest = async (req: IncomingMessage, res: ServerResponse) => {
	if (req.method !== 'POST') return res.writeHead(405).end();

	let body = '';
	for await (const chunk of req) body += String(chunk);

	// Discord sends a request with a bad signature now and then, endpoints that accept it get disabled.
	const signature = req.headers['x-signature-ed25519'];
	const timestamp = req.headers['x-signature-timestamp'];
	const valid =
		typeof signature === 'string' &&
		typeof timestamp === 'string' &&
		(await verifyInteraction(body, signature, timestamp, publicKey));
	if (!valid) return res.writeHead(401).end('invalid request signature');

	const response = handle(JSON.parse(body) as Interaction);
	return res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(response));
};

createServer((req, res) => {
	void onRequest(req, res);
}).listen(port, () => {
	console.log(`Listening for interactions on :${port}`);
});
