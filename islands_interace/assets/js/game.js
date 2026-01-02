function wrap(channel, action) {
  channel
    .receive("ok", (resp) => {
      console.log(`${action} succes:`, resp);
    })
    .receive("error", (resp) => {
      console.log(`${action} error:`, resp);
    });
}

window.newChannel = function (subtopic, screenName) {
  const channel = window.socket.channel("game:" + subtopic, {
    screen_name: screenName,
  });
  channel.on("subscribers", (resp) => {
    console.log("subscribers", resp);
  });
  return channel;
};

window.join = function (channel) {
  wrap(channel.join(), "Join");
};

window.leave = function (channel) {
  wrap(channel.leave(), "Leave");
};

window.newGame = function (channel) {
  wrap(channel.push("new_game"), "New game");
};

window.addPlayer = function (channel, player) {
  wrap(channel.push("add_player", player), "add_player");
};

window.positionIsland = function (channel, player, island, row, col) {
  var params = { player, island, row, col };
  wrap(channel.push("position_island", params), "Posiiton island");
};

window.setIslands = function (channel, player) {
  wrap(channel.push("set_islands", player), "Set islands");
};

window.guessCoordinate = function (channel, player, row, col) {
  var params = { player, row, col };
  wrap(channel.push("guess_coordinate", params), "Guess coordinate");
};

window.showSubscribes = function (channel) {
  wrap(channel.push("show_subscribers"), "Show subscribers");
};
