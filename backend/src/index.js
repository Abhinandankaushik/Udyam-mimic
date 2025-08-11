const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateFormData } = require('./validation');
const cors  = require('cors')


const PORT = process.env.PORT || 4000;

const prisma = new PrismaClient();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "*"
}))


app.get('/', (req, res) => res.send('Welcome to the API!'));

app.post('/api/submit', async (req, res) => {
  const data = req.body;
  const validationErrors = validateFormData(data);
  if (Object.keys(validationErrors).length > 0) {
    return res.status(400).json({ errors: validationErrors });
  }

  try {
    await prisma.submission.create({ data });
    res.status(201).json({ message: 'Submission successful' });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});


app.listen(PORT, () => console.log('Server running on port ', PORT));