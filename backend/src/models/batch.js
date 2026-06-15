import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Batch extends Model {
    static associate(models) {
      if (models.Branch) {
        Batch.belongsTo(models.Branch, { foreignKey: 'branch_id' });
      }
      if (models.Course) {
        Batch.belongsTo(models.Course, { foreignKey: 'course_id' });
      }
      if (models.AcademicSession) {
        Batch.belongsTo(models.AcademicSession, { foreignKey: 'session_id' });
      }
    }
  }

  Batch.init({
    batch_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    branch_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    course_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    session_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    batch_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    batch_code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    batch_mode: {
      type: DataTypes.ENUM('offline', 'online', 'hybrid'),
      allowNull: false
    },
    start_date: DataTypes.DATEONLY,
    end_date: DataTypes.DATEONLY,
    capacity: DataTypes.INTEGER,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Batch',
    tableName: 'batches',
    timestamps: true,
    underscored: true
  });

  return Batch;
};