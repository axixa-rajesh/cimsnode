import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Enrollment extends Model {
    static associate(models) {}
  }

  Enrollment.init(
    {
      enrollment_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      course_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      batch_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      session_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      enrollment_date: {
        type: DataTypes.DATE,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      modelName: 'Enrollment',
      underscored: true,
    }
  );

  return Enrollment;
};