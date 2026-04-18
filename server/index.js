require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected → osme'))
  .catch(err => { console.error(err); process.exit(1); });

app.use('/api/hero-banner', require('./routes/heroBanner'));
app.use('/api/products',    require('./routes/products'));
app.use('/api/families',    require('./routes/families'));
app.use('/api/journal',     require('./routes/journal'));
app.use('/api/newsletter',  require('./routes/newsletter'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
