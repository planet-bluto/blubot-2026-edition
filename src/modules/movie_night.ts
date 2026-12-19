import { TextChannel } from "discord.js";
import { ALARMS } from "./alarms";
import { client } from "./discord_client";

ALARMS.on("MOVIE_NIGHT", async () => {
  const channel = (await client.channels.fetch("1576480208293462179")) as TextChannel

  channel.send("<@&1583750310957154344> movie? 👀 👀")
})