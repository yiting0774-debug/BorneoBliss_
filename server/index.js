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
require('dotenv').config(); 
const session = require('express-session');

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
app.use('/assets/uploads', express.static(path.join(__dirname, '../client/src/assets/uploads')));
app.use(cookieParser()); 

const db = mysql.createConnection({
  host: process.env.DB_HOST, 
  port: process.env.DB_PORT,
  user: process.env.DB_USER, 
  password: process.env.DB_PASS, 
  database: process.env.DB_NAME 
});

//Database connection
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database: ' + err.stack);
    return;
  }
  console.log('Connected to the database with ID ' + db.threadId);
});

app.get('/', (req, res) => {
  res.send(`🌴 Welcome to the Borneo Bliss API<br/>Server is up and running smoothly, ready to handle requests.`);
});

// Upload Dir
const uploadDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};
uploadDir(path.join(__dirname, '../client/src/assets/uploads'));

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

// Tour image storage (frontend folder)
const tourStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../client/src/assets/uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '_' + file.originalname);
  }
});

const packageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads'); // store in 'uploads/' folder
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'package-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const paymentStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/proof/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'proof-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const uploadTourImage = multer({ storage: tourStorage }).single('tour_image');
const uploadTourEdit = multer({ storage: tourStorage }).single('tour_image');
const upload = multer({ dest: 'uploads/' });
const uploadPackageImage = multer({ storage: packageStorage }).single('package_image');
const uploadPackageEdit = multer({ storage: packageStorage }).single('package_image');
const uploadPaymentProof = multer({ storage: paymentStorage }).single('proof');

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

/********** admin/dashboard *********/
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
      adminCount: 'SELECT COUNT(*) AS count FROM admins',
      tourCount: 'SELECT COUNT(*) AS count FROM tours',
      packageCount: 'SELECT COUNT(*) AS count FROM packages',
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

/********** admin/logout *********/
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully' });
  });
});

/********** admin_management *********/
app.get('/admin/management', (req, res) => {
  const query = `SELECT admin_id, name, phone, email, admin_id AS managed_by FROM admins`;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching admins:', err);
      return res.status(500).json({ message: 'Error fetching admins' });
    }
    res.json(results);
  });
});

app.post('/admin_management', (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res.status(401).json({ message: 'Unauthorized: Admin login required.' });
  }
  const { admin_id, name, phone, email } = req.body;
  if (!admin_id || !name || !email) {
    return res.status(400).json({ message: 'Required fields missing' });
  }
  const query = `UPDATE admins SET name = ?, phone = ?, email = ? WHERE admin_id = ?`;
  db.query(query, [name, phone, email, admin_id], (err, result) => {
    if (err) {
      console.error('Error updating admin:', err);
      return res.status(500).json({ message: 'Error updating admin' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    res.json({ message: 'Admin updated successfully!', success: true });
  });
});

/********** admin/management *********/
app.delete('/admin_management/:id', (req, res) => {
  const adminId = req.params.id;
  const query = `DELETE FROM admins WHERE admin_id = ?`;
  db.query(query, [adminId], (err, result) => {
    if (err) {
      console.error("Error deleting admin:", err);
      return res.status(500).json({ message: "Error deleting admin" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.json({ message: "Admin deleted successfully", success: true });
  });
});


{/* User */}

/********** user_management *********/
app.get('/user_management', (req, res) => {
  const query = `
    SELECT u.user_id, u.name, u.phone, u.email, u.country, u.admin_id,a.name AS admin_name FROM users u LEFT JOIN admins a ON u.admin_id = a.admin_id WHERE u.account_type = '1'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return res.status(500).json({ message: 'Error fetching personal accounts' });
    }
    res.json(results);
  });
});
// POST (Update user)
app.post('/user_management', (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res.status(401).json({ message: 'Unauthorized: Admin login required.' });
  }

  const { user_id, name, phone, email, country, admin: isAdmin } = req.body;

  if (!user_id || !name || !email) {
    return res.status(400).json({ message: 'Required fields missing' });
  }

  // If `country` is an object like { name: 'Malaysia', id: 132 }, get just the name
  const countryName = typeof country === 'object' ? country.name : country;

  const query = `
    UPDATE users 
    SET name = ?, phone = ?, email = ?, country = ?, is_admin = ?, admin_id = ?
    WHERE user_id = ?
  `;
  db.query(
    query,
    [name, phone, email, countryName, isAdmin ? 1 : 0, admin.admin_id, user_id],
    (err, result) => {
      if (err) {
        console.error('Error updating user:', err);
        return res.status(500).json({ message: 'Error updating user' });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ message: 'User updated successfully!', success: true });
    }
  );
});

// DELETE endpoint to delete user
app.delete('/user_management/:user_id', (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res.status(401).json({ message: 'Unauthorized: Admin login required.' });
  }

  const userId = req.params.user_id;
  if (!userId) {
    return res.status(400).json({ message: 'User ID is required.' });
  }

  const query = `DELETE FROM users WHERE user_id = ?`;
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error('Error deleting user:', err);
      return res.status(500).json({ message: 'Error deleting user' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found or already deleted.' });
    }

    res.json({ message: 'User deleted successfully!' });
  });
});


{/* Business */}

/******** Business Management ********/ 
app.get('/business/management', (req, res) => {
const query = `
  SELECT u.user_id, u.company_name, u.business_reg_number, u.email, u.phone, u.account_manager, a.name AS admin_name FROM users u
  LEFT JOIN admins a ON u.admin_id = a.admin_id WHERE u.account_type = '2'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return res.status(500).json({ message: 'Error fetching business accounts' });
    }
    res.json(results);
  });
});

app.post('/business/management', (req, res) => {
  const { user_id, company_name, business_reg_number, email, phone, account_manager } = req.body;
  const admin = req.session?.admin;
  if (!admin) {
    return res.status(401).json({ message: 'Unauthorized: Admin login required.' });
  }
  if (!user_id || !company_name || !email) {
    return res.status(400).json({ message: 'Required fields missing' });
  }
  const sql = `UPDATE users SET company_name = ?, business_reg_number = ?, email = ?, phone = ?, account_manager = ?, admin_id = ? WHERE user_id = ?`;
  db.query(sql, [company_name, business_reg_number, email, phone, account_manager, admin.admin_id, user_id], (err, result) => {
    if (err) {
      console.error('Error updating business user:', err);
      return res.status(500).json({ message: 'Error updating business user' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Business account not found' });
    }
    res.json({ message: 'Business account updated successfully!', success: true });
  });
});
app.delete('/business/management/:user_id', (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res.status(401).json({ message: 'Unauthorized: Admin login required.' });
  }

  const userId = req.params.user_id;
  if (!userId) {
    return res.status(400).json({ message: 'User ID is required.' });
  }

  const query = `DELETE FROM users WHERE user_id = ?`;
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error('Error deleting user:', err);
      return res.status(500).json({ message: 'Error deleting user' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found or already deleted.' });
    }

    res.json({ message: 'Business account deleted successfully!' });
  });
});



{/* Register*/}

/******** Registration********/ 
app.get('/register', (req, res) => {
  res.send('This is the registration page for register. Use POST to register.');
});

app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: 'Username and password required' });
  }

  const query = 'SELECT * FROM users WHERE name = ?';
  
  db.query(query, [username], async (err, results) => {
    if (err) {
      return res.json({ success: false, message: 'Server error' });
    }

    if (results.length > 0) {
      return res.json({ success: false, message: 'Username already exists' });
    }

    try {
      const hash = await bcrypt.hash(password, 15);
      const insertQuery = 'INSERT INTO users (name, password) VALUES (?, ?)';
      db.query(insertQuery, [username, hash], (err, results) => {
        if (err) {
          return res.json({ success: false, message: 'Error registering user' });
        }
        res.json({ success: true, message: 'Account registered successfully' });
      });
    } catch (hashErr) {
      res.json({ success: false, message: 'Error hashing password' });
    }
  });
});


