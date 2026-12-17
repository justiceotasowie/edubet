import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';


// Define the application environment
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'production';

// Define the port number the server will listen on
const PORT = process.env.PORT || 3002;

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Tell Express where to find your templates
app.set('views', path.join(__dirname, 'src/views'));


/**
  * Configure Express middleware
  */

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  console.log(`Serving index.ejs for request: ${req.url}`);
  const title = 'Home';
  res.render('index', {title});
});

app.get('/easy', (req, res)=>{
  const title ='Easy Mode';
res.render('easy', {title} );
});
app.get('/intermediate', (req, res)=>{
  const title ='Intermediate Mode';
res.render('intermediate', {title} );
});
app.get('/hard', (req, res)=>{
  const title ='Hard Mode';
res.render('hard', {title} );
});



app.listen(PORT, () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
  console.log(`Environment: ${NODE_ENV}`);
});