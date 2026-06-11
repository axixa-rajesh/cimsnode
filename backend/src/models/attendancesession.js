import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class AttendanceSession extends Model {
    static associate(models) {}
  }

  AttendanceSession.init(
    {
      attendance_session_id: {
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
      attendance_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      modelName: 'AttendanceSession',
      underscored: true,
    }
  );

  return AttendanceSession;
};