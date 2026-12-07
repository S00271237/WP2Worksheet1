import express, {Application, Request, Response} from "express" ; 

import carRoutes from './routes/cars';

import { env } from "./config/env";

import { connectDB } from "./config/database";

import {authenticateKey} from './middleware/auth.middleware';

import { middleware } from './middleware/middleware';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import  cors  from "cors";
import { errorHandler } from "./middleware/error.middleware";
import cookieParser from "cookie-parser";
import authRoutes from './routes/auth';
 


//const PORT = process.env.PORT || 3120; 

const port = env.port

const app: Application = express(); 




app.get("/ping", async (_req : Request, res: Response) => { 

  res.json({ 

  message: "hello from David"  

  }); 

});
app.get("/pong", (_req : Request, res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, res: Response) => {
    console.log("Received request to /pung");
     throw new Error("Simulated error in /pung route");
});

 app.use(
'/api-docs',
swaggerUi.serve,
swaggerUi.setup(swaggerSpec)
);

const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

};



startServer();

app.use(cors( {origin: env.corsOrigin,   
    credentials: true}))
app.use(express.json());
app.use(cookieParser());
app.use(middleware, carRoutes);
app.use(authenticateKey);



app.use('/api/v1/auth', authRoutes);

app.use('/api/v1/cars', carRoutes)

app.use(errorHandler);
// Special code to add a delay - remove later

app.use((_req, _res, next) => setTimeout(next, 2000));




export { app };