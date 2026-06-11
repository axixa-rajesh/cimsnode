import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Admission extends Model {
    static associate(models) {}
  }

  Admission.init(
    {
      admission_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      lead_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      student_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      branch_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      session_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      admission_date: {
        type: DataTypes.DATE,
      },
      admission_status: {
        type: DataTypes.ENUM(
          'pending',
          'confirmed',
          'cancelled'
        ),
        defaultValue: 'pending',
      },
    },
    {
      sequelize,
      modelName: 'Admission',
      underscored: true,
    }
  );

  return Admission;
};