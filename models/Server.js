// models/Server.js
class Server {
  constructor(name, mu) {
    this.name = name;
    this.mu = mu;
    this.busy = false;
  }

  status() {
    return this.busy ? "Sedang sibuk" : "Idle";
  }
}

class AdvancedServer extends Server {
  constructor(name, mu) {
    super(name, mu);
    this.queueHandled = 0;
  }

  handleQueue() {
    this.busy = true;
    this.queueHandled++;
  }
}

module.exports = { Server, AdvancedServer };
