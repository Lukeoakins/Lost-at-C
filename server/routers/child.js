const { Router } = require('express');

const childController = require('../controllers/child.js');

const childRouter = Router();

childRouter.post('/:userId/create', childController.createChild);

childRouter.post('/:childId/preferences', childController.createChildPreference);

childRouter.patch('/:childId/preferences', childController.updateChildPreference);

module.exports = childRouter;
