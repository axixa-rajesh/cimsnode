import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Student extends Model {
    static associate(models) {
      if (models.Branch) {
        Student.belongsTo(models.Branch, { foreignKey: 'branch_id' });
      }
      if (models.User) {
        Student.belongsTo(models.User, { foreignKey: 'user_id' });
      }
    }
  }

  Student.init({
    student_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    branch_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    admission_no: {
      type: DataTypes.STRING,
      allowNull: false
    },
    roll_no: DataTypes.STRING,
    full_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other')
    },
    dob: DataTypes.DATEONLY,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    address: DataTypes.TEXT,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Student',
    tableName: 'students',
    timestamps: true,
    underscored: true
  });

  return Student;
};