/******** Admin registration ********/
/******** Admin registration ********/
app.post("/admin/registration", async (req, res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;
  
  if (!admin_name || !admin_phone || !admin_email || !admin_password) {
    return res.status(400).json({ 
      success: false, 
      message: "All fields are required." 
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(admin_password, 10);
    const sql = "INSERT INTO admins (name, phone, email, password) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [admin_name, admin_phone, admin_email, hashedPassword], (err, result) => {
      if (err) {
        console.error("Error inserting into database:", err);
        if (err.code === "ER_DUP_ENTRY") {
          let field = "";
          if (err.sqlMessage.includes("name")) {
            field = "Admin name is already taken.";
          } else if (err.sqlMessage.includes("email")) {
            field = "Email address is already registered.";
          }
          return res.status(400).json({ 
            success: false,
            message: `${field} Please choose another.`
          });
        }
        return res.status(500).json({ 
          success: false,
          message: "Failed to register admin. Please try again." 
        });
      }
      return res.status(200).json({ 
        success: true,  // THIS IS CRUCIAL
        message: "Admin registered successfully!" 
      });
    });
  } catch (err) {
    console.error("Hashing error:", err);
    return res.status(500).json({ 
      success: false,
      message: "Internal server error" 
    });
  }
});
// app.post("/admin/registration", async (req, res) => {
//   const { admin_name, admin_phone, admin_email, admin_password } = req.body;
//     if (!admin_name || !admin_phone || !admin_email || !admin_password) {
//     return res.status(400).json({ success: false, message: "All fields are required." });
//   }
//   try {
//     const hashedPassword = await bcrypt.hash(admin_password, 10);
//     const sql = "INSERT INTO admins (name, phone, email, password) VALUES (?, ?, ?, ?)";
//     db.query(sql, [admin_name, admin_phone, admin_email, hashedPassword], (err, result) => {
//       if (err) {
//         console.error("Error inserting into database:", err);
//         if (err.code === "ER_DUP_ENTRY") {
//           let field = "";
//           if (err.sqlMessage.includes("name")) {
//             field = "Admin name is already taken.";
//           } else if (err.sqlMessage.includes("email")) {
//             field = "Email address is already registered.";
//           } else if (err.sqlMessage.includes("password")) {
//             field = "Password already in use. Please use a different one.";
//           }
//           return res
//             .status(400)
//             .json({ error: `${field} Please choose another.` });
//         }
//         return res.status(500).json({ error: "Failed to register admin. Please try again." });
//       }
//       return res.status(200).json({ message: "Admin registered successfully!" });
//     });
//   } catch (err) {
//     console.error("Hashing error:", err);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// });

