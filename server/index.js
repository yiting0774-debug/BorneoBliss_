const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require("nodemailer");
const cookieParser = require("cookie-parser");
const CryptoJS = require('crypto-js');
require('dotenv').config(); 
const stripe = require('stripe')(process.env.STRIPE_PRIVATE_KEY)

const app = express();
const port = process.env.PORT || 5174; 
const API_SECRET = process.env.API_SECRET;

const corsOptions = {
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type'],  
};

app.use(cors({ origin:'http://localhost:5173', credentials: true }));
app.use(cors(corsOptions));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cookieParser()); // for accessing cookies

// Connect to the database
const db = mysql.createConnection({
  host: process.env.DB_HOST, 
  port: process.env.DB_PORT,
  user: process.env.DB_USER, 
  password: process.env.DB_PASS, 
  database: process.env.DB_NAME 
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database: ' + err.stack);
    return;
  }
  console.log('Connected to the database with ID ' + db.threadId);
});

// Ensure 'uploads/' directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

// Different upload handlers
const uploadTourImage = multer({ storage }).single('tour_image');
const uploadTourEdit = multer({ storage }).single('tour_image');


//session for admin
const session = require('express-session');

app.use(session({
  secret: 'borneo-bliss-da-goat',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, 
    httpOnly: true,
    sameSite: 'lax'
  }
}));

//Admin dashboard
app.get('/admin/dashboard', (req, res) => {
  const adminId = req.session.admin?.admin_id;

  if (!adminId) {
    return res.status(401).json({ success: false, message: 'Unauthorized access. Please login.' });
  }

  db.query('SELECT * FROM admins WHERE admin_id = ?', [adminId], (err, adminResults) => {
    if (err) {
      console.error('Admin query error:', err);
      return res.status(500).json({ success: false, message: 'Server error' });
    }

    if (adminResults.length === 0) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    const admin = adminResults[0];

    const dashboardData = {
      admin: { name: admin.name, email: admin.email }
    };

    const countQueries = {
      tourCount: 'SELECT COUNT(*) AS count FROM tours',
      bookingCount: 'SELECT COUNT(*) AS count FROM bookings',
      paymentCount: 'SELECT COUNT(*) AS count FROM payments',
      feedbackCount: 'SELECT COUNT(*) AS count FROM feedbacks',
      userCount: 'SELECT COUNT(*) AS count FROM users WHERE account_type = 1',
      businessCount: 'SELECT COUNT(*) AS count FROM users WHERE account_type = 2'
    };

    const keys = Object.keys(countQueries);
    let completed = 0;

    keys.forEach(key => {
      db.query(countQueries[key], (err, result) => {
        if (err) {
          console.error(`Error fetching ${key}:`, err);
          dashboardData[key] = 0;
        } else {
          dashboardData[key] = result[0].count;
        }
        completed++;
        if (completed === keys.length) {
          res.json({
            success: true,
            ...dashboardData
          });
        }
      });
    });
  });
});


// POST update admin name and email
app.post('/admin/dashboard', (req, res) => {
  const adminId = req.session.admin?.admin_id;
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email required' });
  }

  const updateQuery = 'UPDATE admins SET name = ?, email = ? WHERE admin_id = ?';
  db.query(updateQuery, [name, email, adminId], err => {
    if (err) {
      console.error('Update error:', err);
      return res.status(500).json({ success: false, message: 'Update failed' });
    }
    res.json({ success: true, message: 'Dashboard updated' });
  });
});

//destroy session when admin log out
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully' });
  });
});

