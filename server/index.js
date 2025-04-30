const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const CryptoJS = require('crypto-js');
require('dotenv').config(); 

const app = express();
const port = process.env.PORT || 5174; 
const API_SECRET = process.env.API_SECRET;

const corsOptions = {
  origin: 'http://localhost:5173', // Ensure this matches your frontend URL
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],  // You may add other headers if needed
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to the database
const db = mysql.createConnection({
  host: 'hopper.proxy.rlwy.net', 
  port: 34492,
  user: 'root', 
  password: 'bScflNnBOXzuePoyAydVKuUczVGJpaPL', 
  database: 'railway' 
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database: ' + err.stack);
    return;
  }
  console.log('Connected to the database with ID ' + db.threadId);
});

// Set up Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    const fileExtension = path.extname(file.originalname); // Get file extension
    const filename = Date.now() + fileExtension; // Create a unique filename
    cb(null, filename); 
  },
});

const upload = multer({ storage: storage });

/*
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

app.get('/', (req,res) => {
  res.send('Admin Dashboard is running successfully.');
});
*/


//User Management

// POST update user endpoint
app.post('/user_management', (req, res) => {
  const { user_id, name, phone, email, country, is_admin } = req.body;

  if (!user_id || !name || !email) {
    return res.status(400).json({ message: 'Required fields missing' });
  }

  const query = `
    UPDATE users SET name = ?, phone = ?, email = ?, country = ?, is_admin = ?
    WHERE user_id = ?
  `;

  db.query(query, [name, phone, email, country, is_admin, user_id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error updating user' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User updated successfully!', success: true });
  });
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
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Admin registration route
app.post('/register_admin', async (req, res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;

  // Validate the incoming data
  if (!admin_name || !admin_phone || !admin_email || !admin_password) {
    return res.json({ message: 'All fields are required' });
  }

  try {
    // Decrypt password
    const bytes = CryptoJS.AES.decrypt(admin_password, SECRET_KEY);
    const decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);

    // Hash the decrypted password before saving it to the database
    const hashedPassword = await bcrypt.hash(admin_password, 10);

    // SQL query to insert the new admin data
    const sql = 'INSERT INTO admins (name, phone, email, password) VALUES (?, ?, ?, ?)';

    // Insert into the database
    db.query(sql, [admin_name, admin_phone, admin_email, hashedPassword], (err, result) => {
      if (err) {
        console.error('Database error:', err); // Log error details
        return res.json({ message: 'Failed to register admin due to database error' });
      }

      res.json({ message: 'Admin registered successfully' });
    });
  } catch (err) {
    console.error('Server error:', err); // Log error details
    res.json({ message: 'Server error. Please try again later.' });
  }
});