/******** Personal registration ********/
app.get('/personal/registration', (req, res) => {
  res.send('This is the personal registration endpoint. Please send a POST request to register.');
});
app.post('/personal/registration', upload.single('profile_picture'), async (req, res) => {
  const { name, phone, email, country, travel_interest, password } = req.body;
  const account_type = 1;
  const profile_picture = req.file ? req.file.filename : '';
  if (!name || !phone || !email || !country || !travel_interest || !password) {
    return res.json({ message: 'All fields are required' });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `
      INSERT INTO users (name, phone, email, country, profile_picture, travel_interest, password, account_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.query(
      sql,
      [name, phone, email, country, profile_picture, travel_interest, hashedPassword, account_type],
      (err, result) => {
        if (err) {
          console.error("Registration error:", err);
          if (err.code === 'ER_DUP_ENTRY') {
            return res.json({ message: 'This email already exists. Please enter a different email address.' });
          }
          return res.json({ message: 'Error during registration.' });
        }
        res.json({ success: true, message: 'Registration successful!' });
      }
    );
  } catch (err) {
    console.error('Server error:', err);
    res.json({ message: 'Server error.' });
  }
});

/********* Business Registration ***********/
app.get('/business/registration', (req, res) => {
  res.send('This is the personal registration endpoint. Please send a POST request to register.');
});
app.post('/business/registration', async (req, res) => {
  try {
    const { name, company_name, business_reg_number, phone, email, business_type, description, street, city, state, postal_code, country, full_name, role, contact_email, contact_phone, account_manager, password, confirm_password, security_question, security_answer, account_type = 2 
  } = req.body;
    const requiredFields = {
      1: ['name', 'phone', 'email', 'password'],
      2: ['company_name', 'business_reg_number', 'phone', 'email', 'password']
    };
    const missingFields = requiredFields[account_type] .filter(field => !req.body[field]);
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }
    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match'
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users ( name, company_name, business_reg_number, phone, email, business_type, description, account_manager, password, account_type ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [ name || company_name,company_name, business_reg_number, phone, email, business_type, description, account_manager, hashedPassword, account_type ];
    const [results] = await db.promise().execute(query, values);
    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      userId: results.insertId,
    });
  } catch (err) {
    console.error('Registration error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        success: false,
        message: 'Email or user already exists' 
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: err.message
    });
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

//Login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({ success: false, message: 'Username and password are required' });
  }

  // First try as admin
  const adminResult = await checkLogin(db, req, username, password, 'admins');
  if (adminResult.success) {
    return res.json({
      success: true,
      role: 'admin',
      message: adminResult.message,
      user: { name: adminResult.user.name }
    });
  }

  // If not admin, try as user
  const userResult = await checkLogin(db, req, username, password, 'users');
  if (userResult.success) {
    return res.json({
      success: true,
      role: 'user',
      message: userResult.message,
      user: {
        name: userResult.user.name,
        username: userResult.user.username,
        account_type: userResult.user.account_type
      }
    });
  }

  // If neither succeeds, return the last error
  return res.json({ success: false, message: userResult.message });
});

app.get('/admin/profile', (req, res) => {
  console.log('🛡️ Checking admin session:', req.session.admin);

  if (req.session && req.session.admin) {
    return res.json({ loggedIn: true, admin: req.session.admin });
  } else {
    return res.json({ loggedIn: false });
  }
});

app.get("/user/profile", (req, res) => {
  const userId = req.session.user?.user_id;
  if (!userId) {
    return res.status(401).json({ success: false, message: "Unauthorized. Please login." });
  }

  const userQuery = "SELECT * FROM users WHERE user_id = ?";
  const bookingsQuery = "SELECT * FROM bookings WHERE user_id = ?";
  const paymentsQuery = "SELECT * FROM payments WHERE user_id = ?";

  db.query(userQuery, [userId], (err, userResults) => {
    if (err || userResults.length === 0) {
      return res.status(500).json({ success: false, message: "User not found" });
    }

    const user = userResults[0];

    db.query(bookingsQuery, [userId], (err, bookingResults) => {
      if (err) return res.status(500).json({ success: false, message: "Error fetching bookings" });

      db.query(paymentsQuery, [userId], (err, paymentResults) => {
        if (err) return res.status(500).json({ success: false, message: "Error fetching payments" });

        res.json({
          success: true,
          user,
          bookings: bookingResults,
          payments: paymentResults,
        });
      });
    });
  });
});

app.put("/user/:id", (req, res) => {
  const sessionUserId = req.session.user?.user_id;
  const paramUserId = parseInt(req.params.id);

  if (!sessionUserId || sessionUserId !== paramUserId) {
    return res.status(403).json({ success: false, message: "Forbidden. Invalid user." });
  }

  const {
    name, phone, email, country, company_name,
    business_reg_number, account_manager, travel_interest,
    business_type, description, account_type, profile_picture
  } = req.body;

  const updateQuery = `
    UPDATE users SET
      name = ?, phone = ?, email = ?, country = ?, company_name = ?,
      business_reg_number = ?, account_manager = ?, travel_interest = ?,
      business_type = ?, description = ?, account_type = ?, profile_picture = ?
    WHERE user_id = ?
  `;

  const values = [
    name, phone, email, country, company_name,
    business_reg_number, account_manager, travel_interest,
    business_type, description, account_type, profile_picture,
    paramUserId
  ];

  db.query(updateQuery, values, (err) => {
    if (err) {
      console.error("Profile update error:", err);
      return res.status(500).json({ success: false, message: "Update failed" });
    }

    res.json({ success: true, message: "Profile updated successfully" });
  });
});

//Forgot password
const transporter = nodemailer.createTransport({ 
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.EMAIL_PASSWORD
  },
});

const otpStore = {};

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
    res.status(400).json({ message: "Invalid or expired OTP." });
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
  const query = `
    SELECT 
      t.*, 
      a.name AS admin_name
    FROM tours t
    LEFT JOIN admins a ON t.admin_id = a.admin_id
    ORDER BY t.tour_id ASC
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching tours:', err);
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
      return res.json({ message: 'Error deleting tour' });
    }
    res.json({ message: 'Tour deleted successfully' });
  });
});

