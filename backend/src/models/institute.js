import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Institute extends Model {
    static associate(models) {
      if (models.Branch) {
        Institute.hasMany(models.Branch, { foreignKey: 'institute_id' });
      }
    }
  }

  Institute.init({
    institute_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    institute_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    institute_code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    website: DataTypes.STRING,
    address: DataTypes.TEXT,
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Institute',
    tableName: 'institutes',
    timestamps: true,
    underscored: true
  });

  return Institute;
};