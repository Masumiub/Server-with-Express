
import express, {Request, Response} from 'express';
import {Pool} from 'pg';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path: path.join(process.cwd(), '.env')});

const app = express()
const port = 8080

const pool = new Pool({
    connectionString: `${process.env.CONNECTION_STRING}`
});

const initDB = async() => {

    await pool.query(`CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, 
        name VARCHAR(100) NOT NULL, 
        email VARCHAR(150) UNIQUE NOT NULL,
        age INT NOT NULL,
        phone VARCHAR(15),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW())`
        ); 

        await pool.query(`CREATE TABLE IF NOT EXISTS todos (
            id SERIAL PRIMARY KEY, 
            user_id INT REFERENCES users(id) ON DELETE CASCADE,
            title VARCHAR(100) NOT NULL,
            description TEXT,
            completed BOOLEAN DEFAULT FALSE,
            due_date DATE,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW())`
            );
    console.log('Connected to the database and ensured users table exists');
}

initDB();


//parse JSON bodies, middleware, express is not able to parse JSON body by default
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World! This is a TypeScript Express server.')
})

app.post('/', (req: Request, res: Response) => {
    console.log(req.body);

    res.status(200).json({ message: 'POST request to the / endpoint received successfully' });

  //res.send('POST request to the /data endpoint')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