// GET users
app.get('/user_management', (req, res) => {
  const query = `SELECT user_id, name, phone, email, country, admin_id FROM users WHERE account_type = '1'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return res.status(500).json({ message: 'Error fetching personal accounts' });
    }
    res.json(results);
  });
});

// POST update user
app.post('/user_management', (req, res) => {
  const { user_id, name, phone, email, country, admin_id } = req.body;  // match admin

  if (!user_id || !name || !email) {
    return res.status(400).json({ message: 'Required fields missing' });
  }

  const adminValue = admin_id ? 1 : 0;

  const query = `
    UPDATE users SET name = ?, phone = ?, email = ?, country = ?, admin_id = ?
    WHERE user_id = ?
  `;

  db.query(query, [name, phone, email, country, admin_id, user_id], (err, result) => {
    if (err) {
      console.error('Error updating user:', err);
      return res.status(500).json({ message: 'Error updating user' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User updated successfully!', success: true });
  });
});


// Business Management API
app.get('/business/management', (req, res) => {
  const query = `SELECT user_id, company_name, business_reg_number, email, phone, account_manager FROM users WHERE account_type = '2'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return res.status(500).json({ message: 'Error fetching business accounts' });
    }
    res.json(results);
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

//Admin_registration
app.post("/admin/registration", async (req, res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(admin_password, 10); // Hash the password

    const sql = "INSERT INTO admins (name, phone, email, password) VALUES (?, ?, ?, ?)";
    db.query(sql, [admin_name, admin_phone, admin_email, hashedPassword], (err, result) => {
      if (err) {
        console.error("Error inserting into database:", err);
        return res.status(500).json({ error: "Failed to register admin" });
      }

      return res.status(200).json({ message: "Admin registered successfully!" });
    });
  } catch (err) {
    console.error("Hashing error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

//Personal_registration
app.get('/personal/registration', (req, res) => {
  res.send('This is the personal registration endpoint. Please send a POST request to register.');
});

app.post('/personal/registration', async (req, res) => {
  console.log(req.body); // Log the request body for debugging

  const { name, phone, email, country, travel_interest, password } = req.body;
  const account_type = 1; // Personal account type

  // Validate input
  if (!name || !phone || !email || !country || !travel_interest || !password) {
      return res.json({ message: 'All fields are required' });
  }

  try {
      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      const sql = `
        INSERT INTO users (name, phone, email, country, profile_picture, travel_interest, password, account_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const profile_picture = ""; // default empty profile picture

      // Insert user into the database
      db.query(
          sql,
          [name, phone, email, country, profile_picture, travel_interest, hashedPassword, account_type],
          (err, result) => {
              if (err) {
                  console.error("Registration error:", err);
                  if (err.code === 'ER_DUP_ENTRY') {
                      return res.json({ message: 'Email or phone already exists' });
                  }
                  return res.json({ message: 'Error during registration.' });
              }
              res.json({ message: 'Registration successful!' });
          }
      );
  } catch (err) {
      console.error('Server error:', err);
      res.json({ message: 'Server error.' });
  }
});

//Business registration
app.get('/business/registration', (req, res) => {
  res.send('This is the personal registration endpoint. Please send a POST request to register.');
});
app.post('/business/registration', async (req, res) => {
  try {
    const {
      name,
      company_name,
      business_reg_number,
      phone,
      email,
      business_type,
      description,
      account_manager,
      password,
      account_type,
    } = req.body;

    if (!account_type || !phone || !email || !password) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let query, values;

    if (account_type === 1) {
      if (!name) {
        return res.status(400).json({ error: 'Name is required for personal account' });
      }

      query = `
        INSERT INTO users (
          name, phone, email, business_type, description,
          account_manager, password, account_type
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      values = [
        name,
        phone,
        email,
        business_type || '',
        description || '',
        account_manager || null,
        hashedPassword,
        account_type,
      ];

    } else if (account_type === 2) {
      if (!company_name || !business_reg_number) {
        return res.status(400).json({ error: 'Company name and registration number are required for business account' });
      }

      query = `
        INSERT INTO users (
          name, company_name, business_reg_number, phone, email, business_type,
          description, account_manager, password, account_type
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      values = [
        '', 
        company_name,
        business_reg_number,
        phone,
        email,
        business_type || '',
        description || '',
        account_manager || null,
        hashedPassword,
        account_type,
      ];
    } else {
      return res.status(400).json({ error: 'Invalid account_type' });
    }

    db.execute(query, values, (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      return res.json({
        message: 'Registration successful',
        userId: results.insertId,
      });
    });
  } catch (err) {
    console.error('Unexpected error:', err);
    return res.status(500).json({ error: err.message });
  }
});


// Login Route
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({ success: false, message: 'Username and password are required' });
    }

    // Check Admins Table
    const adminSql = 'SELECT * FROM admins WHERE name = ?';
    db.query(adminSql, [username], async (adminErr, adminResults) => {
      if (adminErr) {
        console.error('Admin query error:', adminErr);
        return res.json({ success: false, message: 'Database error' });
      }

      if (adminResults.length > 0) {
        const admin = adminResults[0];
        const isAdminMatch = await bcrypt.compare(password, admin.password);
        if (isAdminMatch) {
          // ✅ Set admin session
          req.session.admin = {
            admin_id: admin.admin_id,
            name: admin.name,
            email: admin.email,
            role: 'admin'
          };

          console.log('Admin session set:', req.session.admin); // Debug

          return res.json({
            success: true,
            role: 'admin',
            message: 'Admin login successful',
            user: { name: admin.name }
          });
        } else {
          return res.json({ success: false, message: 'Invalid admin username or password' });
        }
      }

      // Check Users Table
      const userSql = 'SELECT * FROM users WHERE name = ? OR company_name = ?';
      db.query(userSql, [username, username], async (userErr, userResults) => {
        if (userErr) {
          console.error('User query error:', userErr);
          return res.json({ success: false, message: 'Database error' });
        }

        if (userResults.length === 0) {
          return res.json({ success: false, message: 'User not found' });
        }

        const user = userResults[0];
        const isUserMatch = await bcrypt.compare(password, user.password);
        if (isUserMatch) {
          // ✅ Optional: Set user session
        req.session.user = {
        user_id: user.user_id,
        name: user.name,
        account_type: user.account_type,
        role: 'user'
      };

          return res.json({
            success: true,
            role: 'user',
            message: 'User login successful',
            user: {
              name: user.name,
              username: user.username,
              account_type: user.account_type
            }
          });
        } else {
          return res.json({ success: false, message: 'Invalid username or password' });
        }
      });
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return res.json({ success: false, message: 'Unexpected server error' });
  }
});

//Forgot password
const transporter = nodemailer.createTransport({ 
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.EMAIL_PASSWORD
  },
});

// Store OTPs in memory (for simplicity)
const otpStore = {};

// Generate a 6-digit OTP
function generateOtp(){
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function sendOtpEmail(toEmail, otp) {
  return transporter.sendMail({ 
    from: process.env.EMAIL_ADDRESS,
    to: toEmail,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It is valid for 5 minutes.` 
  });
}

// STEP 1: Check account first
app.get('/forgot', (req, res) => {
  const { name, email } = req.query;

  db.query("SELECT * FROM users WHERE name = ? AND email = ?", [name, email], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error.", error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found or email does not match." });
    }

    res.json({ message: "User found. Please proceed to request an OTP." });
  });
});

// STEP 2: Generate and send OTP
app.post('/reqOTP', (req, res) => {
  const { name, email } = req.body;

  db.query("SELECT * FROM users WHERE name = ? AND email = ?", [name, email], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error.", error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    // User exists — generate OTP
    const otp = generateOtp();

    // Store OTP with expiration
    otpStore[name] = { 
      otp, 
      expiresAt: Date.now() + 5 * 60 * 1000 // expire after 5 minutes
    };
    console.log(`Sent OTP ${otp} to ${email}.`);

    sendOtpEmail(email, otp)
      .then(() => res.json({ message: "OTP Sent. Please check your email." }))
      .catch(error => res.status(500).json({ message: "Failed to send OTP.", error }));
  });
});

