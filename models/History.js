const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const History = sequelize.define('History', {
  lambda: { type: DataTypes.FLOAT, allowNull: false },
  mu: { type: DataTypes.FLOAT, allowNull: false },
  servers: { type: DataTypes.INTEGER, allowNull: false },
  L: { type: DataTypes.FLOAT },
  W: { type: DataTypes.FLOAT },
  Lq: { type: DataTypes.FLOAT },
  Wq: { type: DataTypes.FLOAT },
  P0: { type: DataTypes.FLOAT },
  Pw: { type: DataTypes.FLOAT },
  pn: { type: DataTypes.TEXT } // simpan array json string
});

module.exports = History;
