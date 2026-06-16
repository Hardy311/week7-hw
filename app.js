const express = require('express');
const AppError = require('./utils/appError');
const app = express();
const PORT = 3000;

const verifyFuel = id => new Promise(res => setTimeout(() => res(id === 'Falcon-X'), 500));
const checkWeather = () => new Promise(res => setTimeout(() => res(true), 500));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/api/launch/:rocketId', async (req, res, next) => {
  try {
    const ready = await verifyFuel(req.params.rocketId);
    if (!ready) return next(new AppError(`Rocket '${req.params.rocketId}' not found`, 404));
    await checkWeather();
    res.status(200).json({ status: 'success', telemetry: { rocket: req.params.rocketId, status: 'GO FOR LAUNCH' } });
  } catch (err) {
    next(err);
  }
});

app.all('*', (req, res, next) => next(new AppError(`Can't find ${req.originalUrl}`, 404)));

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  res.status(err.statusCode).json({ status: err.status, message: err.message });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
