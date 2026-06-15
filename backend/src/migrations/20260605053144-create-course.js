export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cours', {
      course_id: {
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
      course_name: {
        type: Sequelize.STRING
      },
      course_code: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT
      },
      duration_months: {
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
    await queryInterface.dropTable('cours');
  }
};