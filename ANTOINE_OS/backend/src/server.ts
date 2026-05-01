import express from 'express';
import cors from 'cors';
import { api } from './routes/api.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', api);

app.listen(4321, () => console.log('ANTOINE OS backend on http://localhost:4321'));
