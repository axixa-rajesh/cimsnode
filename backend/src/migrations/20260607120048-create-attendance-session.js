'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AttendanceSessions', {
      attendance_session_id: {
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
      attendance_date: {
        type: Sequelize.DATE,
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
    await queryInterface.dropTable('AttendanceSessions');
  }
};