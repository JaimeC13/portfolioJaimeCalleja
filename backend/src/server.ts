import express from 'express';
import morgan from 'morgan';
import { db } from './config/db';
import profileRouter from './routers/profileRouter';
import projectsRouter from './routers/projectsRouer';
import technologiesRouter from './routers/technologiesRouter';
import authRouter from './routers/authRouter';



const app = express();


app.use(morgan('dev'));
app.use(express.json());

async function connectDB() {

    try{
        await db.authenticate();
        db.sync();
        console.log('Database connected');  
    }

    catch(error){
        console.error('error in database connection:', error);
    }
}
 
connectDB();


app.use('/api/profile', profileRouter  );
app.use('/api/projects', projectsRouter );
app.use('/api/technologies', technologiesRouter);
app.use('/api/auth', authRouter);



export default app;