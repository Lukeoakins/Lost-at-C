const { Router } = require('express');

const userController = require('../controllers/user.js');
const jwtAuthorise = require('../middleware/jwtAuth.js')

const userRouter = Router();

userRouter.get('/me', jwtAuthorise, userController.me);
userRouter.get('/preferences', userController.getAllUserPreferences);
userRouter.get('/:username', userController.getUserId);
userRouter.post("/register", userController.register);
userRouter.post("/login", userController.login);
userRouter.post('/:userId/preferences', userController.createUserPreference);
userRouter.patch('/:userId/preferences', userController.updateUserPreference);


module.exports = userRouter;