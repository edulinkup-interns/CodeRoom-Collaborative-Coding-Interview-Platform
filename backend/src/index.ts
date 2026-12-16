import express, { type Express, type Request, type Response } from 'express';
import dotenv from 'dotenv';

const app: Express = express();
const port = 3000;

dotenv.config({
    path: './.env'
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.post('/test', (req: Request, res: Response)=>{
  res.send("test route work")
})