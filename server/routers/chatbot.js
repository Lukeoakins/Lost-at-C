
const { Router } = require('express');

const chatbotController = require('../controllers/chatbot.js');

const chatbotRouter = Router();

chatbotRouter.post('/ask', chatbotController.chat);



module.exports = chatbotRouter;
