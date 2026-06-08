const express = require('express');
const app = express();
const PORT = 3003;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.json({ message: 'Notification Service is running' });
});

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});