//Add tour
app.post('/add_tour', uploadTourImage, (req, res) => {
  const { name, description, price, place_type } = req.body;
  const admin_id = req.session?.admin?.admin_id;


  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image file is required.' });
  }

  const imagePath = req.file.filename;

  const sql = `INSERT INTO tours (name, description, price, image_path, place_type, admin_id) VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [name, description, price, imagePath, place_type,admin_id], (err, result) => {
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
app.get('/edit_tour', (req, res) => {
  const tour_id = req.query.tour_id; 

  if (!tour_id) {
    return res.status(400).json({ message: 'Missing tour_id in query' });
  }

  db.query('SELECT * FROM tours WHERE tour_id = ?', [tour_id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching tour', error: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    console.log("Tour fetched from DB:", results[0]);
    res.json(results[0]);
  });
});

app.post('/edit_tour', uploadTourEdit, async (req, res) => {
  const { tour_id, name, description, price, place_type } = req.body;
  const admin_id = req.session?.admin?.admin_id;
  const imageFile = req.file;

  if (!admin_id) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  let query, params;

  if (imageFile) {
    const imagePath = imageFile.filename;
    query = `
      UPDATE tours
      SET name = ?, description = ?, price = ?, place_type = ?, image_path = ?, admin_id = ?
      WHERE tour_id = ?
    `;
    params = [name, description, price, place_type, imagePath, admin_id, tour_id];
  } else {
    query = `
      UPDATE tours
      SET name = ?, description = ?, price = ?, place_type = ?, admin_id = ?
      WHERE tour_id = ?
    `;
    params = [name, description, price, place_type, admin_id, tour_id];
  }

  const [result] = await db.promise().query(query, params);

  if (result.affectedRows > 0) {
    res.json({ success: true, message: 'Tour updated successfully!' });
  } else {
    res.status(404).json({ success: false, message: 'Tour not found' });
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

  if (!user || !user.user_id) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in first.' });
  }

  const query = 'SELECT account_type FROM users WHERE user_id = ?';
  db.query(query, [user.user_id], (err, results) => {
    if (err) {
      console.error('Failed to fetch user:', err);
      return res.json({ success: false, message: 'Database error' });
    }

    if (results.length === 0) {
      return res.json({ success: false, message: 'User not found' });
    }

    return res.json({
      success: true,
      account_type: results[0].account_type,
    });
  });
});

app.post('/book_tour', (req, res) => {
  const user = req.session.user;
  const { tour_id, ticket_count, check_in_date, check_out_date, bulk_order } = req.body;

  if (!user || !user.user_id) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Please log in first.' });
  }

  if (!tour_id || !ticket_count || !check_in_date || !check_out_date) {
    return res.status(400).json({ success: false, message: 'Missing fields' });
  }

  const sql = `
  INSERT INTO bookings (user_id, bookable_id, ticket_count, check_in_date, check_out_date, bulk_order)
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

// Dummy route for tours
app.get('/manage_tour', (req, res) => {
  db.query('SELECT * FROM tours', (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to fetch tours' });
    return res.json(results);
  });
});

// Dynamic ENUM reader for place_type
app.get('/place-types', (req, res) => {
  const sql = `SHOW COLUMNS FROM tours LIKE 'place_type'`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching ENUM from DB:', err);
      return res.status(500).json({ message: 'Failed to load place types' });
    }

    const enumRaw = results[0].Type;

    const placeTypes = enumRaw
      .match(/enum\((.*)\)/)[1]
      .split(",")
      .map(val => val.trim().replace(/^'(.*)'$/, "$1"));

    res.json(placeTypes);
  });
});

