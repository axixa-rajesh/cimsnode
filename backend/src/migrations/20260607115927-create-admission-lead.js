'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AdmissionLeads', {
      lead_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        primaryKey: true
      },
      branch_id: {
        type: Sequelize.STRING(36),
        allowNull: false,
        references: {
          model: 'Branches',
          key: 'branch_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      student_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      parent_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING
      },
      course_interest: {
        type: Sequelize.STRING,
        allowNull: false
      },
      lead_status: {
        type: Sequelize.ENUM('new', 'follow_up', 'converted', 'closed'),
        defaultValue: 'new'
      },
      remarks: {
        type: Sequelize.TEXT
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
    await queryInterface.dropTable('AdmissionLeads');
  }
};