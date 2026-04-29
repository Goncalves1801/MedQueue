const database = require('../config/database')
const { DataTypes } = require('sequelize')

const Attendance = database.define(
  'Attendance',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    prioridade: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'AGUARDANDO'
    },
    timestampEntrada: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    tableName: 'attendances'
  }
)

const Patient = require('./patient')

Patient.hasMany(Attendance)
Attendance.belongsTo(Patient)

module.exports = Attendance