// Book Confirmation
app.get('/book_confirmation', (req, res) => {
  const user = req.session.user;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const query = `
    SELECT b.*, t.name AS tour_name, t.price AS tour_price
    FROM bookings b
    JOIN tours t ON b.tour_id = t.tour_id
    WHERE b.user_id = ?
    ORDER BY b.booking_id ASC
    LIMIT 1
  `;

  db.query(query, [user.user_id], (err, result) => {
    if (err) {
      console.error('Error fetching booking with tour:', err);
      return res.status(500).json({ message: 'Failed to fetch data' });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({ success: true, booking: result[0] });
  });
});

app.post('/book_confirmation', (req, res) => {
  const { booking_id } = req.body;
  console.log('Received booking_id:', booking_id);

  const bookingIdNum = Number(booking_id);
  if (!bookingIdNum || isNaN(bookingIdNum)) {
    return res.json({ success: false, message: 'Invalid booking ID' });
  }

  const query = `
    SELECT 
      b.ticket_count, 
      b.check_in_date, 
      b.check_out_date, 
      b.bulk_order,
      t.name AS tour_name, 
      t.price AS tour_price, 
      b.bookable_id AS tour_id
    FROM bookings b
    JOIN tours t ON b.bookable_id = t.tour_id
    WHERE b.booking_id = ? AND b.bookable_type = 'tour'
  `;

  db.query(query, [bookingIdNum], (err, result) => {
    if (err) {
      console.error('Error fetching booking with tour!', err);
      return res.status(500).json({ success: false, message: 'Failed to fetch data', error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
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
        booking_id: bookingIdNum,
        bulk_order: booking.bulk_order,
      }
    });
  });
});

// Feedback_form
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
    ORDER BY booking_date ASC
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

// //Feedback_Management
// app.get('/feedback_management', (req, res) => {
//     const sql = `SELECT 
//   f.*, 
//   a.name AS admin_name, 
//   u.name AS user_name, 
//   t.name AS tour_name
// FROM feedbacks f 
// LEFT JOIN admins a ON f.admin_id = a.admin_id 
// LEFT JOIN users u ON f.user_id = u.user_id 
// LEFT JOIN tours t ON f.tour_id = t.tour_id 
// ORDER BY f.feedback_id ASC;`

  
//   db.query(sql, (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ success: false, message: 'Database error' });
//     }
//     return res.json(result);
//   });
// });

// GET: Manage Feedback with Bookable Type Info
app.get('/feedback_management', (req, res) => {
  const sql = `
    SELECT 
      f.*, 
      a.name AS admin_name, 
      u.name AS user_name, 
      t.name AS tour_name,
      'tour' AS bookable_type,
      f.tour_id AS bookable_id
    FROM feedbacks f 
    LEFT JOIN admins a ON f.admin_id = a.admin_id 
    LEFT JOIN users u ON f.user_id = u.user_id 
    LEFT JOIN tours t ON f.tour_id = t.tour_id
    ORDER BY f.feedback_id ASC;
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error('[ERROR] Failed to fetch feedbacks:', err);
      return res.status(500).json({ success: false, message: 'Database error', error: err });
    }
    return res.json(result);
  });
});
app.post('/feedback_manage', (req, res) => {
  const { feedback_id, status, update_status, delete_feedback } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (update_status) {
    if (!admin_id) {
      return res.status(401).json({ success: false, message: "Admin not logged in" });
    }

    const sql = 'UPDATE feedbacks SET status = ?, admin_id = ? WHERE feedback_id = ?';
    db.query(sql, [status, admin_id, feedback_id], (err) => {
      if (err) {
        console.error("Update error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else if (delete_feedback) {
    const sql = 'DELETE FROM feedbacks WHERE feedback_id = ?';
    db.query(sql, [feedback_id], (err) => {
      if (err) {
        console.error("Delete error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else {
    return res.json({ success: false, message: 'Invalid request' });
  }
});

//Payment_Confirmation
app.get('/payment_confirmation', (req, res) => {
  const user = req.session.user;
  const booking_id = req.query.booking_id;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  if (!booking_id) {
    return res.status(400).json({ success: false, message: 'Missing booking ID' });
  }

  const query = `
    SELECT b.*, t.name AS tour_name, t.price AS tour_price
    FROM bookings b
    JOIN tours t ON b.bookable_id = t.tour_id
    WHERE b.booking_id = ? AND b.bookable_type = 'tour'
  `;

  db.query(query, [booking_id], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error', error: err.message });

    if (result.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const b = result[0];
    res.json({
      success: true,
      booking: {
        tour_name: b.tour_name,
        ticket_count: b.ticket_count,
        check_in_date: b.check_in_date,
        check_out_date: b.check_out_date,
        tour_price: b.tour_price,
        total_cost: b.ticket_count * b.tour_price,
      },
    });
  });
});

app.post('/payment_confirmation', (req, res) => {
  const user = req.session.user;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { booking_id, amount, method, bankName, accountNumber, remarks } = req.body;

  if (!booking_id || !amount || !method) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const query = `
    INSERT INTO payments 
    (booking_id, user_id, amount, status, transaction_date, payment_date, payment_proof, admin_id) 
    VALUES (?, ?, ?, 'pending', NOW(), NULL, NULL, NULL)
  `;

  const values = [booking_id, user.user_id, amount];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Payment insert error:', err);
      return res.status(500).json({ success: false, message: 'Failed to confirm payment', error: err.message });
    }

    return res.json({ success: true, message: 'Payment confirmation recorded in `payments` table' });
  });
});

// Handles payment proof image upload
app.post('/upload', uploadPaymentProof, (req, res) => {
  const user = req.session.user;
  const booking_id = req.body.booking_id;

  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  if (!booking_id || !req.file) {
    return res.status(400).json({ success: false, message: 'Missing booking ID or file' });
  }

  const filename = req.file.filename;

  // Find the most recent unpaid payment record for this booking and user
  const getLatestPaymentQuery = `
    SELECT payment_id FROM payments 
    WHERE booking_id = ? AND user_id = ? 
    ORDER BY transaction_date DESC 
    LIMIT 1
  `;

  db.query(getLatestPaymentQuery, [booking_id, user.user_id], (err, rows) => {
    if (err || rows.length === 0) {
      return res.status(404).json({ success: false, message: 'No payment found to attach proof to.' });
    }

    const payment_id = rows[0].payment_id;

    const updateQuery = `UPDATE payments SET payment_proof = ? WHERE payment_id = ?`;

    db.query(updateQuery, [filename, payment_id], (err2) => {
      if (err2) {
        console.error('DB update error:', err2);
        return res.status(500).json({ success: false, message: 'Failed to save payment proof.' });
      }

      res.json({ success: true, message: 'Payment proof uploaded successfully.' });
    });
  });
});

//Verify payment
app.get("/verify_payment", (req, res) => {
  const query = `
    SELECT 
      p.*,
      u.name AS user_name,
      a.name AS admin_name,
      b.bookable_type,
      b.bookable_id,
      CASE
        WHEN b.bookable_type = 'tour' THEN t.name
        WHEN b.bookable_type = 'package' THEN pk.name
        ELSE 'Unknown'
      END AS bookable_name,
      CASE
        WHEN b.bookable_type = 'tour' THEN t.price
        WHEN b.bookable_type = 'package' THEN pk.price
        ELSE NULL
      END AS bookable_price,
      -- Explicit bookable_id selection matching your feedback pattern
      b.bookable_id,
      -- Explicit bookable_type selection
      b.bookable_type
    FROM payments p
    LEFT JOIN bookings b ON p.booking_id = b.booking_id
    LEFT JOIN users u ON p.user_id = u.user_id
    LEFT JOIN admins a ON p.admin_id = a.admin_id
    LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
    LEFT JOIN packages pk ON b.bookable_type = 'package' AND b.bookable_id = pk.package_id
    ORDER BY p.payment_id ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("DB query error:", err);
      return res.status(500).json({ message: "Failed to fetch payments" });
    }
    res.json(results);
  });
});

