const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const CryptoJS = require('crypto-js');
require('dotenv').config(); 

const app = express();
const port = process.env.PORT || 5174; 
const apiSecret = process.env.API_SECRET || 'default_secret';

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));


// Connect to the database
const db = mysql.createConnection({
  host: '127.0.0.1', 
  port: 3307,
  user: 'root', 
  password: '', 
  database: 'borneobliss' 
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database: ' + err.stack);
    return;
  }
  console.log('Connected to the database with ID ' + db.threadId);
});

//Admin dashboard
//example temporary
const adminData = {
  admin: {
    name:  "Admin Name",
    email: "admin@example.com"
},
tourCount: "" ,
bookingCount: "",
paymentCount: "",
feedbackCount:"",
userCount: "",
businessCount: ""
};

app.post('/admin_dashboard',(req,res) => {
  return res.json(adminData);
})

app.get('/', (req,res) => {
  res.send('Admin Dashboard is running successfully.');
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
app.get('/register_admin', (req,res) => {
  res.send('Test route is working');
});

app.post('/register_admin', async (req,res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;
  
  if(!admin_name || !admin_phone || !admin_email || !admin_password) {
    return res.json({message: 'All fields are required'});
  }
  
  try {

    const bytes =CryptoJS.AES.decrypt(admin_password, SECRET_KEY);
    const descryptedPassword = bytes.toString(CryptoJS.enc.Utf8);

    if(!descryptedPassword){
      return res.json({message: 'Invalid encrypted password'});
    }

    const hash= await bcrypt.hash(admin_password,10);
    const sql = 'INSERT INTO admins (name, phone, email,password) VALUES (?,?,?,?)';

    const adminData ={
      admin_name,
      admin_phone,
      admin_email,
      admin_password: hash,
    };
    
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
        
        const values = [name, phone, email, country, profile_picture, travel_interest, hash, registration_id];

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
        
        const values = [company_name, business_reg_number, phone, email, business_type, description, account_manager, hash, registration_id];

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
    return res.json({success: true, message: 'Login successful', user});
  } else {
    res.json({success: false, message: 'Invalid username or password'});
   }
 });
});



//Add tour
app.post('/add_tour', async (req,res) => {
  const {name, description, price } = req.body;
  const image= req.file;

  if (!name || !description || !price ){
    return res.json({success: false, message:'All fields are required. '});
  }

  console.log('New tour added: ',
    {name, description, price, image: image.filename, });
  return res.json({success:true, message: 'Tour uploaded successfully! '});
});

//Edit tour
app.post('/edit_tour', async (req,res) => {
  const {tour_id, name, description, price } = req.body;

  if (!tour_id || !name || !description || !price ){
    return res.json({success: false, message:'All fields are required. '});
  }

  try {
    const query = 'UPDATE tours SET name = ?, description = ?, price = ? WHERE tour_id = ?';
    const params = [name, description, price, tour_id];
    const result = await db.query(query,params);
 
  if (result.affectedRows > 0) {
      return res.json({ success: true, message: 'Tour updated successfully!' });
    } else {
      return res.json({ success: false, message: 'Tour not found.' });
    }
  } catch (error) {
    console.error('Error updating tour:', error);
    return res.json({ success: false, message: 'Database error occurred.' });
  }
});


//Delete Tour
app.get('/delete_tour', async (req,res) => {
  const tourId = req.query.id;

  if (!tourId ){
    return res.send( 'No tour ID is found');
  }

  db.query("SELECT image_path FROM tours WHERE tour_id = ?", [tourId], (err, results) => {

    if (err) {
    return res.send ("Database error:" + err);
    }

    if (results.length === 0) {
      return res.send("Tour not found");
    }

    db.query("DELETE FROM tours WHERE tour_id = ?", [tourId], (deleteErr) => {

        if (deleteErr) {
          return res.send("Tour and image deleted unsuccessful." + deleteErr);
        }
        return res.send("Tour and imaged delete successfully");
      });
    });
  });


// Book Tour
app.post('/book_tour', (req, res) => {
  const {
    user_id,
    tour_id,
    ticket_count,
    check_in_date,
    check_out_date,
    bulk_order,
  } = req.body;

  if (!user_id || !tour_id || !ticket_count || !check_in_date || !check_out_date) {
    return res.json({ error: 'Missing required fields' });
  }

  const query = `
    INSERT INTO bookings (user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order || 0],
    (err, result) => {
      if (err) {
        console.error('Error inserting booking:', err);
        return res.json({ error: 'Failed to book tour' });
      }

      return res.json({ message: 'Tour booked successfully', booking_id: result.insertId });
    }
  );
});

//Book Comfirmation
app.post('/book_comfirmation', (req, res) => {
  const {
    tour_id,
    ticket_count,
    check_in_date,
    check_out_date,
    bulk_order,
  } = req.body;

  const sql = `
    INSERT INTO bookings (tour_id, ticket_count, check_in_date, check_out_date, bulk_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [tour_id, ticket_count, check_in_date, check_out_date, bulk_order],
    (err, result) => {
      if (err) {
        console.error('Error booking:', err);
        return res.json({ error: 'Booking failed' });
      }
      res.json({message: 'Booking saved successfully'});
    }
   );
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

