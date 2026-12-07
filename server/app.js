const express = require('express')
const cors = require('cors')

const userRouter = require('./routers/user');
const childRouter = require('./routers/child');
const chatbotRouter = require('./routers/chatbot')
const activityRouter = require("./routers/activity");
const placeRouter = require("./routers/place");
const favouriteRouter = require("./routers/favourite")
// const questionRouter = require('./routers/question');
// const statRouter = require('./routers/stat');

const app = express()
app.use(cors())
//app.use(logger)
app.use(express.json())
const path = require("path");

app.use(express.static(path.join(__dirname, '../client')));

app.get("/", (req, res) => {
    res.redirect("/html/login.html");
});


app.use('/users', userRouter)
app.use('/children', childRouter)
app.use('/chatbot',chatbotRouter)
app.use("/activities",activityRouter);
app.use("/places",placeRouter);
app.use("/favourites",favouriteRouter);
// app.use('/question',questionRouter)
// app.use('/stats',statRouter)


module.exports = app
