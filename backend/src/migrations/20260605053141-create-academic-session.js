export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('academic_sessions', {
      session_id: {
        type: Sequelize.UUID,
        references: {
          model: 'academic_sessions',
          key: 'session_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      branch_id: {
        type: Sequelize.UUID,
        references: {
          model: 'branch',
          key: 'branch_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      session_name: {
        type: Sequelize.STRING
      },
      start_date: {
        type: Sequelize.DATEONLY
      },
      end_date: {
        type: Sequelize.DATEONLY
      },
      is_current: {
        type: Sequelize.BOOLEAN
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
    await queryInterface.dropTable('academic_sessions');
  }
};