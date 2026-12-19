import { Client, Events, GatewayIntentBits } from 'discord.js'

export const client = new Client({ intents: Object.values(GatewayIntentBits).filter(entry => typeof(entry) == "number") }) // <= fuck you discord

client.on(Events.ClientReady, async (readyClient) => {
  console.log(`Logged in as ${readyClient.user.username}!`)
})

client.login(process.env.TOKEN)