// STEP 3: Verify OTP
app.post('/verify-otp', (req, res) => {
  const { name, otp } = req.body;

  if (otpStore[name] &&
      otpStore[name].expiresAt > Date.now() &&
      otpStore[name].otp === otp) {
    res.json({ message: "OTP Verified!" });
  } else {
    res.status(400).json({ message: "Invalid or expire OTP." });
  }
});

// STEP 4: Reset password
app.post('/reset-password', async (req, res) => {
  const { name, otp, newPassword } = req.body;

  if (otpStore[name] &&
      otpStore[name].expiresAt > Date.now() &&
      otpStore[name].otp === otp) {

    try {
      // Hash the new password
      const hashed = await bcrypt.hash(newPassword, 10);

      db.query("UPDATE users SET password = ? WHERE name = ?", [hashed, name], (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Database error.", error: err });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "User not found." });
        }

        // Delete the used OTP
        delete otpStore[name];
        res.json({ message: "Password reset successfully!" });
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error during password reset.", error });
    }

  } else {
    res.status(400).json({ message: "Invalid or expire OTP." });
  }
});

//Mange tour
app.get('/manage_tour', (req, res) => {
  db.query('SELECT * FROM tours', (err, results) => {
    if (err) {
      return res.json({ message: 'Error fetching tours' });
    }
    res.json(results);
  });
});

// Delete a specific tour
app.delete('/api/delete_tours', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tours WHERE tour_id = ?', [id], (err, results) => {
    if (err) {
      return res.json({ message: 'Error deleting tour' });
    }
    res.json({ message: 'Tour deleted successfully' });
  });
});

