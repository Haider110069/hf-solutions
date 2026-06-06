require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./src/config/db');
const publicRoutes = require('./src/routes/public');
const adminAuthRoutes = require('./src/routes/adminAuth');
const adminCrudRoutes = require('./src/routes/adminCrud');
const userAuthRoutes = require('./src/routes/userAuth');
const userRoutes = require('./src/routes/user');
const uploadRoute = require('./src/routes/upload');
const { ensureSeeded } = require('./src/utils/ensureSeeded');

const app = express();
const PORT = process.env.PORT || 5000;
const rootDir = __dirname;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(express.static(rootDir));

// Serve uploaded images publicly
app.use('/.uploads', express.static(path.join(rootDir, '.uploads')));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'HF Solutions API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/public', publicRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/upload', uploadRoute);
app.use('/api/admin', adminCrudRoutes);
app.use('/api/user/auth', userAuthRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(rootDir, 'HF Solutions.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(rootDir, 'admin', 'index.html'));
});

app.get('/admin/panel', (req, res) => {
  res.sendFile(path.join(rootDir, 'admin', 'panel.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(rootDir, 'user', 'login.html'));
});

app.get('/profile', (req, res) => {
  res.sendFile(path.join(rootDir, 'user', 'profile.html'));
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

async function startServer() {
  try {
    await connectDB();
    await ensureSeeded();
    app.listen(PORT, () => {
      console.log(`HF Solutions server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
