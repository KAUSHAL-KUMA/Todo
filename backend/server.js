import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './db/database.js';
import todoRoute from './route/todo.route.js';
import userRoute from './route/user.route.js';

const app = express();
dotenv.config();
connectDB();

app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ['POST', 'GET', 'PUT', 'DELETE'],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('api working...kaushal');
// });

app.use('/todo', todoRoute);
app.use('/user', userRoute);

const port = process.env.PORT || 9000;

app.listen(port, () => {
  console.log(`server run at http://localhost:${port}`);
});
