const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});

// Contoh tabel: History hitungan antrian
const History = sequelize.define('History', {
  lambda: { type: DataTypes.FLOAT, allowNull: false },
  mu: { type: DataTypes.FLOAT, allowNull: false },
  s: { type: DataTypes.INTEGER, allowNull: false },
  L: DataTypes.FLOAT,
  W: DataTypes.FLOAT,
  Lq: DataTypes.FLOAT,
  Wq: DataTypes.FLOAT,
  P0: DataTypes.FLOAT,
  Pw: DataTypes.FLOAT,
  pn: DataTypes.TEXT // simpan array JSON string
});

module.exports = { sequelize, History };
