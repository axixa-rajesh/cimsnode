import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Timetable extends Model {
    static associate(models) {}
  }

  Timetable.init(
    {
      timetable_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      batch_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      subject_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      teacher_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      class_room_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      day_of_week: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      modelName: 'Timetable',
      underscored: true,
    }
  );

  return Timetable;
};