import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Course extends Model {
    static associate(models) {
      if (models.Branch) {
        Course.belongsTo(models.Branch, { foreignKey: 'branch_id' });
      }
      if (models.Subject) {
        Course.hasMany(models.Subject, { foreignKey: 'course_id' });
      }
      if (models.Batch) {
        Course.hasMany(models.Batch, { foreignKey: 'course_id' });
      }
    }
  }

  Course.init({
    course_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    branch_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    course_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    course_code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: DataTypes.TEXT,
    duration_months: DataTypes.INTEGER,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Course',
    tableName: 'courses',
    timestamps: true,
    underscored: true
  });

  return Course;
};