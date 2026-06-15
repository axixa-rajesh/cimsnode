import 'dotenv/config';
import app from './app.js';
import db from './src/models/index.js';

const PORT = process.env.PORT || 5000;

// Simple DB Connection Test
try {
  await db.sequelize.authenticate();
  console.log('Database connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
