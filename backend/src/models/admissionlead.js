import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class AdmissionLead extends Model {
    static associate(models) {}
  }

  AdmissionLead.init(
    {
      lead_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      branch_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      student_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      parent_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
      },
      course_interest: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lead_status: {
        type: DataTypes.ENUM(
          'new',
          'follow_up',
          'converted',
          'closed'
        ),
        defaultValue: 'new',
      },
      remarks: {
        type: DataTypes.TEXT,
      },
    },
    {
      sequelize,
      modelName: 'AdmissionLead',
      underscored: true,
    }
  );

  return AdmissionLead;
};