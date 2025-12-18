const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const Simulation = require('./Simulation')(sequelize, DataTypes);
const Probability = require('./Probability')(sequelize, DataTypes);

Simulation.hasMany(Probability);
Probability.belongsTo(Simulation);

sequelize.sync();

module.exports = { sequelize, Simulation, Probability };
