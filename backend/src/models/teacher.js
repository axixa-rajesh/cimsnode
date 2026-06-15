import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Teacher extends Model {
    static associate(models) {
      if (models.Branch) {
        Teacher.belongsTo(models.Branch, { foreignKey: 'branch_id' });
      }
      if (models.User) {
        Teacher.belongsTo(models.User, { foreignKey: 'user_id' });
      }
    }
  }

  Teacher.init({
    teacher_id: {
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
    employee_code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    full_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    qualification: DataTypes.STRING,
    joining_date: DataTypes.DATEONLY,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Teacher',
    tableName: 'teachers',
    timestamps: true,
    underscored: true
  });

  return Teacher;
};