app.post("/verify_payment", (req, res) => {
  const { payment_id, status } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (!admin_id) {
    return res.status(401).json({ message: "Admin not logged in." });
  }

  const sql = "UPDATE payments SET status = ?, admin_id = ? WHERE payment_id = ?";
  db.query(sql, [status, admin_id, payment_id], (err, result) => {
    if (err) {
      console.error("DB update error:", err);
      return res.status(500).json({ message: "Failed to update payment status" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }

    res.json({ message: "Payment status updated successfully" });
  });
});

// Delete payment
app.post("/verify_payment/delete", (req, res) => {
  const { payment_id } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (!admin_id) {
    return res.status(401).json({ message: "Admin not logged in." });
  }

  if (!payment_id) {
    return res.status(400).json({ message: "Payment ID is required." });
  }

  const sql = "DELETE FROM payments WHERE payment_id = ?";
  db.query(sql, [payment_id], (err, result) => {
    if (err) {
      console.error("DB delete error:", err);
      return res.status(500).json({ message: "Failed to delete payment. DB error." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }

    res.json({ success: true, message: "Payment deleted successfully." });
  });
});
// View Bookings with improved admin handling
app.get('/view_booking', (req, res) => {
  const query = `
    SELECT 
      b.booking_id, 
      b.status, 
      b.booking_date, 
      b.check_in_date, 
      b.check_out_date,
      b.ticket_count,
      b.bulk_order,
      b.bookable_id,
      b.bookable_type,
      b.admin_id,
      u.name AS user_name,
      
      CASE
        WHEN b.admin_id IS NOT NULL AND a.name IS NOT NULL THEN a.name
        WHEN b.admin_id IS NOT NULL THEN CONCAT('Admin', b.admin_id)
        WHEN b.status IN ('pending') THEN '-'
        ELSE NULL
        END AS admin_name,
        a.email AS admin_email,

      -- Resource details
      CASE 
        WHEN b.bookable_type = 'tour' THEN t.name
        WHEN b.bookable_type = 'package' THEN p.name
        ELSE 'Unknown'
      END AS resource_name,

      CASE
        WHEN b.bookable_type = 'tour' THEN t.price
        WHEN b.bookable_type = 'package' THEN p.price
        ELSE NULL
      END AS price

    FROM bookings b
    LEFT JOIN users u ON b.user_id = u.user_id
    LEFT JOIN admins a ON b.admin_id = a.admin_id
    LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
    LEFT JOIN packages p ON b.bookable_type = 'package' AND b.bookable_id = p.package_id
    ORDER BY b.booking_date DESC
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ 
        success: false,
        message: 'Failed to fetch bookings',
        error: err.message
      });
    }
    
    // Log sample data for debugging
    if (results.length > 0) {
      console.log('Sample booking:', {
        id: results[0].booking_id,
        admin_id: results[0].admin_id,
        admin_name: results[0].admin_name
      });
    }
    
    res.json({
      success: true,
      data: results
    });
  });
});

// Update Booking Status with Admin Tracking
app.post('/view_booking', (req, res) => {
  const bookingId = req.body.id;
  const adminId = req.session?.admin?.admin_id;

  if (!adminId) {
    return res.status(401).json({ 
      success: false, 
      message: 'Admin not authenticated' 
    });
  }

  const { status } = req.body;

  const sql = `
    UPDATE bookings 
    SET status = ?, admin_id = ?
    WHERE booking_id = ?
  `;

  db.query(sql, [status, adminId, bookingId], (err, result) => {
    if (err) {
      console.error('Update error:', err);
      return res.status(500).json({ 
        success: false, 
        message: 'Database update failed',
        error: err.message 
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    res.json({ 
      success: true, 
      message: 'Booking updated successfully',
      admin_id: adminId
    });
  });
});

// Create Booking
app.post('/api/bookings/create', (req, res) => {
  const {
    user_id,
    bookable_id,
    bookable_type,
    status = 'pending',
    booking_date = new Date(),
    check_in_date,
    check_out_date,
    ticket_count = 1,
    bulk_order = false
  } = req.body;

  // Validation
  if (!user_id || !bookable_id || !bookable_type) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields"
    });
  }

  if (!['tour', 'package'].includes(bookable_type)) {
    return res.status(400).json({
      success: false,
      message: "Invalid bookable type"
    });
  }

  const sql = `
    INSERT INTO bookings (
      user_id, bookable_id, bookable_type, status,
      booking_date, check_in_date, check_out_date,
      ticket_count, bulk_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    user_id, bookable_id, bookable_type, status,
    booking_date, check_in_date, check_out_date,
    ticket_count, bulk_order
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Create booking error:', err);
      return res.status(500).json({
        success: false,
        message: "Failed to create booking",
        error: err.message
      });
    }

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking_id: result.insertId
    });
  });
});

