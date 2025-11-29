
// import 'dotenv/config';
// import express from 'express';
// import cors from 'cors';
// import userRouter from './routes/userRoutes.js';
// import connectDB from './configs/mongodb.js';
// import imageRouter from './routes/imageRoutes.js';

// // App Config
// const PORT = process.env.PORT || 4000;
// const app = express();
// await connectDB();

// // Intialize Middlewares
// app.use(express.json());
// app.use(cors({
//   origin: 'http://localhost:5173', // ✅ Replace with your deployed frontend URL
//   credentials: true
// }));

// // API routes
// app.use('/api/user', userRouter);
// app.use('/api/image', imageRouter);

// app.get('/', (req, res) => res.send("API Working"));

// app.listen(PORT, () => console.log('Server running on port ' + PORT));


import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import connectDB from './configs/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

// // App Config
// const PORT = process.env.PORT || 4000;
// const app = express();

// // Connect to MongoDB Atlas
// await connectDB();

// // CORS Setup — allow both localhost AND Netlify
// app.use(cors({
//   origin: [
//     "http://localhost:5173",             // local frontend
//     process.env.FRONTEND_URL            // Netlify frontend (from env)
//   ],
//   credentials: true
// }));

// // Middleware
// app.use(express.json());

// // API routes
// app.use('/api/user', userRouter);
// app.use('/api/image', imageRouter);

// // Test route
// app.get('/', (req, res) => res.send("API Working"));

// app.listen(PORT, () => console.log('Server running on port ' + PORT));


// App Config
const app = express();

// Connect to MongoDB Atlas
await connectDB();

// CORS Setup — allow both localhost AND Netlify
app.use(cors({
  origin: [
    "http://localhost:5173",
    process.env.FRONTEND_URL
  ],
  credentials: true
}));

// Middleware
app.use(express.json());

// API routes
app.use('/api/user', userRouter);
app.use('/api/image', imageRouter);

// Test route
app.get('/', (req, res) => res.send("API Working"));

// IMPORTANT: Get PORT at runtime (Railway fix)
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
