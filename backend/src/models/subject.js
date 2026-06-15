import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Subject extends Model {
    static associate(models) {
      if (models.Course) {
        Subject.belongsTo(models.Course, { foreignKey: 'course_id' });
      }
    }
  }

  Subject.init({
    subject_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    course_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    subject_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    subject_code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: DataTypes.TEXT,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Subject',
    tableName: 'subjects',
    timestamps: true,
    underscored: true
  });

  return Subject;
};