// Personal_regis
app.post("/api/register_personal", async (req, res) => {
  const { name, phone, email, country, travel_interest, password } = req.body;
  const account_type = 1;

  if (!name || !phone || !email || !country || !travel_interest || !password) {
    return res.json({ message: 'All fields are required' });
  }

  try {
    
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (name, phone, email, country, profile_picture, travel_interest, password, account_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const profile_picture = "";

  db.query(sql,[name, phone, email, country, profile_picture, travel_interest, hashedPassword, account_type],
    (err, result) => {
      if (err) {
        console.error("Registration error:", err);
        return res.json({ message: "Error registration." });
      }
      res.json({ message: "Registration successful!" });
      }
     );
  } catch (err) {
    console.error(err);
    res.json({message:'Server error.'});
  }
});



//business Regis
app.post('/api/register_business' ,async (req,res) => {
  const{name, company_name, business_reg_number, phone, email, business_type, description, account_manager, password } = req.body;
  const account_type = 2;

  if( !company_name || !business_reg_number || !phone || !email || !business_type || !description || !account_manager || !password) {
    return res.json({ error: 'All fields are required' });
  }

  try{

    const hashedPassword = await bcrypt.hash(password,10);
    
    const sql = `
      INSERT INTO users (company_name, business_reg_number, phone, email, business_type, description, account_manager, password, account_type)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.query(sql, [company_name, business_reg_number, phone, email, business_type, description, account_manager, hashedPassword, account_type], 
      (err, result) => {
        if (err) {
          console.error("Registration error:", err);
          return res.json({ message: 'Error inserting into registrations', error:err });
        }
        res.json({message: "Business registration successful"});
      });
  } catch (err) {
    console.error(err);
    res.json({message:'server error', error: err});
  }
});

//Login
app.post('/login', (req, res) => { 
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: 'Username and Password are required' });
  }

  try {
    db.execute('SELECT name, company_name, password FROM users WHERE name = ? OR company_name = ?', [username, username], async (err, results) => {
      if (err) { 
        console.error(err);
        return res.json({ success: false, message: 'Server error' });
      }

      if (results.length > 0) {
        const storedPassword = results[0].password; // Corrected typo from 'storedPassworded'
        const userName = results[0].name || results[0].company_name; // Corrected typo from 'userNmae'

        try {
          // Compare passwords
          const match = await bcrypt.compare(password, storedPassword);

          if (match) {
            // Successful login, return user data (only name in this case)
            return res.json({
              success: true,
              message: 'Login successful',
              user: {
                name: userName, 
              },
            });
          } else {
            return res.json({ success: false, message: 'Invalid username or password' });
          }
        } catch (bcryptError) {
          return res.json({ success: false, message: 'Error comparing passwords' });
        }
      } else {
        return res.json({ success: false, message: 'User not found' });
      }
    });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: 'Unexpected error occurred' });
  }
});


//Mange tour
app.get('/api/manage_tour', (req, res) => {
  db.query('SELECT * FROM tours', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching tours' });
    }
    res.json(results);
  });
});

// Delete a specific tour
app.delete('/api/delete_tours', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tours WHERE tour_id = ?', [id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error deleting tour' });
    }
    res.json({ message: 'Tour deleted successfully' });
  });
});


//Add tour
app.post('/api/add_tour', upload.single('image'), (req, res) => {
  const { name, description, price, place_type } = req.body;

  let image_path = null;
  if (req.file) {
    image_path = `/uploads/${req.file.filename}`;
  }

  const sql = `INSERT INTO tours (name, description, price, image_path, place_type) VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [name, description, price, image_path, place_type], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.json({ success: false, message: 'Database error' });
    }

    res.json({ success: true, message: 'Tour uploaded successfully.' });
  });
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

//Update Tour
app.post("/update_tour", (req, res) => {
  const { tour_id, name, description, price, image_path } = req.body;

  const sql = `
    UPDATE tours
    SET name = ?, description = ?, price = ?, image_path = ?
    WHERE tour_id = ?
  `;

  db.execute(sql, [name, description, price, image_path, tour_id], (err, result) => {
    if (err) {
      console.error("Error updating tour:", err);
      return res.status(500).json({ message: "Error updating tour" });
    }
    res.json({ message: "Tour updated successfully." });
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


// Feedback_Form
app.post('/api/feedback_form', (req, res) => {
  const { user_id, tour_id, rating, comment } = req.body;

  // Validate input fields
  if (!user_id || !tour_id || !rating || !comment) {
    return res.status(400).json({ success: false, message: 'Missing fields.' });
  }

  // Define the SQL query with proper column names for all fields
  const sql = `INSERT INTO feedbacks (user_id, tour_id, rating, comment, submitted_at, rating_date, status) 
               VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'pending')`;  // Default 'pending' status

  db.query(sql, [user_id, tour_id, rating, comment], (err, result) => {
    if (err) {
      console.error('Error inserting feedback:', err);
      return res.status(500).json({ success: false, message: 'Database error.' });
    }

    res.json({ success: true, message: 'Feedback submitted successfully.' });
  });
});


//Feeback Management
app.post('/api/feedback_form', (req, res) => {
  console.log('Received POST data:', req.body); // Log the request data

  const { feedback_id, status, update_status, delete_feedback } = req.body;

  if (update_status) {
    if (!status || !feedback_id) {
      return res.json({ success: false, message: 'Missing fields for status update.' });
    }

    const query = 'UPDATE feedbacks SET status = ? WHERE feedback_id = ?';
    db.query(query, [status, feedback_id], (err, result) => {
      if (err) {
        console.error('Error updating feedback status:', err);
        return res.json({ success: false, message: 'Database error.' });
      }

      res.json({ success: true, message: 'Feedback status updated successfully.' });
    });
  }

  if (delete_feedback) {
    if (!feedback_id) {
      return res.json({ success: false, message: 'Missing feedback ID for deletion.' });
    }

    const query = 'DELETE FROM feedbacks WHERE feedback_id = ?';
    db.query(query, [feedback_id], (err, result) => {
      if (err) {
        console.error('Error deleting feedback:', err);
        return res.json({ success: false, message: 'Database error.' });
      }

      res.json({ success: true, message: 'Feedback deleted successfully.' });
    });
  }
});

//Payment_comfirmation
app.post('/api/payment_confirmation', (req, res) => {
  const { booking_id, total_cost, payment_proof_path } = req.body;

  if (!booking_id || !total_cost || !payment_proof_path) {
    return res.json({ message: 'Booking ID, total cost, and payment proof path are required.' });
  }

  // Simulating the file path instead of actual file upload
  const paymentData = {
    user_id: req.session.user_id || 1, // Simulate user session if not present
    booking_id: booking_id,
    amount: total_cost,
    status: 'Pending',
    payment_proof: payment_proof_path, // Save the file path
    transaction_date: new Date(),
    payment_date: new Date()
  };

  const paymentQuery = 'INSERT INTO payments (user_id, booking_id, amount, status, transaction_date, payment_proof, payment_date) VALUES (?, ?, ?, ?, ?, ?, ?)';
  conn.execute(paymentQuery, [
    paymentData.user_id,
    paymentData.booking_id,
    paymentData.amount,
    paymentData.status,
    paymentData.transaction_date,
    paymentData.payment_proof,
    paymentData.payment_date
  ], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to insert payment.' });
    }

    // Update the booking status to 'Payment Submitted'
    const updateBookingQuery = 'UPDATE bookings SET status = "Payment Submitted" WHERE booking_id = ?';
    conn.execute(updateBookingQuery, [paymentData.booking_id], (updateErr) => {
      if (updateErr) {
        return res.json({ message: 'Failed to update booking status.' });
      }
      res.status(200).json({ message: 'Payment submitted successfully.' });
    });
  });
});


//Verify Payment
app.get("/api/verify_payment", (req, res) => {
  const query = `
    SELECT p.payment_id, p.user_id, p.booking_id, p.amount, p.status, p.transaction_date, 
           p.payment_proof, p.payment_date, u.name AS user_name, b.tour_id, t.name AS tour_name
    FROM payments p
    JOIN users u ON p.user_id = u.user_id
    JOIN bookings b ON p.booking_id = b.booking_id
    JOIN tours t ON b.tour_id = t.tour_id
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch payments" });
    res.json(results);
  });
});

// POST to update payment status
app.post("/api/payments/update", (req, res) => {
  const { payment_id, status } = req.body;
  const allowedStatuses = ["paid", "pending", "failed"];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status selected." });
  }

  const sql = "UPDATE payments SET status = ? WHERE payment_id = ?";
  db.query(sql, [status, payment_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Failed to update status." });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }
    res.json({ message: "Payment status updated successfully!" });
  });
});

//View Booking
app.get("/api/view_bookings", (req, res) => {
  const query = `
    SELECT b.booking_id, b.status, b.booking_date, u.name AS user_name, t.name AS tour_name
    FROM bookings b
    JOIN users u ON b.user_id = u.user_id
    JOIN tours t ON b.tour_id = t.tour_id
    ORDER BY b.booking_date DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch bookings." });
    res.json(results);
  });
});

// POST: Update booking status
app.post("/api/bookings/update", (req, res) => {
  const { booking_id, new_status } = req.body;
  const query = "UPDATE bookings SET status = ? WHERE booking_id = ?";

  db.query(query, [new_status, booking_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Failed to update booking status." });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Booking not found." });
    }
    res.json({ message: "Booking status updated successfully!" });
  });
});


//View Tour
app.get("/api/view_tour", (req, res) => {
  const query = "SELECT name, description, price, image_path FROM tours";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching tours:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

