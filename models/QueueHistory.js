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
}, {
  timestamps: true,
  tableName: 'QueueHistories'
});

module.exports = { QueueHistory, sequelize };
