export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('batches', {
      batch_id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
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
      course_id: {
        type: Sequelize.UUID,
        references: {
          model: 'courses',
          key: 'course_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      session_id: {
        type: Sequelize.UUID,
        references: {
          model: 'academic_sessions',
          key: 'session_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      batch_name: {
        type: Sequelize.STRING
      },
      batch_code: {
        type: Sequelize.STRING
      },
      batch_mode: {
        type: Sequelize.ENUM('offline', 'online', 'hybrid')
      },
      start_date: {
        type: Sequelize.DATEONLY
      },
      end_date: {
        type: Sequelize.DATEONLY
      },
      capacity: {
        type: Sequelize.INTEGER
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
    await queryInterface.dropTable('batches');
  }
};