const express = require('express');
const AppError = require('./utils/appError');

const app = express();
app.use(express.json());

const users = [{ id: 1, name: 'Ahmed' }];

const catchAsync = fn => (req, res, next) => fn(req, res, next).catch(next);

app.get('/api/users/:id', catchAsync(async (req, res, next) => {
  const user = users.find(u => u.id === parseInt(req.params.id, 10));
  if (!user) return next(new AppError('User not found', 404));
  res.status(200).json({ status: 'success', data: user });
}));

app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (err.isOperational) {
    res.status(err.statusCode).json({ status: err.status, message: err.message });
  } else {
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Something went wrong' });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));