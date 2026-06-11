'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Timetables', {
      timetable_id: {
        type: Sequelize.STRING(36),
        primaryKey: true,
        allowNull: false
      },
      batch_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'Batches',
          key: 'batch_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      subject_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'Subjects',
          key: 'subject_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      teacher_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'Teachers',
          key: 'teacher_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      class_room_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'ClassRooms',
          key: 'class_room_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      day_of_week: {
        type: Sequelize.STRING,
        allowNull: false
      },
      start_time: {
        type: Sequelize.TIME,
        allowNull: false
      },
      end_time: {
        type: Sequelize.TIME,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive'),
        defaultValue: 'active'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Timetables');
  }
};