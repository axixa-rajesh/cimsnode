import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class AcademicSession extends Model {
    static associate(models) {
      if (models.Branch) {
        AcademicSession.belongsTo(models.Branch, { foreignKey: 'branch_id' });
      }
      if (models.Batch) {
        AcademicSession.hasMany(models.Batch, { foreignKey: 'session_id' });
      }
    }
  }

  AcademicSession.init(
    {
      session_id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      branch_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      session_name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
      },
      is_current: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active'
      }
    },
    {
      sequelize,
      modelName: 'AcademicSession',
      tableName: 'academic_sessions',
      timestamps: true,
      underscored: true
    }
  );

  return AcademicSession;
};
 