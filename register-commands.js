import 'dotenv/config';
import { REST, Routes, SlashCommandBuilder } from 'discord.js';

const commands = [
  new SlashCommandBuilder()
    .setName('cert')
    .setDescription('Create a custom certificate for a user.')
    .addUserOption((opt) => opt.setName('user').setDescription('The recipient').setRequired(true))
    .addStringOption((opt) => opt.setName('date').setDescription('Date').setRequired(true))
    .toJSON(),
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
const appId = process.env.DISCORD_BOT_APPLICATION_ID;
const guildId = process.env.DISCORD_GUILD_ID; // Discord server ID

(async () => {
  await rest.put(Routes.applicationGuildCommands(appId, guildId), {
    body: commands,
  });
  console.log('✅ Slash command /cert registered successfully.');
})();
