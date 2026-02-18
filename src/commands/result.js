const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const db = require('../database/database');

const TIER_COLORS = {
    'HT1': '#00ffaa', 'HT2': '#00ffcc', 'HT3': '#00ffee', 'HT4': '#00bbff', 'HT5': '#0088ff',
    'LT1': '#ffff00', 'LT2': '#ffee00', 'LT3': '#ffdd00', 'LT4': '#ffaa00', 'LT5': '#ff8800'
};

const TIER_ROLES = {
    crystal: {
        'HT1': '1459853196360028212', 'LT1': '1459853292669767917', 'HT2': '1459853383438569563', 'LT2': '1459853478393286800',
        'HT3': '1459853574606684282', 'LT3': '1459853658060624085', 'HT4': '1459853773173162139', 'LT4': '1459853945496408275',
        'HT5': '1459854025875919051', 'LT5': '1459854090657075252'
    },
    netpot: {
        'HT1': '1459855320384802993', 'LT1': '1459855409681530975', 'HT2': '1459855545828900959', 'LT2': '1459855619753251040',
        'HT3': '1459855708613771395', 'LT3': '1459855793699557436', 'HT4': '1459855916135481344', 'LT4': '1459855989259108353',
        'HT5': '1459856070867685469', 'LT5': '1459856130816741617'
    },
    sword: {
        'HT1': '1459854202380488714', 'LT1': '1459854292377927741', 'HT2': '1459854378142924894', 'LT2': '1459854551443046411',
        'HT3': '1459854619810336959', 'LT3': '1459854696918548597', 'HT4': '1459854849595281492', 'LT4': '1459854983737638944',
        'HT5': '1459855063924215819', 'LT5': '1459855120018964490'
    },
    axe: {
        'HT1': '1460665728125370368', 'LT1': '1460665851710537820', 'HT2': '1460666130988531802', 'LT2': '1460666204627665139',
        'HT3': '1460666265688346725', 'LT3': '1460666333728604160', 'HT4': '1460666390045393058', 'LT4': '1460666450866864280',
        'HT5': '1460666527941394556', 'LT5': '1460666578248007883'
    },
    uhc: {
        'HT1': '1459856216485527717', 'LT1': '1459856365605621982', 'HT2': '1459940033338278191', 'LT2': '1459940119988666428',
        'HT3': '1460657933275758612', 'LT3': '1460658039462822067', 'HT4': '1460658115258224746', 'LT4': '1460658205129703690',
        'HT5': '1460658261643493418', 'LT5': '1460658384763097178'
    },
    smp: {
        'HT1': '1460664044783669349', 'LT1': '1460664126228398173', 'HT2': '1460664223620141231', 'LT2': '1460664691830427906',
        'HT3': '1460665032261238825', 'LT3': '1460665127622676747', 'HT4': '1460665235303301313', 'LT4': '1460665343000314049',
        'HT5': '1460665417814118482', 'LT5': '1460665484662804584'
    },
    mace: {
        'HT1': '1460668111765110972', 'LT1': '1460668166723076169', 'HT2': '1460668260759507109', 'LT2': '1460668313876304049',
        'HT3': '1460668381693874241', 'LT3': '1460668449620623380', 'HT4': '1460668504587108474', 'LT4': '1460668561516400811',
        'HT5': '1460668724871696445', 'LT5': '1460668791783559454'
    },
    dia_smp: {
        'HT1': '1460658622408163360', 'LT1': '1460658714314014803', 'HT2': '1460658798279790726', 'LT2': '1460658890252226721',
        'HT3': '1460658971689095178', 'LT3': '1460659064970149942', 'HT4': '1460659586506690590', 'LT4': '1460659657231175864',
        'HT5': '1460659786692690052', 'LT5': '1460663968883281995'
    },
    dia_pot: {
        'HT1': '1460666620350431293', 'LT1': '1460666963180257341', 'HT2': '1460667033514676440', 'LT2': '1460667110190485707',
        'HT3': '1460667242273312768', 'LT3': '1460667308698767457', 'HT4': '1460667380593070110', 'LT4': '1460667638144303126',
        'HT5': '1460667703881629812', 'LT5': '1460667767475667026'
    }
};

const CATEGORY_TO_GM = {
    '1459848477210054678': 'crystal',
    '1460920727833149492': 'sword',
    '1460919955963904010': 'netpot',
    '1460921365413626031': 'mace',
    '1460920817838723144': 'uhc',
    '1460921138585534569': 'smp',
    '1460920218556698705': 'dia_smp',
    '1460921231749677108': 'axe',
    '1460920427504210014': 'dia_pot'
};

const WAITLIST_ROLES = [
    '1460669945783390260', '1460669995439755376', '1460670119553274050', '1460670177854230600',
    '1460670232027988051', '1460670415197438109', '1460670493924528329', '1460670975975624735'
];

