import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Branch extends Model {
    static associate(models) {
      if (models.Institute) {
        Branch.belongsTo(models.Institute, { foreignKey: 'institute_id' });
      }
      if (models.AcademicSession) {
        Branch.hasMany(models.AcademicSession, { foreignKey: 'branch_id' });
      }
      if (models.Course) {
        Branch.hasMany(models.Course, { foreignKey: 'branch_id' });
      }
      if (models.Student) {
        Branch.hasMany(models.Student, { foreignKey: 'branch_id' });
      }
      if (models.Teacher) {
        Branch.hasMany(models.Teacher, { foreignKey: 'branch_id' });
      }
    }
  }

  Branch.init({
    branch_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    institute_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    branch_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    branch_code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    address: DataTypes.TEXT,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Branch',
    tableName: 'branches',
    timestamps: true,
    underscored: true
  });

  return Branch;
};