// app.get('/view_booking', (req, res) => {
//   const query = `
//     SELECT 
//       b.booking_id, 
//       b.status, 
//       b.booking_date, 
//       b.check_in_date, 
//       b.check_out_date,
//       b.ticket_count,
//       b.bulk_order,
//       b.bookable_id,
//       b.bookable_type,
//       u.name AS user_name,
//       a.name AS admin_name,

//       -- Get resource name based on type
//       CASE 
//         WHEN b.bookable_type = 'tour' THEN t.name
//         WHEN b.bookable_type = 'package' THEN p.name
//         ELSE 'Unknown'
//       END AS resource_name,

//       -- Price depending on type
//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.price
//         WHEN b.bookable_type = 'package' THEN p.price
//         ELSE NULL
//       END AS price,

//       -- Duration (only for package)
//       CASE
//         WHEN b.bookable_type = 'package' THEN p.duration_days
//         ELSE NULL
//       END AS duration_days,

//       -- Image path (optional for frontend)
//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.image_path
//         WHEN b.bookable_type = 'package' THEN p.image_path
//         ELSE NULL
//       END AS image_path

//     FROM bookings b
//     JOIN users u ON b.user_id = u.user_id
//     LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
//     LEFT JOIN packages p ON b.bookable_type = 'package' AND b.bookable_id = p.package_id
//     LEFT JOIN admins a ON p.admin_id = a.admin_id
//     ORDER BY b.booking_date ASC
//   `;

//   db.query(query, (err, results) => {
//     if (err) {
//       console.error('Database error:', err);
//       return res.status(500).json({ 
//         success: false,
//         message: 'Failed to fetch bookings',
//         error: err.message
//       });
//     }
//     res.json({
//       success: true,
//       data: results
//     });
//   });
// });

// // Create Booking
// app.post('/api/bookings/create', (req, res) => {
//   const {
//     user_id,
//     bookable_id,
//     bookable_type,
//     status = 'pending',
//     booking_date = new Date(),
//     check_in_date,
//     check_out_date,
//     ticket_count = 1,
//     bulk_order = false
//   } = req.body;

//   // Validation
//   if (!user_id || !bookable_id || !bookable_type) {
//     return res.status(400).json({
//       success: false,
//       message: "Missing required fields"
//     });
//   }

//   if (!['tour', 'package'].includes(bookable_type)) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid bookable type"
//     });
//   }

//   const sql = `
//     INSERT INTO bookings (
//       user_id, bookable_id, bookable_type, status,
//       booking_date, check_in_date, check_out_date,
//       ticket_count, bulk_order
//     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   const values = [
//     user_id, bookable_id, bookable_type, status,
//     booking_date, check_in_date, check_out_date,
//     ticket_count, bulk_order
//   ];

//   db.query(sql, values, (err, result) => {
//     if (err) {
//       console.error('Create booking error:', err);
//       return res.status(500).json({
//         success: false,
//         message: "Failed to create booking",
//         error: err.message
//       });
//     }

//     res.status(201).json({
//       success: true,
//       message: "Booking created successfully",
//       booking_id: result.insertId
//     });
//   });
// });

// // Update Booking
// app.post('/view_booking', (req, res) => {
//   const bookingId = req.params.id;
//   const {
//     status,
//     check_in_date,
//     check_out_date,
//     ticket_count,
//     bulk_order,
//     bookable_id,
//     bookable_type,
//     admin_id
//   } = req.body;

//   // Validate bookable_type if provided
//   if (bookable_type && !['tour', 'package'].includes(bookable_type)) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid bookable type"
//     });
//   }

//   // Build dynamic update query
//   const updates = [];
//   const values = [];

