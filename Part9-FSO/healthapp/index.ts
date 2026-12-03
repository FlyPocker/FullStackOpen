import express from 'express';
import {calculateBmi} from './bmiCalculator.ts';
import {calculateExercises} from './exerciseCalculator.ts';
const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (_req, res) => {
  const { height: heightQuery, weight: weightQuery } = _req.query;
  if (typeof heightQuery !== 'string' || typeof weightQuery !== 'string') {
    return res.status(400).send({ error: 'malformatted parameters' });
  }

  const height = Number(heightQuery);
  const weight = Number(weightQuery);
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    return res.status(400).send({ error: 'malformatted parameters' });
  }

  return res.send({ height, weight, bmi: calculateBmi(height, weight) });
});

app.post('/exercises', (_req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { daily_exercises, target } = _req.body;
  if (!daily_exercises || !target) {
    return res.status(400).send({ error: 'parameters missing' });
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!Array.isArray(daily_exercises) || !daily_exercises.every((day: any) => typeof day === 'number') || typeof target !== 'number') {
    return res.status(400).send({ error: 'malformatted parameters' });
  }
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument 
  const result = calculateExercises(daily_exercises, target);
  return res.send(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});