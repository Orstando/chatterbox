config = {
    "token_secret": "replace with a randomly generated string", // JWT secret key
    "session_secret": "replace with a (different) randomly generated string", // Secret key for admin panel cookies
    "host": "127.0.0.1", // host in urls sent to client (pfps, etc)
    "is_secure": false, // http or https
    "port": 3035,
    "server_http_url": "http://127.0.0.1:3035", // server url as client sees it for HTTP. no trailing slash
    "server_ws_url": "ws://127.0.0.1:3035", // server url as client sees it for WebSocket. no trailing slash
    "rooms": [
        "general",
        "announcements",
        "bots",
        "roleplay",
        "testing channel"
    ],
    "username_limit": 30,
    "history_limit": 100,
    "message_limit": 1000,
    "using_proxy": false,
    "proxy_ip_header": "X-Real-IP",
    "plugin_config": {
        "discordrelay": {
            "token": "",
            "room": "general",
            "message_channel_id": "1234567890",
            "log_channel_id": "1234567890",
            // future "discord server" link in about page on clients
            // once plugins can inject html/js
            "guild_invite": "https://discord.gg/ABCDEF",
            "enabled_features": {
                "message_forwarding": true,
                "log_forwarding": true,
                "guild_invite": false
            }
        }
    }
}
module.exports = config
