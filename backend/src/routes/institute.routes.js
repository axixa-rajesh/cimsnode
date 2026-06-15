import express from 'express';
import instituteController from '../controllers/institute.controller.js';

const router = express.Router();

router.get('/', instituteController.getAll);
router.post('/', instituteController.create);
router.put('/:id', instituteController.update);

export default router;