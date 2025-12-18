const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Queue = sequelize.define('Queue', {
  lambda: { type: DataTypes.FLOAT, allowNull: false },
  mu: { type: DataTypes.FLOAT, allowNull: false },
  servers: { type: DataTypes.INTEGER, allowNull: false },
  L: { type: DataTypes.FLOAT },
  W: { type: DataTypes.FLOAT },
  Lq: { type: DataTypes.FLOAT },
  Wq: { type: DataTypes.FLOAT }
});

module.exports = Queue;
