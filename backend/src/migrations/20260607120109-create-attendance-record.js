'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AttendanceRecords', {
      attendance_record_id: {
        type: Sequelize.STRING(36),
        primaryKey: true,
        allowNull: false
      },
      attendance_session_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'AttendanceSessions',
          key: 'attendance_session_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      student_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'Students',
          key: 'student_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      attendance_status: {
        type: Sequelize.ENUM('present', 'absent', 'late'),
        allowNull: false
      },
      remarks: {
        type: Sequelize.TEXT
      },
      marked_by: {
        type: Sequelize.STRING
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
    await queryInterface.dropTable('AttendanceRecords');
  }
};