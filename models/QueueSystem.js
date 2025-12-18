const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});

const QueueHistory = sequelize.define('QueueHistory', {
  lambda: DataTypes.FLOAT,
  mu: DataTypes.FLOAT,
  s: DataTypes.INTEGER,
  L: DataTypes.FLOAT,
  W: DataTypes.FLOAT,
  Lq: DataTypes.FLOAT,
  Wq: DataTypes.FLOAT
});

class QueueSystem {
  constructor(lambda, mu, s) {
    this.lambda = lambda;
    this.mu = mu;
    this.s = s;
  }

  fact(n) {
    let f = 1;
    for(let i = 2; i <= n; i++) f *= i;
    return f;
  }

  computePn() {
    const { lambda, mu, s } = this;
    const a = lambda / mu;
    const rho = a / s;
    if(rho >= 1) throw new Error('Sistem tidak stabil');

    let sum = 0;
    for(let n=0;n<=s-1;n++) sum += Math.pow(a,n)/this.fact(n);
    const term = Math.pow(a,s)/this.fact(s)*(1/(1-rho));
    const P0 = 1/(sum + term);
    const Pw = Math.pow(a,s)/this.fact(s)*(1/(1-rho))*P0;
    const Lq = Pw*rho/(1-rho);
    const Wq = Lq/lambda;
    const W = Wq + 1/mu;
    const L = lambda*W;

    let pn=[];
    for(let n=0;n<=20;n++){
      let Pn;
      if(n<s) Pn = Math.pow(a,n)/this.fact(n)*P0;
      else Pn = Math.pow(a,n)/(this.fact(s)*Math.pow(s,n-s))*P0;
      pn.push(Pn);
    }

    this.result = { L, W, Lq, Wq, P0, Pw, pn };
    return this.result;
  }

  async saveHistory() {
    const { lambda, mu, s } = this;
    const { L, W, Lq, Wq } = this.result;
    await QueueHistory.create({ lambda, mu, s, L, W, Lq, Wq });
  }
}

module.exports = QueueSystem;
