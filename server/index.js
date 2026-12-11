require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(
  cors({
    origin: [
      'http://localhost:3000',
      /\.vercel\.app$/, // allow any vercel deployment
    ],
    credentials: true,
  })
);
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));
app.use('/expenses', require('./routes/expenses'));

app.get('/', (req, res) =>
  res.json({ message: 'Expense Tracker API running with MongoDB' })
);

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