//   if (status !== undefined) {
//     updates.push("status = ?");
//     values.push(status);
//   }
//   if (check_in_date !== undefined) {
//     updates.push("check_in_date = ?");
//     values.push(check_in_date);
//   }
//   if (check_out_date !== undefined) {
//     updates.push("check_out_date = ?");
//     values.push(check_out_date);
//   }
//   if (ticket_count !== undefined) {
//     updates.push("ticket_count = ?");
//     values.push(ticket_count);
//   }
//   if (bulk_order !== undefined) {
//     updates.push("bulk_order = ?");
//     values.push(bulk_order);
//   }
//   if (bookable_id !== undefined) {
//     updates.push("bookable_id = ?");
//     values.push(bookable_id);
//   }
//   if (bookable_type !== undefined) {
//     updates.push("bookable_type = ?");
//     values.push(bookable_type);
//   }
//   if (admin_id !== undefined) {
//   updates.push("admin_id = ?");
//   values.push(admin_id);
// }

//   if (updates.length === 0) {
//     return res.status(400).json({
//       success: false,
//       message: "No fields to update"
//     });
//   }

//   values.push(bookingId);

//   const sql = `UPDATE bookings SET ${updates.join(', ')} WHERE booking_id = ?`;

//   db.query(sql, values, (err, result) => {
//     if (err) {
//       console.error('Update error:', err);
//       return res.status(500).json({
//         success: false,
//         message: "Failed to update booking",
//         error: err.message
//       });
//     }

//     if (result.affectedRows === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found"
//       });
//     }

//     res.json({
//       success: true,
//       message: "Booking updated successfully"
//     });
//   });
// });

// Delete Booking
app.delete('/api/bookings/:id', (req, res) => {
  const bookingId = req.params.id;

  const sql = "DELETE FROM bookings WHERE booking_id = ?";
  
  db.query(sql, [bookingId], (err, result) => {
    if (err) {
      console.error('Delete error:', err);
      return res.status(500).json({
        success: false,
        message: "Failed to delete booking",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.json({
      success: true,
      message: "Booking deleted successfully"
    });
  });
});

//Manage_Packages
app.get('/manage_packages', (req, res) => {
  const sql = `
    SELECT p.*, a.name AS admin_name 
    FROM packages p
    LEFT JOIN admins a ON a.admin_id = p.admin_id
    ORDER BY p.created_at ASC
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(result);
  });
});


//Add Packages
app.post('/add_packages', uploadPackageImage, (req, res) => {
  const { name, description, price, duration_days } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image file is required.' });
  }

  const imagePath = req.file.filename;

  const sql = `INSERT INTO packages (name, description, price, image_path, duration_days, admin_id) VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [name, description, price, imagePath, duration_days, admin_id], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }

    res.json({
      success: true,
      message: 'Package uploaded successfully.',
      package: {
        name,
        description,
        price,
        duration_days,
        image_path: imagePath,
      },
    });
  });
});
// GET package details by ID
app.get('/edit_packages', (req, res) => {
  const package_id = req.query.package_id;

  if (!package_id) {
    return res.status(400).json({ success: false, message: 'Missing package_id in query' });
  }

  db.query('SELECT * FROM packages WHERE package_id = ?', [package_id], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Error fetching package', error: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    // Wrap the result in a success response
    res.json({ success: true, data: results[0] });
  });
});

// POST to update the package
app.post('/edit_package', uploadPackageEdit, async (req, res) => {
  const { package_id, name, description, price, duration_days } = req.body;
  const admin_id = req.session?.admin?.admin_id;
  const imageFile = req.file;

  if (!admin_id) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  let query, params;

  if (imageFile) {
    const imagePath = imageFile.filename;
    query = `
      UPDATE packages
      SET name = ?, description = ?, price = ?, duration_days = ?, image_path = ?, admin_id = ?
      WHERE package_id = ?
    `;
    params = [name, description, price, duration_days, imagePath, admin_id, package_id];
  } else {
    query = `
      UPDATE packages
      SET name = ?, description = ?, price = ?, duration_days = ?, admin_id = ?
      WHERE package_id = ?
    `;
    params = [name, description, price, duration_days, admin_id, package_id];
  }

  try {
    const [result] = await db.promise().query(query, params);

    if (result.affectedRows > 0) {
      res.json({ success: true, message: 'Package updated successfully!' });
    } else {
      res.status(404).json({ success: false, message: 'Package not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Database error', error });
  }
});

// Delete Package
app.get('/delete_package', async (req, res) => {
  const packageId = req.query.id;

  if (!packageId) {
    return res.send('No package ID found');
  }

  db.query("SELECT image_path FROM packages WHERE package_id = ?", [packageId], (err, results) => {
    if (err) {
      return res.send("Database error: " + err);
    }

    if (results.length === 0) {
      return res.send("Package not found");
    }

    const imagePath = results[0].image_path;

    db.query("DELETE FROM packages WHERE package_id = ?", [packageId], (deleteErr) => {
      if (deleteErr) {
        return res.send("Package deletion unsuccessful: " + deleteErr);
      }
      return res.send("Package and image deleted successfully");
    });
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

// Tour details 
app.get("/tours/:id", (req, res) => {
  const tourId = req.params.id;

  const query = "SELECT * FROM tours WHERE tour_id = ?";
  db.query(query, [tourId], (err, results) => {
    if (err) {
      console.error("Error fetching tour details:", err);
      return res.status(500).json({ message: "Server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.json(results[0]);
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});