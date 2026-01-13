const express = require('express');
require('dotenv').config();
require('./database/connection');

const morgan = require('morgan');
const cors = require('cors');

const testRouter = require('./routes/testRoutes');
const userRouter = require('./routes/userRoutes');
const songRouter = require('./routes/songRoutes');


const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.use(testRouter);
app.use("/api/users", userRouter);
app.use("/api/songs", songRouter);
app.use("/api/playlists", require("./routes/playlistRoutes"));


// serve uploads
app.use('/public/uploads', express.static('public/uploads'));

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Application started successfully at ${port}`);
});
