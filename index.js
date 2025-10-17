import 'dotenv/config';
import { Client, GatewayIntentBits, AttachmentBuilder, Events } from 'discord.js';
import { Bannerbear } from 'bannerbear';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const bb = new Bannerbear(process.env.BANNERBEAR_API_KEY);

client.once(Events.ClientReady, (c) => {
  console.log(`🤖 Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'cert') return;

  const user = interaction.options.getUser('user');
  const date = interaction.options.getString('date');

  try {
    await interaction.deferReply();

    // Get user's avatar (static PNG for compatibility)
    const avatarUrl = user.displayAvatarURL({ extension: 'png', size: 512 });

    // Map Bannerbear template layer modifications
    const modifications = [
      { name: 'name', text: user.displayName },
      { name: 'handle_name', text: `@${user.username}` },
      { name: 'date', text: date },
      { name: 'image_container', image_url: avatarUrl },
    ];

    // Create image via Bannerbear SDK
    const result = await bb.create_image(
      process.env.BANNERBEAR_TEMPLATE_ID,
      { modifications },
      true // wait for render to complete
    );

    const attachment = new AttachmentBuilder(result.image_url);
    await interaction.editReply({
      content: `🏅 **<@${user.id}>** has earned *Community Helper of The Month*!`,
      files: [attachment],
    });
  } catch (err) {
    console.error('Error:', err);
    await interaction.editReply('❌ Failed to generate certificate. Please try again later.');
  }
});

client.login(process.env.DISCORD_TOKEN);
