const { Client, Events, GatewayIntentBits, WebhookClient, DefaultWebSocketManagerOptions } = require('discord.js');

function init(util) {
    DefaultWebSocketManagerOptions.identifyProperties.os = "Android"
    DefaultWebSocketManagerOptions.identifyProperties.browser = "Discord VR"
    DefaultWebSocketManagerOptions.identifyProperties.device = "Discord VR"

    const client = new Client({
        intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
    });

    var channel = null
    var logChannel = null
    var webhook = null
    
    client.on(Events.ClientReady, async readyClient => {
        channel = await client.channels.fetch(util.pconf.message_channel_id)
        logChannel = await client.channels.fetch(util.pconf.log_channel_id)
        channel.send("Chatterbox Discord relay active!")
        util.console.log(`Discord Bot Logged in as ${readyClient.user.tag}!`)
        const webhooks = await channel.fetchWebhooks();
        webhook = webhooks.find((wh) => wh.token && wh.name == "Chatterbox");
        if (!webhook) {
            webhook = await channel.createWebhook({
                name: 'Chatterbox'
            })
        }
    })

    function senddiscordmsg(data) {
        var files = data.image ? [data.image] : null
        webhook.send({
            username: `${data.author.name} [${data.platform}]`,
            avatarURL: data.author.pfp,
            content: data.content,
            files: files
        })
    }
    function sendConsoleLog(data) {
        if (logChannel) {
            logChannel.send(`[${data.type.toUpperCase()}] ${data.data}`)
        }
    }

    client.on(Events.MessageCreate, message => {
        if(message.author.id == client.user.id || message.author.id == webhook.id) return
        if(message.channel.id !== channel.id) return
        var image = null;
        if (message.attachments.first() && message.attachments.first().contentType.startsWith("image/")) {
            image = message.attachments.first().url;
        }
        util.sendChatMessage({
            "author": {
                "id": 0,
                "name": message.member.displayName || message.member.username,
                "pfp": message.member.avatarURL() || message.author.avatarURL()
            },
            "room": util.pconf.room,
            "content": message.content,
            "platform": "Discord",
            "image": image
        })
    })

    function onMessage(msg) {
        if (msg.type == "chatMessage" && util.pconf.enabled_features.message_forwarding) {
            if(msg.data.platform == "Discord") return msg
            if(msg.data.room == util.pconf.room) {
                senddiscordmsg(msg.data)
            }
        } else if (msg.type == "consoleLog" && util.pconf.enabled_features.log_forwarding) {
            sendConsoleLog(msg.data)
        }
        return msg
    }

    util.console.log('Loaded')
    client.login(util.pconf.token)
    
    return onMessage
}

module.exports = init