//Add tour
app.post('/add_tour', uploadTourImage, (req, res) => {
  const { name, description, price, place_type } = req.body;

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image file is required.' });
  }

  const imagePath = '/uploads/' + req.file.filename;

  const sql = `INSERT INTO tours (name, description, price, image_path, place_type) VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [name, description, price, imagePath, place_type], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }

    res.json({
      success: true,
      message: 'Tour uploaded successfully.',
      tour: {
        name,
        description,
        price,
        place_type,
        image_path: imagePath,
      },
      
    });
  });
});

//Edit tour
app.get('/edit_tour/:tour_id', (req, res) => {
  const tour_id = req.params.tour_id;

  db.query('SELECT * FROM tours WHERE tour_id = ?', [tour_id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching tour', error: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    res.json(results[0]); // Send the first result back as a JSON object
  });
});

// Update the tour
app.post('/edit_tour/:tour_id', uploadTourEdit, async (req, res) => {
  try {
    const { tour_id } = req.params;
    const { name, description, price } = req.body;
    const imageFile = req.file;

    if (!name || !description || !price) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    let query, params;

    if (imageFile) {
      const imagePath = '/uploads/' + imageFile.filename;
      query = `UPDATE tours SET name = ?, description = ?, price = ?, image_path = ? WHERE tour_id = ?`;
      params = [name, description, price, imagePath, tour_id];
    } else {
      query = `UPDATE tours SET name = ?, description = ?, price = ? WHERE tour_id = ?`;
      params = [name, description, price, tour_id];
    }

    const [result] = await db.promise().query(query, params);

    if (result.affectedRows > 0) {
      return res.json({ success: true, message: 'Tour updated successfully!' });
    } else {
      return res.status(404).json({ success: false, message: 'Tour not found.' });
    }
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ success: false, message: 'Server error occurred.' });
  }
});


//Delete Tour
app.get('/delete_tour', async (req, res) => {
  const tourId = req.query.id;

  if (!tourId) {
    return res.send('No tour ID found');
  }

  db.query("SELECT image_path FROM tours WHERE tour_id = ?", [tourId], (err, results) => {
    if (err) {
      return res.send("Database error: " + err);
    }

    if (results.length === 0) {
      return res.send("Tour not found");
    }

    const imagePath = results[0].image_path;

    db.query("DELETE FROM tours WHERE tour_id = ?", [tourId], (deleteErr) => {
      if (deleteErr) {
        return res.send("Tour deletion unsuccessful: " + deleteErr);
      }
      return res.send("Tour and image deleted successfully");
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
      return res.json({ message: "Error updating tour" });
    }
    res.json({ message: "Tour updated successfully." });
  });
});

//  Book Tour
app.get('/book_tour', (req, res) => {
  const user = req.session.user;
  console.log('Session:', req.session);

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in first.' });
  }

  const query = 'SELECT account_type FROM users WHERE user_id = ?';
  db.query(query, [user.user_id], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.json({ success: true, account_type: results[0].account_type });
  });
});

// Dummy route for tours
app.get('/manage_tour', (req, res) => {
  db.query('SELECT * FROM tours', (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to fetch tours' });
    return res.json(results);
  });
});

// Book tour route
app.post('/book_tour/:id', (req, res) => {
  const {
    tour_id,
    ticket_count,
    check_in_date,
    check_out_date,
    bulk_order,
  } = req.body;

  const user_id = req.params.id;

  const insertQuery = `
    INSERT INTO bookings (user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    insertQuery,
    [user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: 'Database error', error: err });

      return res.json({ success: true, message: 'Booking successful', booking_id: result.insertId });
    }
  );
});

