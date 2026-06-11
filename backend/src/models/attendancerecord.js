import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class AttendanceRecord extends Model {
    static associate(models) {}
  }

  AttendanceRecord.init(
    {
      attendance_record_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      attendance_session_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      student_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      attendance_status: {
        type: DataTypes.ENUM('present', 'absent', 'late'),
        allowNull: false,
      },
      remarks: {
        type: DataTypes.TEXT,
      },
      marked_by: {
        type: DataTypes.STRING(36),
      },
    },
    {
      sequelize,
      modelName: 'AttendanceRecord',
      underscored: true,
    }
  );

  return AttendanceRecord;
};