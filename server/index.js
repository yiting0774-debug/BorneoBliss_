const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
require('dotenv').config(); 

const app = express();
const port = process.env.PORT || 5174; 
const apiSecret = process.env.API_SECRET || 'default_secret';

app.use(cors());
app.use(express.json()); 
app.use('/uploads', express.static('uploads'));

//Database connection
const db = mysql.createConnection({
  host: 'sql205.infinityfree.com',
  user: 'f0_38755143',
  password: 'BorneoBliss',
  database:'if0_38755143_borneobliss'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL')
});

//Register 
app.get('/register', (req, res) => {
  res.send('This is the registration page for reguster. Use POST to register.');
});

app.post('/register', async (req,res) => {
  const {username, password } = req.body;

  if (!username || ! password ) {
    return res.json({ success: false, message: 'Username and password required'});
  }

  const query= 'SELECT * from users WHERE username = ?';
  db.query(query, [username], async (err, results) => {
    if (err) {
      return res.json({ success: false, message: 'Server error' });
    }

    if (results.length > 0) {
      return res.json({ success: false, message: 'Server error' });
      }

  // Hash the password
  const hash = await bcrypt.hash(password, 15);

  // Insert the new user into the database
  const insertQuery = 'INSERT INTO users (username, password) VALUES (?, ?)';

  db.query(insertQuery, [username, hash], (err, results) => {
    if (err) { 
      return res.json ({ success: false, message: 'Error registering user'});
   }
      res.json ({ sucess: 'true', message: 'A ccount registered succesfully'});
    });
  });
});


// Admin_registration
app.get('/register_admin', (req, res) => {
  res.send('This is the registration page for admin. Use POST to register.');
});

app.post('/register_admin',async(req,res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;
  
  if(!admin_name || !admin_phone || !admin_email || !admin_password) {
    return res.json({message: 'All fields are required'});
  }
  
  try {
    const hash= await bcrypt.hash(admin_password,10);
    const sql = 'INSERT INTO admins (name, phone, email,password) VALUES (?,?,?,?)';
    db.query(sql, [admin_name,admin_phone, admin_email, hash],(err,result) =>{
      if(err){
        return res.json({ message:'Failed to register admin. '});
      }
      res.json({ message: 'Admin registered successflly'});
    });
  } catch (err) {
      res.json({ message:'server error. '});
   }
});

// Personal_regis
app.get('/register_personal', (req, res) => {
  res.send('This is the registration page for personal users. Use POST to register.');
});

app.post('/register_personal',async (req,res) => {
  try{
    const account_type = req.body.personal_registration ? 1: req.body.business_registration ? 2: null;

    if (!account_type) {
      return res.json({message: 'Invalid registration type'});
    }

    const {name,phone,email,country,travel_interest,password} = req.body;

    const hash = await bcrypt.hash(password,10);
    const profile_picture = req.file ? req.file.path: '';

    db.query(
      'INSERT INTO registrations (account_type) VALUES (?)',
      [account_type],
      (err,result) => {
        if (err) {
          return res.json({ message: 'Error inserting into registrations', error:err});
        }

        const registration_id = result.insertId;

        const sql = 'INSERT INTO users (name, phone, email, country, profile_picture, travel_interest, password, registration_id) VALUES (?,?,?,?,?,?,?,?)';
        
        const values = [name, phone, email, country, profile_picture, travel_interest, password, registration_id];

        db.query(sql,values, (err2) => {
          if (err2) {
            return res.json ({ message: 'Error inserting into users', error: err2 });
          }
            return res.json ({ message: 'Registration successful'});
         });
      }
    );
  } catch (err) {
    console.error(err);
    res.json({message:'server error', error: err});
  }
});

//business Regis
app.get('/register_business', (req, res) => {
  res.send('This is the registration page for business users.');
});

app.post('/register_business' ,async (req,res) => {
  const{company_name, business_reg_number, phone, email, business_type, description, account_manager, password } = req.body;

  if( !company_name || !business_reg_number || !phone || !email || !business_type || !description || !account_manager || !password) {
    return res.json({ error: 'All fields are required' });
  }

  try{
    const hash = await bcrypt.hash(password,10);

    db.query(
      'INSERT INTO registrations (account_type) VALUES (?)',
      [account_type],
      (err,result) => {
        if (err) {
          return res.json({ message: 'Error inserting into registrations', error:err });
        }

        const registration_id = result.insertId;

        const sql = 'INSERT INTO business (company_name, business_reg_number, phone, email, business_type, description, account_manager, password, registration_id) VALUES (?,?,?,?,?,?,?,?,?)';
        
        const values = [company_name, business_reg_number, phone, email, business_type, description, account_manager, password, registration_id];

        db.query(sql,values, (err2) => {
          if (err2) {
            return res.json ({ message: 'Error inserting business', error: err2 });
          }
            return res.json ({ message: 'Business registration successful'});
         });
      });
  } catch (err) {
    console.error(err);
    res.json({message:'server error', error: err});
  }
});

//Login
app.post('/login', (req, res) => { 
  const {username, password} = req.body;

  if (!username || !password) {
    return res.json ({ success: false, message: ' Username and Password requred '})
  }

  const query = 'SELECT * FROM users WHERE username = ?';
  db.query(query, [username], async (err, results) => {
    if (err) { return res.json ({ success: false, message: 'Server error' }); }
    if (results.length === 0) {
      return res.json ({ success: false, message: 'User not found' });
    }
  
  const user = results[0];
  //Compare provided password with the hashed password
  const match = await bcrypt.compare (password, user.password);

  if (match){
    return res.json({success: true, message: 'Login successful', user: found});
  } else {
    res.json({success: false, message: 'Invalid username or password'});
   }
 });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

