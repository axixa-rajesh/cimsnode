import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class ClassRoom extends Model {
    static associate(models) {}
  }

  ClassRoom.init(
    {
      class_room_id: {
        type: DataTypes.STRING(36),
        primaryKey: true,
        allowNull: false,
      },
      branch_id: {
        type: DataTypes.STRING(36),
        allowNull: false,
      },
      room_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      room_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      capacity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      modelName: 'ClassRoom',
      underscored: true,
    }
  );

  return ClassRoom;
};