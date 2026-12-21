pluginutil = null

function onmessage(data) {
    if (data.type == "chatMessage") {
        pluginutil.console.log("exampleplugin recieved:", data);
        pluginutil.sendChatMessage({"author": { "id": 1, "name": "exampleplugin" }, "content": "recieved message", "room": data.data.room, "pfp": "img/pfp.png", "platform": "img/plt/web.png"})
    }
}

function init(pluginutilarg) {
    pluginutil = pluginutilarg;
    return onmessage
}

module.exports = init;