// app.get('/book_tour/:id', (req, res) => {
//   const user_id = req.params.id;
//   const query = 'SELECT account_type FROM users WHERE user_id = ?';

//   db.query(query, [user_id], (err, results) => {
//     if (err) {
//       console.error('Failed to fetch user:', err);
//       return res.json({ success: false, message: 'Database error' });
//     }

//     if (results.length === 0) {
//       return res.json({ success: false, message: 'User not found' });
//     }

//     return res.json({
//       success: true,
//       account_type: results[0].account_type, 
//     });
//   });
// });

// app.post('/book_tour/:id', (req, res) => {
//   const user_id = req.params.id; 

//   const { tour_id, ticket_count, check_in_date, check_out_date, bulk_order } = req.body;

//   if (!user_id || !tour_id || !ticket_count || !check_in_date || !check_out_date) {
//     return res.json({
//       success: false,
//       message: 'Missing required field(s): user_id, tour_id, ticket_count, check_in_date, check_out_date',
//     });
//   }

//   const validBulkOrder = bulk_order && !isNaN(bulk_order) && bulk_order >= 0 ? bulk_order : 0;

//   const query = `
//     INSERT INTO bookings (user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order)
//     VALUES (?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     query,
//     [user_id, tour_id, ticket_count, check_in_date, check_out_date, validBulkOrder],
//     (err, result) => {
//       if (err) {
//         console.error('Error inserting booking:', err);
//         return res.json({ success: false, message: `Failed to book tour: ${err.message || 'Unknown error'}` });
//       }

//       return res.json({
//         success: true,
//         message: 'Tour booked successfully',
//         booking_id: result.insertId,
//       });
//     }
//   );
// });

// Dynamic ENUM reader for place_type
app.get('/place-types', (req, res) => {
  const sql = `SHOW COLUMNS FROM tours LIKE 'place_type'`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching ENUM from DB:', err);
      return res.status(500).json({ message: 'Failed to load place types' });
    }

    const enumRaw = results[0].Type; // e.g. enum('culture','adventure','nature')

    const placeTypes = enumRaw
      .match(/enum\((.*)\)/)[1]
      .split(",")
      .map(val => val.trim().replace(/^'(.*)'$/, "$1"));

    res.json(placeTypes);
  });
});

// Book Confirmation
app.post('/book_confirmation', (req, res) => {
  const { booking_id } = req.body;

  if (!booking_id || isNaN(booking_id)) {
    return res.json({ success: false, message: 'Invalid booking ID' });
  }

  const query = `
    SELECT b.ticket_count, b.check_in_date, b.check_out_date, t.name AS tour_name, t.price AS tour_price, b.tour_id
    FROM bookings b
    JOIN tours t ON b.tour_id = t.tour_id
    WHERE b.booking_id = ?
  `;

  db.query(query, [booking_id], (err, result) => {
    if (err) {
      console.error('Error fetching booking with tour!', err);
      return res.json({ success: false, message: 'Failed to fetch data' });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: 'Booking not found' });
    }

    const booking = result[0];
    res.json({
      success: true,
      booking: {
        tour_name: booking.tour_name,
        ticket_count: booking.ticket_count,
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        tour_price: booking.tour_price,
        tour_id: booking.tour_id,
        booking_id: booking_id
      }
    });
  });
});

