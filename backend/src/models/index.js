// Models index
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Sequelize, DataTypes } from 'sequelize';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = {};

// Temporary config (Student 2 later database.js se connect karega)
const sequelize = new Sequelize(
  process.env.DB_NAME || 'CIMS',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'dipanshu@1811',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
  }
);

const files = fs
  .readdirSync(__dirname)
  .filter(
    (file) =>
      file !== 'index.js' &&
      file.endsWith('.js')
  );

import { pathToFileURL } from 'url';

for (const file of files) {
  const modelFactory = (await import(pathToFileURL(path.join(__dirname, file)).href)).default;

  const model = modelFactory(
    sequelize,
    DataTypes
  );

  db[model.name] = model;
}

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;