// 1. Import required packages
import express from 'express';
import cors from 'cors';

// 2. Create an instance of an Express app
const app = express();
const PORT = 5000; // We'll use port 5000 for the backend

// 3. Apply middleware
app.use(cors()); // Allows cross-origin requests from our frontend
app.use(express.json()); // Allows the server to understand JSON data

// 4. Define a simple test route
app.get('/api', (req, res) => {
  res.json({ message: "Hello from the backend! 👋" });
});

// 5. Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});