// Feedback_form
// GET /feedback_form - Fetch current user info
app.get('/feedback_form', (req, res) => {
  const user = req.session.user;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in first.' });
  }

  const query = 'SELECT * FROM users WHERE user_id = ?';
  db.query(query, [user.user_id], (err, results) => {
    if (err) {
      console.error('Failed to fetch user:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.json({ success: true, user: results[0] });
  });
});
app.post('/feedback_form', (req, res) => {
  const user = req.session.user;
  const { rating, comment } = req.body;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in.' });
  }

  const user_id = user.user_id;

  const ratingNum = parseInt(rating, 10);
  if (!rating || !comment || ratingNum < 1 || ratingNum > 5) {
    return res.status(400).json({ success: false, message: 'Invalid rating or comment.' });
  }

  // Step 1: Find latest tour_id for user
  const findTourQuery = `
    SELECT tour_id 
    FROM bookings 
    WHERE user_id = ? 
    ORDER BY booking_date DESC 
    LIMIT 1
  `;

  db.query(findTourQuery, [user_id], (err, results) => {
    if (err) {
      console.error('Error finding tour:', err);
      return res.status(500).json({ success: false, message: 'Database error while fetching tour.' });
    }

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'No tour found for this user.' });
    }

    const tour_id = results[0].tour_id;

    // Step 2: Insert feedback
    const insertFeedbackQuery = `
      INSERT INTO feedbacks 
      (user_id, tour_id, rating, comment, submitted_at, rating_date, status, admin_id)
      VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'pending', NULL)
    `;

    db.query(insertFeedbackQuery, [user_id, tour_id, ratingNum, comment.trim()], (err2, result) => {
      if (err2) {
        console.error('Error inserting feedback:', err2);
        return res.status(500).json({ success: false, message: 'Failed to submit feedback.' });
      }

      res.json({ success: true, message: 'Thank you for your feedback!' });
    });
  });
});