const ANNOUNCEMENT_CHANNEL_ID = '1459837918163239003';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('result')
        .setDescription('Post the test result for a player')
        .addUserOption(option => option.setName('player').setDescription('The player who was tested').setRequired(true))
        .addStringOption(option =>
            option.setName('tier')
                .setDescription('The tier achieved')
                .setRequired(true)
                .addChoices(
                    { name: 'HT1', value: 'HT1' }, { name: 'LT1', value: 'LT1' },
                    { name: 'HT2', value: 'HT2' }, { name: 'LT2', value: 'LT2' },
                    { name: 'HT3', value: 'HT3' }, { name: 'LT3', value: 'LT3' },
                    { name: 'HT4', value: 'HT4' }, { name: 'LT4', value: 'LT4' },
                    { name: 'HT5', value: 'HT5' }, { name: 'LT5', value: 'LT5' }
                ))
        .addStringOption(option =>
            option.setName('gamemode')
                .setDescription('Manually select gamemode (optional if used in ticket)')
                .addChoices(
                    { name: 'Crystal', value: 'crystal' }, { name: 'Sword', value: 'sword' }, { name: 'NetPot', value: 'netpot' },
                    { name: 'Mace', value: 'mace' }, { name: 'UHC', value: 'uhc' }, { name: 'SMP', value: 'smp' },
                    { name: 'Dia SMP', value: 'dia_smp' }, { name: 'Dia Pot', value: 'dia_pot' }, { name: 'Axe', value: 'axe' }
                )),

    async execute(interaction) {
        if (!interaction.member.permissions.has(PermissionFlagsBits.ManageRoles)) {
            return interaction.reply({ content: 'Only staff can use this command.', ephemeral: true });
        }

        const targetMember = interaction.options.getMember('player');
        const tier = interaction.options.getString('tier');
        let gamemode = interaction.options.getString('gamemode');

        if (!targetMember) {
            return interaction.reply({ content: 'Could not find that member.', ephemeral: true });
        }

        // Auto-detect gamemode from category if not provided
        if (!gamemode) {
            const categoryId = interaction.channel.parentId;
            gamemode = CATEGORY_TO_GM[categoryId];
        }

        if (!gamemode) {
            return interaction.reply({ content: 'Could not detect gamemode! Please select it manually or use this command in a ticket.', ephemeral: true });
        }

        const gmTiers = TIER_ROLES[gamemode];
        if (!gmTiers || !gmTiers[tier]) {
            return interaction.reply({ content: `Roles for **${gamemode.toUpperCase()} ${tier}** are not configured!`, ephemeral: true });
        }

        await interaction.deferReply();

        try {
            const playerDb = db.getUser(targetMember.id);
            const prevRank = db.getTier(targetMember.id, gamemode);
            const region = playerDb ? playerDb.region : 'Unknown';
            const ign = playerDb ? playerDb.ign : targetMember.user.username;

            const roleId = gmTiers[tier];

            // Remove existing tier roles for THIS gamemode
            for (const rId of Object.values(gmTiers)) {
                if (targetMember.roles.cache.has(rId)) {
                    await targetMember.roles.remove(rId).catch(() => { });
                }
            }

            // Assign new Tier Role
            await targetMember.roles.add(roleId);

            // Remove Waitlist roles
            for (const rId of WAITLIST_ROLES) {
                if (targetMember.roles.cache.has(rId)) {
                    await targetMember.roles.remove(rId).catch(() => { });
                }
            }

            // Database Update
            db.updateUser(targetMember.id, ign, tier, region);
            db.setTier(targetMember.id, gamemode, tier);

            const resultEmbed = new EmbedBuilder()
                .setTitle(`${gamemode.toUpperCase().replace('_', ' ')} TEST RESULT`)
                .setColor(TIER_COLORS[tier] || '#2b2d31')
                .setThumbnail(targetMember.user.displayAvatarURL())
                .setDescription(
                    `**Player:** <@${targetMember.id}>\n` +
                    `**Tester:** <@${interaction.user.id}>\n` +
                    `**Gamemode:** ${gamemode.toUpperCase().replace('_', ' ')}\n` +
                    `**Result:** **${tier}**`
                )
                .setFooter({ text: 'Universal Tier System' })
                .setTimestamp();

            await interaction.editReply({ embeds: [resultEmbed] });

            // Post to Announcement Channel
            const announceChannel = await interaction.client.channels.fetch(ANNOUNCEMENT_CHANNEL_ID);
            if (announceChannel) {
                const gmName = gamemode.toUpperCase().replace('_', ' ');
                const publicEmbed = new EmbedBuilder()
                    .setTitle(`${targetMember.user.username}'s Test Results 🏆`)
                    .setColor(TIER_COLORS[tier] || '#2b2d31')
                    .setThumbnail(targetMember.user.displayAvatarURL())
                    .addFields(
                        { name: 'Tester :', value: `<@${interaction.user.id}>` },
                        { name: 'Region:', value: region },
                        { name: 'IGN :', value: ign },
                        { name: 'Gamemode :', value: gmName },
                        { name: 'Previous Tier :', value: prevRank },
                        { name: 'Tier Earned :', value: `**${tier}**` }
                    )
                    .setTimestamp()
                    .setFooter({ text: 'Universal Tier Ranking' });

                await announceChannel.send({
                    content: `<@${targetMember.id}>`,
                    embeds: [publicEmbed]
                });
            }

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Failed to assign role. Check bot permissions and hierarchy!' });
        }
    }
};