app.post('/book_tour', (req, res) => {
  const user = req.session.user;
  const { user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order } = req.body;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in first.' });
  }

  if (!tour_id || !ticket_count || !check_in_date || !check_out_date) {
    return res.status(400).json({ success: false, message: 'Missing fields' });
  }

  const sql = `
    INSERT INTO bookings (user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [user.user_id, tour_id, ticket_count, check_in_date, check_out_date, bulk_order], (err, result) => {
    if (err) {
      console.error('Booking error:', err);
      return res.status(500).json({ success: false, message: 'Database error during booking' });
    }

    return res.json({
      success: true,
      booking_id: result.insertId,
      message: 'Booking successful',
    });
  });
});

//Feedback_Management
app.get('/feedback_management', (req, res) => {
  const sql = 'SELECT * FROM feedbacks ORDER BY feedback_id DESC';
  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    return res.json(result);
  });
});
//Feedback Management
app.post('/feedback_form', (req, res) => {
  const { feedback_id, status, update_status, delete_feedback } = req.body;

  if (update_status) {
    const sql = 'UPDATE feedbacks SET status = ? WHERE feedback_id = ?';
    db.query(sql, [status, feedback_id], (err, result) => {
      if (err) {
        console.error(err);
        return res.json({ success: false });
      }
      return res.json({ success: true });
    });
  } else if (delete_feedback) {
    // Delete feedback
    const sql = 'DELETE FROM feedbacks WHERE feedback_id = ?';
    db.query(sql, [feedback_id], (err, result) => {
      if (err) {
        console.error(err);
        return res.json({ success: false });
      }
      return res.json({ success: true });
    });
  } else {
    return res.json({ success: false, message: 'Invalid request' });
  }
});


// // Payment Confirmation
// app.get('/payment_confirmation', (req, res) => {
//   const { booking_id } = req.params;

//   if (isNaN(booking_id)) {
//     return res.json({ message: 'Invalid booking ID' });
//   }

//   const query = `
//     SELECT b.*, t.name AS tour_name, t.price AS tour_price 
//     FROM bookings b 
//     JOIN tours t ON b.tour_id = t.tour_id 
//     WHERE b.booking_id = ?
//   `;

//   db.query(query, [booking_id], (err, result) => {
//     if (err) {
//       console.error('Error fetching booking with tour:', err);
//       return res.json({ message: 'Failed to fetch data' });
//     }

//     if (result.length === 0) {
//       return res.json({ message: 'Booking not found' });
//     }

//     // Retrieve the booking from the result array
//     const booking = result[0 ];

//     res.json({ 
//       success: true, 
//       booking: {
//         tour_name: booking.tour_name,
//         ticket_count: booking.ticket_count,
//         check_in_date: booking.check_in_date,
//         check_out_date: booking.check_out_date,
//         total_cost: booking.ticket_count * booking.tour_price
//       }
//     });
//   });
// });
// app.post('/book_confirmation', (req, res) => {
//   const { booking_id } = req.body;

//   if (!booking_id || isNaN(booking_id)) {
//     return res.json({ message: 'Invalid booking ID' });
//   }

//   const query = `
//     SELECT b.ticket_count, b.check_in_date, b.check_out_date, t.name AS tour_name, t.price AS tour_price
//     FROM bookings b
//     JOIN tours t ON b.tour_id = t.tour_id
//     WHERE b.booking_id = ?
//   `;

//   db.query(query, [booking_id], (err, result) => {
//     if (err) return res.json({ message: 'Error retrieving data' });

//     if (result.length === 0) return res.json({ message: 'Booking not found' });

//     const booking = result[0];
//     res.json({
//       success: true,
//       booking: {
//         ...booking,
//         booking_id,
//       },
//     });
//   });
// });

// // Submit payment
// app.post('/payment_confirmation',(req, res) => {
//   const { booking_id } = req.params;
//   const amount = parseFloat(req.body.amount);
//   db.query('SELECT user_id FROM bookings WHERE booking_id = ?', [booking_id], (err, results) => {
//     if (err || results.length === 0) {
//       return res.status(400).json({ success: false, message: 'Invalid booking ID' });
//     }

//     const user_id = results[0].user_id;
//     const status = 'pending';
//     const transaction_date = new Date();
//     const payment_date = new Date();
//     const admin_id = 1; 

//     const sql = `
//       INSERT INTO payments 
//         (user_id, booking_id, amount, status, transaction_date, payment_date, admin_id) 
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const values = [
//       user_id,
//       booking_id,
//       amount,
//       status,
//       transaction_date,
//       payment_date,
//       admin_id
//     ];

//     db.query(sql, values, (err, result) => {
//       if (err) {
//         console.error('Database error:', err);
//         return res.status(500).json({ success: false, message: 'Database error' });
//       }

//       res.json({ success: true, message: 'Payment uploaded successfully.' });
//     });
//   });
// });

// //Verify Payment
//   app.get("/verify_payment", (req, res) => {
//   const query = `
//     SELECT p.payment_id, p.user_id, p.booking_id, p.amount, p.status, p.transaction_date, 
//             p.payment_date, u.name AS user_name, b.tour_id, t.name AS tour_name
//     FROM payments p
//     JOIN users u ON p.user_id = u.user_id
//     JOIN bookings b ON p.booking_id = b.booking_id
//     JOIN tours t ON b.tour_id = t.tour_id
//   `;
//   db.query(query, (err, results) => {
//     if (err) {
//       console.error("DB query error:", err);
//       return res.status(500).json({ message: "Failed to fetch payments" });
//     }
//     res.json(results);
//   });
// });

// // POST route to update payment status
// app.post("/verify_payment", (req, res) => {
//   const { payment_id, status } = req.body;
//   const allowedStatuses = ["paid", "pending", "failed"];

//   if (!allowedStatuses.includes(status)) {
//     return res.status(400).json({ message: "Invalid status selected." });
//   }

//   const sql = "UPDATE payments SET status = ? WHERE payment_id = ?";
//   db.query(sql, [status, payment_id], (err, result) => {
//     if (err) {
//       console.error("DB update error:", err);
//       return res.status(500).json({ message: "Failed to update status." });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Payment not found." });
//     }
//     res.json({ message: "Payment status updated successfully!" });
//   });
// });
app.get('/payment_confirmation', (req, res) => {
  const { booking_id } = req.query;

  if (!booking_id || isNaN(booking_id)) {
    return res.status(400).json({ message: 'Invalid or missing booking ID' });
  }

  const query = `
    SELECT b.*, t.name AS tour_name, t.price AS tour_price 
    FROM bookings b 
    JOIN tours t ON b.tour_id = t.tour_id 
    WHERE b.booking_id = ?
  `;

  db.query(query, [booking_id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to fetch data' });

    if (result.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const booking = result[0];
    res.json({
      success: true,
      booking: {
        tour_name: booking.tour_name,
        ticket_count: booking.ticket_count,
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        tour_price: booking.tour_price,
        total_cost: booking.ticket_count * booking.tour_price,
      },
    });
  });
});
app.post('/payment_confirmation', (req, res) => {
  const { booking_id, amount } = req.body;

  if (!booking_id || isNaN(amount)) {
    return res.status(400).json({ success: false, message: 'Missing or invalid booking ID or amount' });
  }

  db.query('SELECT user_id FROM bookings WHERE booking_id = ?', [booking_id], (err, results) => {
    if (err || results.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid booking ID' });
    }
    
    const user_id = results[0].user_id;
    const status = 'Paid'; // You can change this as needed
    const transaction_date = new Date();
    const payment_date = new Date();
    const admin_id = null; // Initially null; will be updated later

    const sql = `
      INSERT INTO payments 
        (user_id, booking_id, amount, status, transaction_date, payment_date, admin_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      user_id,
      booking_id,
      parseFloat(amount),
      status,
      transaction_date,
      payment_date,
      admin_id
    ];

    db.query(sql, values, (err) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ success: false, message: 'Database error' });
      }

      res.json({ success: true, message: 'Payment submitted successfully.' });
    });
  });
});

//Verify Payment
  app.get("/verify_payment", (req, res) => {
  const query = `
    SELECT p.payment_id, p.user_id, p.booking_id, p.amount, p.status, p.transaction_date, 
            p.payment_date, u.name AS user_name, b.tour_id, t.name AS tour_name
    FROM payments p
    JOIN users u ON p.user_id = u.user_id
    JOIN bookings b ON p.booking_id = b.booking_id
    JOIN tours t ON b.tour_id = t.tour_id
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error("DB query error:", err);
      return res.status(500).json({ message: "Failed to fetch payments" });
    }
    res.json(results);
  });
});

// POST route to update payment status
app.post("/verify_payment", (req, res) => {
  const { payment_id, status } = req.body;
  const allowedStatuses = ["paid", "pending", "failed"];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status selected." });
  }

  const sql = "UPDATE payments SET status = ? WHERE payment_id = ?";
  db.query(sql, [status, payment_id], (err, result) => {
    if (err) {
      console.error("DB update error:", err);
      return res.status(500).json({ message: "Failed to update status." });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }
    res.json({ message: "Payment status updated successfully!" });
  });
});

//View Bookings
app.get('/view_booking', (req, res) => {
  const query = `
    SELECT b.booking_id, b.status, b.booking_date, u.name AS user_name, t.name AS tour_name
    FROM bookings b
    JOIN users u ON b.user_id = u.user_id
    JOIN tours t ON b.tour_id = t.tour_id
    ORDER BY b.booking_date DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching bookings!", err);
      return res.status(500).json({ message: "Failed to fetch bookings." });
    }
    res.json(results);
  });
});

// Update Booking
app.post('/api/bookings/update', (req, res) => {
  const { booking_id, new_status } = req.body;

  if (!booking_id || !new_status) {
    return res.status(400).json({ message: "Missing booking_id or new_status" });
  }

  db.query("UPDATE bookings SET status = ? WHERE booking_id = ?", [new_status, booking_id],
    (err, result) => {
      if (err) {
        console.error("Error updating booking!", err);
        return res.status(500).json({ message: "Failed to update booking." });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Booking not found." });
      }
      res.json({ message: "Booking status updated successfully!" });
    });
});

//View Tour
app.get("/view_tours", (req, res) => {
  const query = "SELECT tour_id, name, description, price, image_path FROM tours";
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