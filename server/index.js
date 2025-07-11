const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const nodemailer = require("nodemailer");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const session = require("express-session");

const app = express();
const port = process.env.PORT || 5174;
const API_SECRET = process.env.API_SECRET;

const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type"],
};

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cors(corsOptions));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  "/assets/uploads",
  express.static(path.join(__dirname, "../client/src/assets/uploads"))
);
app.use(
  "/uploads/proof",
  express.static(path.join(__dirname, "uploads/proof"))
);
app.use(cookieParser());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

//Database connection
db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database: " + err.stack);
    return;
  }
  console.log("Connected to the database with ID " + db.threadId);
});

app.get("/", (req, res) => {
  res.send(
    `🌴 Welcome to the Borneo Bliss API<br/>Server is up and running smoothly, ready to handle requests.`
  );
});

// Upload Dir
const uploadDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};
uploadDir(path.join(__dirname, "../client/src/assets/uploads"));

// Profile storage setup
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../client/src/assets/uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `profile_${Date.now()}${ext}`;
    cb(null, uniqueName);
  },
});

// Tour image storage (frontend folder)
const tourStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../client/src/assets/uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const packageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "package-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const paymentStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/proof/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "proof-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const uploadTourImage = multer({ storage: tourStorage }).single("tour_image");
const uploadTourEdit = multer({ storage: tourStorage }).single("tour_image");
const upload = multer({ dest: "uploads/" });
const uploadPackageImage = multer({ storage: packageStorage }).single(
  "package_image"
);
const uploadPackageEdit = multer({ storage: packageStorage }).single(
  "package_image"
);
const uploadPaymentProof = multer({ storage: paymentStorage }).single("proof");
const uploadProfilePic = multer({ storage: profileStorage }).single("profile_picture");

app.use(
  session({
    secret: "borneo-bliss-da-goat",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
    },
  })
);

/********** admin/dashboard *********/
app.get("/admin/dashboard", (req, res) => {
  const adminId = req.session.admin?.admin_id;
  if (!adminId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access. Please login.",
    });
  }

  db.query(
    "SELECT * FROM admins WHERE admin_id = ?",
    [adminId],
    (err, adminResults) => {
      if (err) {
        console.error("Admin query error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Server error" });
      }

      if (adminResults.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Admin not found" });
      }

      const admin = adminResults[0];
      const dashboardData = {
        admin: { name: admin.name, email: admin.email },
      };

      const countQueries = {
        adminCount: "SELECT COUNT(*) AS count FROM admins",
        tourCount: "SELECT COUNT(*) AS count FROM tours",
        packageCount: "SELECT COUNT(*) AS count FROM packages",
        bookingCount: "SELECT COUNT(*) AS count FROM bookings",
        paymentCount: "SELECT COUNT(*) AS count FROM payments",
        feedbackCount: "SELECT COUNT(*) AS count FROM feedbacks",
        discountCount: "SELECT COUNT(*) AS count FROM package_discounts",
        userCount: "SELECT COUNT(*) AS count FROM users WHERE account_type = 1",
        businessCount:
          "SELECT COUNT(*) AS count FROM users WHERE account_type = 2",
      };

      const keys = Object.keys(countQueries);
      let completed = 0;

      keys.forEach((key) => {
        db.query(countQueries[key], (err, result) => {
          if (err) {
            console.error(`Error fetching ${key}:`, err);
            dashboardData[key] = 0;
          } else {
            dashboardData[key] = result[0].count;
          }
          completed++;

          // Once all queries are done, fetch payment totals
          if (completed === keys.length) {
            db.query(
              "SELECT status, SUM(amount) AS total FROM payments GROUP BY status",
              (err, totalsResult) => {
                if (err) {
                  console.error("Error fetching payment totals:", err);
                  dashboardData.paymentTotals = {
                    paid: 0,
                    pending: 0,
                    failed: 0,
                  };
                } else {
                  const paymentTotals = {
                    paid: 0,
                    pending: 0,
                    failed: 0,
                  };

                  totalsResult.forEach((row) => {
                    const status = row.status?.toLowerCase();
                    if (
                      status === "paid" ||
                      status === "pending" ||
                      status === "failed"
                    ) {
                      paymentTotals[status] = parseFloat(row.total) || 0;
                    }
                  });

                  dashboardData.paymentTotals = paymentTotals;
                }

                // ✅ Final response
                res.json({
                  success: true,
                  ...dashboardData,
                });
              }
            );
          }
        });
      });
    }
  );
});

app.post("/admin/dashboard", (req, res) => {
  const adminId = req.session.admin?.admin_id;
  const { name, email } = req.body;
  if (!name || !email) {
    return res
      .status(400)
      .json({ success: false, message: "Name and email required" });
  }
  const updateQuery =
    "UPDATE admins SET name = ?, email = ? WHERE admin_id = ?";
  db.query(updateQuery, [name, email, adminId], (err) => {
    if (err) {
      console.error("Update error:", err);
      return res.status(500).json({ success: false, message: "Update failed" });
    }
    res.json({ success: true, message: "Dashboard updated" });
  });
});

/********** admin/logout *********/
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Logout failed" });
    }
    res.clearCookie("connect.sid");
    res.json({ success: true, message: "Logged out successfully" });
  });
});

/********** admin_management *********/
app.get("/admin/management", (req, res) => {
  const query = `SELECT admin_id, name, phone, email, admin_id AS managed_by FROM admins`;
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching admins:", err);
      return res.status(500).json({ message: "Error fetching admins" });
    }
    res.json(results);
  });
});

app.post("/admin_management", (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Admin login required." });
  }
  const { admin_id, name, phone, email } = req.body;
  if (!admin_id || !name || !email) {
    return res.status(400).json({ message: "Required fields missing" });
  }
  const query = `UPDATE admins SET name = ?, phone = ?, email = ? WHERE admin_id = ?`;
  db.query(query, [name, phone, email, admin_id], (err, result) => {
    if (err) {
      console.error("Error updating admin:", err);
      return res.status(500).json({ message: "Error updating admin" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.json({ message: "Admin updated successfully!", success: true });
  });
});

/********** admin/management *********/
app.delete("/admin_management/:id", (req, res) => {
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

/********** user_management *********/
app.get("/user_management", (req, res) => {
  const query = `
    SELECT u.user_id, u.name, u.phone, u.email, u.country, u.admin_id,a.name AS admin_name FROM users u LEFT JOIN admins a ON u.admin_id = a.admin_id WHERE u.account_type = '1'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error executing query:", err);
      return res
        .status(500)
        .json({ message: "Error fetching personal accounts" });
    }
    res.json(results);
  });
});

// POST (Update user)
app.post("/user_management", (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Admin login required." });
  }

  const { user_id, name, phone, email, country, admin: isAdmin } = req.body;

  if (!user_id || !name || !email) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const countryName = typeof country === "object" ? country.name : country;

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
        console.error("Error updating user:", err);
        return res.status(500).json({ message: "Error updating user" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ message: "User updated successfully!", success: true });
    }
  );
});

// DELETE endpoint to delete user
app.delete("/user_management/:user_id", (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Admin login required." });
  }

  const userId = req.params.user_id;
  if (!userId) {
    return res.status(400).json({ message: "User ID is required." });
  }

  const query = `DELETE FROM users WHERE user_id = ?`;
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ message: "Error deleting user" });
    }

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "User not found or already deleted." });
    }

    res.json({ message: "User deleted successfully!" });
  });
});

/******** Business Management ********/
app.get("/business/management", (req, res) => {
  const query = `
  SELECT u.user_id, u.company_name, u.business_reg_number, u.email, u.phone, u.account_manager, a.name AS admin_name FROM users u
  LEFT JOIN admins a ON u.admin_id = a.admin_id WHERE u.account_type = '2'`;
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error executing query:", err);
      return res
        .status(500)
        .json({ message: "Error fetching business accounts" });
    }
    res.json(results);
  });
});

app.post("/business/management", (req, res) => {
  const {
    user_id,
    company_name,
    business_reg_number,
    email,
    phone,
    account_manager,
  } = req.body;
  const admin = req.session?.admin;
  if (!admin) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Admin login required." });
  }
  if (!user_id || !company_name || !email) {
    return res.status(400).json({ message: "Required fields missing" });
  }
  const sql = `UPDATE users SET company_name = ?, business_reg_number = ?, email = ?, phone = ?, account_manager = ?, admin_id = ? WHERE user_id = ?`;
  db.query(
    sql,
    [
      company_name,
      business_reg_number,
      email,
      phone,
      account_manager,
      admin.admin_id,
      user_id,
    ],
    (err, result) => {
      if (err) {
        console.error("Error updating business user:", err);
        return res
          .status(500)
          .json({ message: "Error updating business user" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Business account not found" });
      }
      res.json({
        message: "Business account updated successfully!",
        success: true,
      });
    }
  );
});

app.delete("/business/management/:user_id", (req, res) => {
  const admin = req.session?.admin;
  if (!admin) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Admin login required." });
  }

  const userId = req.params.user_id;
  if (!userId) {
    return res.status(400).json({ message: "User ID is required." });
  }

  const query = `DELETE FROM users WHERE user_id = ?`;
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ message: "Error deleting user" });
    }

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "User not found or already deleted." });
    }

    res.json({ message: "Business account deleted successfully!" });
  });
});

/******** Registration********/
app.get("/register", (req, res) => {
  res.send("This is the registration page for register. Use POST to register.");
});

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({
      success: false,
      message: "Username and password required",
    });
  }

  const query = "SELECT * FROM users WHERE username = ?";
  db.query(query, [username], async (err, results) => {
    if (err) {
      return res.json({ success: false, message: "Server error" });
    }

    if (results.length > 0) {
      return res.json({ success: false, message: "Username already exists" });
    }

    try {
      const hash = await bcrypt.hash(password, 15);
      const insertQuery =
        "INSERT INTO users (username, password) VALUES (?, ?)";
      db.query(insertQuery, [username, hash], (err, results) => {
        if (err) {
          return res.json({
            success: false,
            message: "Error registering user",
          });
        }
        res.json({ success: true, message: "Account registered successfully" });
      });
    } catch (hashErr) {
      res.json({ success: false, message: "Error hashing password" });
    }
  });
});

/******** Admin registration ********/
app.post("/admin/registration", async (req, res) => {
  const { admin_name, admin_phone, admin_email, admin_password } = req.body;

  if (!admin_name || !admin_phone || !admin_email || !admin_password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(admin_password, 10);
    const sql =
      "INSERT INTO admins (name, phone, email, password) VALUES (?, ?, ?, ?)";

    db.query(
      sql,
      [admin_name, admin_phone, admin_email, hashedPassword],
      (err, result) => {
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
              message: `${field} Please choose another.`,
            });
          }
          return res.status(500).json({
            success: false,
            message: "Failed to register admin. Please try again.",
          });
        }
        return res.status(200).json({
          success: true, // THIS IS CRUCIAL
          message: "Admin registered successfully!",
        });
      }
    );
  } catch (err) {
    console.error("Hashing error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

/******** Personal registration ********/
app.get("/personal/registration", (req, res) => {
  res.send(
    "This is the personal registration endpoint. Please send a POST request to register."
  );
});

app.post(
  "/personal/registration",
  upload.single("profile_picture"),
  async (req, res) => {
    const { name, phone, email, country, travel_interest, password } = req.body;
    const account_type = 1;
    const profile_picture = req.file ? req.file.filename : "";
    if (
      !name ||
      !phone ||
      !email ||
      !country ||
      !travel_interest ||
      !password
    ) {
      return res.json({ message: "All fields are required" });
    }
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const sql = `
      INSERT INTO users (name, phone, email, country, profile_picture, travel_interest, password, account_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
      db.query(
        sql,
        [
          name,
          phone,
          email,
          country,
          profile_picture,
          travel_interest,
          hashedPassword,
          account_type,
        ],
        (err, result) => {
          if (err) {
            console.error("Registration error:", err);
            if (err.code === "ER_DUP_ENTRY") {
              return res.json({
                message:
                  "This email already exists. Please enter a different email address.",
              });
            }
            return res.json({ message: "Error during registration." });
          }
          res.json({ success: true, message: "Registration successful!" });
        }
      );
    } catch (err) {
      console.error("Server error:", err);
      res.json({ message: "Server error." });
    }
  }
);

/********* Business Registration ***********/
app.get("/business/registration", (req, res) => {
  res.send(
    "This is the personal registration endpoint. Please send a POST request to register."
  );
});
app.post("/business/registration", async (req, res) => {
  try {
    const {
      name,
      company_name,
      business_reg_number,
      phone,
      email,
      business_type,
      description,
      street,
      city,
      state,
      postal_code,
      country,
      full_name,
      role,
      contact_email,
      contact_phone,
      account_manager,
      password,
      confirm_password,
      security_question,
      security_answer,
      account_type = 2,
    } = req.body;
    const requiredFields = {
      1: ["name", "phone", "email", "password"],
      2: ["company_name", "business_reg_number", "phone", "email", "password"],
    };
    const missingFields = requiredFields[account_type].filter(
      (field) => !req.body[field]
    );
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }
    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users ( name, company_name, business_reg_number, phone, email, business_type, description, account_manager, password, account_type ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      name || company_name,
      company_name,
      business_reg_number,
      phone,
      email,
      business_type,
      description,
      account_manager,
      hashedPassword,
      account_type,
    ];
    const [results] = await db.promise().execute(query, values);
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      userId: results.insertId,
    });
  } catch (err) {
    console.error("Registration error:", err);
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        success: false,
        message: "Email or user already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: err.message,
    });
  }
});

// Login Route
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({
        success: false,
        message: "Username and password are required",
      });
    }

    const adminSql = "SELECT * FROM admins WHERE name = ?";
    db.query(adminSql, [username], async (adminErr, adminResults) => {
      if (adminErr) {
        console.error("Admin query error:", adminErr);
        return res.json({ success: false, message: "Database error" });
      }

      if (adminResults.length > 0) {
        const admin = adminResults[0];
        const isAdminMatch = await bcrypt.compare(password, admin.password);
        if (isAdminMatch) {
          req.session.admin = {
            admin_id: admin.admin_id,
            name: admin.name,
            email: admin.email,
            role: "admin",
          };

          console.log("Admin session set:", req.session.admin);

          return res.json({
            success: true,
            role: "admin",
            message: "Admin login successful",
            user: { name: admin.name },
          });
        } else {
          return res.json({
            success: false,
            message: "Invalid admin username or password",
          });
        }
      }

      // Check Users Table
      const userSql = "SELECT * FROM users WHERE name = ? OR company_name = ?";
      db.query(userSql, [username, username], async (userErr, userResults) => {
        if (userErr) {
          console.error("User query error:", userErr);
          return res.json({ success: false, message: "Database error" });
        }

        if (userResults.length === 0) {
          return res.json({ success: false, message: "User not found" });
        }

        const user = userResults[0];
        const isUserMatch = await bcrypt.compare(password, user.password);
        if (isUserMatch) {
          // ✅ Optional: Set user session
          req.session.user = {
            user_id: user.user_id,
            name: user.name,
            account_type: user.account_type,
            role: "user",
          };

          return res.json({
            success: true,
            role: "user",
            message: "User login successful",
            user: {
              name: user.name,
              username: user.username,
              account_type: user.account_type,
            },
          });
        } else {
          return res.json({
            success: false,
            message: "Invalid username or password",
          });
        }
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    return res.json({ success: false, message: "Unexpected server error" });
  }
});

//Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({
      success: false,
      message: "Username and password are required",
    });
  }

  // First try as admin
  const adminResult = await checkLogin(db, req, username, password, "admins");
  if (adminResult.success) {
    return res.json({
      success: true,
      role: "admin",
      message: adminResult.message,
      user: { name: adminResult.user.name },
    });
  }

  // If not admin, try as user
  const userResult = await checkLogin(db, req, username, password, "users");
  if (userResult.success) {
    return res.json({
      success: true,
      role: "user",
      message: userResult.message,
      user: {
        name: userResult.user.name,
        username: userResult.user.username,
        account_type: userResult.user.account_type,
      },
    });
  }

  // If neither succeeds, return the last error
  return res.json({ success: false, message: userResult.message });
});

app.get("/admin/profile", (req, res) => {
  console.log("🛡️ Checking admin session:", req.session.admin);

  if (req.session && req.session.admin) {
    return res.json({ loggedIn: true, admin: req.session.admin });
  } else {
    return res.json({ loggedIn: false });
  }
});

app.get("/user/profile", (req, res) => {
  const userId = req.session.user?.user_id;
  if (!userId) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized. Please login." });
  }

  const userQuery = "SELECT * FROM users WHERE user_id = ?";
  const bookingsQuery = "SELECT * FROM bookings WHERE user_id = ?";
  const paymentsQuery = "SELECT * FROM payments WHERE user_id = ?";

  db.query(userQuery, [userId], (err, userResults) => {
    if (err || userResults.length === 0) {
      return res
        .status(500)
        .json({ success: false, message: "User not found" });
    }

    const user = userResults[0];

    db.query(bookingsQuery, [userId], (err, bookingResults) => {
      if (err)
        return res
          .status(500)
          .json({ success: false, message: "Error fetching bookings" });

      db.query(paymentsQuery, [userId], (err, paymentResults) => {
        if (err)
          return res
            .status(500)
            .json({ success: false, message: "Error fetching payments" });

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
    return res
      .status(403)
      .json({ success: false, message: "Forbidden. Invalid user." });
  }

  const {
    name,
    phone,
    email,
    country,
    company_name,
    business_reg_number,
    account_manager,
    travel_interest,
    business_type,
    description,
    account_type,
    profile_picture,
  } = req.body;

  const updateQuery = `
    UPDATE users SET
      name = ?, phone = ?, email = ?, country = ?, company_name = ?,
      business_reg_number = ?, account_manager = ?, travel_interest = ?,
      business_type = ?, description = ?, account_type = ?, profile_picture = ?
    WHERE user_id = ?
  `;

  const values = [
    name,
    phone,
    email,
    country,
    company_name,
    business_reg_number,
    account_manager,
    travel_interest,
    business_type,
    description,
    account_type,
    profile_picture,
    paramUserId,
  ];

  db.query(updateQuery, values, (err) => {
    if (err) {
      console.error("Profile update error:", err);
      return res.status(500).json({ success: false, message: "Update failed" });
    }

    res.json({ success: true, message: "Profile updated successfully" });
  });
});

app.post("/user/:user_id/upload-profile-picture", uploadProfilePic, (req, res) => {
  const userId = parseInt(req.params.user_id);

  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded." });
  }

  const filename = req.file.filename;
  const imagePath = `/assets/uploads/${filename}`; // served statically

  const sql = `UPDATE users SET profile_picture = ? WHERE user_id = ?`;
  db.query(sql, [imagePath, userId], (err, result) => {
    if (err) {
      console.error("Error saving profile picture:", err);
      return res.status(500).json({ success: false, message: "Failed to save profile picture." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    res.json({ success: true, message: "Profile picture uploaded successfully.", imagePath });
  });
});

//Forgot password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const otpStore = {};

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function sendOtpEmail(toEmail, otp) {
  return transporter.sendMail({
    from: process.env.EMAIL_ADDRESS,
    to: toEmail,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
  });
}

// STEP 1: Check account first
app.get("/forgot", (req, res) => {
  const { name, email } = req.query;

  db.query(
    "SELECT * FROM users WHERE name = ? AND email = ?",
    [name, email],
    (err, results) => {
      if (err)
        return res.status(500).json({ message: "Server error.", error: err });

      if (results.length === 0) {
        return res
          .status(404)
          .json({ message: "User not found or email does not match." });
      }

      res.json({ message: "User found. Please proceed to request an OTP." });
    }
  );
});

// STEP 2: Generate and send OTP
app.post("/reqOTP", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "SELECT * FROM users WHERE name = ? AND email = ?",
    [name, email],
    (err, results) => {
      if (err)
        return res.status(500).json({ message: "Database error.", error: err });

      if (results.length === 0) {
        return res.status(404).json({ message: "User not found." });
      }

      // User exists — generate OTP
      const otp = generateOtp();

      // Store OTP with expiration
      otpStore[name] = {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000, // expire after 5 minutes
      };
      console.log(`Sent OTP ${otp} to ${email}.`);

      sendOtpEmail(email, otp)
        .then(() => res.json({ message: "OTP Sent. Please check your email." }))
        .catch((error) =>
          res.status(500).json({ message: "Failed to send OTP.", error })
        );
    }
  );
});

// STEP 3: Verify OTP
app.post("/verify-otp", (req, res) => {
  const { name, otp } = req.body;

  if (
    otpStore[name] &&
    otpStore[name].expiresAt > Date.now() &&
    otpStore[name].otp === otp
  ) {
    res.json({ message: "OTP Verified!" });
  } else {
    res.status(400).json({ message: "Invalid or expired OTP." });
  }
});

// STEP 4: Reset password
app.post("/reset-password", async (req, res) => {
  const { name, otp, newPassword } = req.body;

  if (
    otpStore[name] &&
    otpStore[name].expiresAt > Date.now() &&
    otpStore[name].otp === otp
  ) {
    try {
      const hashed = await bcrypt.hash(newPassword, 10);

      db.query(
        "UPDATE users SET password = ? WHERE name = ?",
        [hashed, name],
        (err, result) => {
          if (err) {
            console.error(err);
            return res
              .status(500)
              .json({ message: "Database error.", error: err });
          }

          if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found." });
          }

          delete otpStore[name];
          res.json({ message: "Password reset successfully!" });
        }
      );
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "Server error during password reset.", error });
    }
  } else {
    res.status(400).json({ message: "Invalid or expire OTP." });
  }
});

//Mange tour
app.get("/manage_tour", (req, res) => {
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
      console.error("Error fetching tours:", err);
      return res.status(500).json({ message: "Error fetching tours" });
    }
    res.json(results);
  });
});

// Delete a specific tour
app.delete("/api/delete_tours", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM tours WHERE tour_id = ?", [id], (err, results) => {
    if (err) {
      return res.json({ message: "Error deleting tour" });
    }
    res.json({ message: "Tour deleted successfully" });
  });
});

//Add tour
app.post("/add_tour", uploadTourImage, (req, res) => {
  const { name, description, price, place_type } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Image file is required." });
  }

  const imagePath = req.file.filename;

  const sql = `INSERT INTO tours (name, description, price, image_path, place_type, admin_id) VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [name, description, price, imagePath, place_type, admin_id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Database error" });
      }

      res.json({
        success: true,
        message: "Tour uploaded successfully.",
        tour: {
          name,
          description,
          price,
          place_type,
          image_path: imagePath,
        },
      });
    }
  );
});

//Edit tour
app.get("/edit_tour", (req, res) => {
  const tour_id = req.query.tour_id;

  if (!tour_id) {
    return res.status(400).json({ message: "Missing tour_id in query" });
  }

  db.query(
    "SELECT * FROM tours WHERE tour_id = ?",
    [tour_id],
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ message: "Error fetching tour", error: err });
      }

      if (results.length === 0) {
        return res.status(404).json({ message: "Tour not found" });
      }

      console.log("Tour fetched from DB:", results[0]);
      res.json(results[0]);
    }
  );
});

app.post("/edit_tour", uploadTourEdit, async (req, res) => {
  const { tour_id, name, description, price, place_type } = req.body;
  const admin_id = req.session?.admin?.admin_id;
  const imageFile = req.file;

  if (!admin_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  let query, params;

  if (imageFile) {
    const imagePath = imageFile.filename;
    query = `
      UPDATE tours
      SET name = ?, description = ?, price = ?, place_type = ?, image_path = ?, admin_id = ?
      WHERE tour_id = ?
    `;
    params = [
      name,
      description,
      price,
      place_type,
      imagePath,
      admin_id,
      tour_id,
    ];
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
    res.json({ success: true, message: "Tour updated successfully!" });
  } else {
    res.status(404).json({ success: false, message: "Tour not found" });
  }
});

//Delete Tour
app.get("/delete_tour", async (req, res) => {
  const tourId = req.query.id;

  if (!tourId) {
    return res.send("No tour ID found");
  }

  db.query(
    "SELECT image_path FROM tours WHERE tour_id = ?",
    [tourId],
    (err, results) => {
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
    }
  );
});

//Update Tour
app.post("/update_tour", (req, res) => {
  const { tour_id, name, description, price, image_path } = req.body;

  const sql = `
    UPDATE tours
    SET name = ?, description = ?, price = ?, image_path = ?
    WHERE tour_id = ?
  `;

  db.execute(
    sql,
    [name, description, price, image_path, tour_id],
    (err, result) => {
      if (err) {
        console.error("Error updating tour:", err);
        return res.json({ message: "Error updating tour" });
      }
      res.json({ message: "Tour updated successfully." });
    }
  );
});

//  Book Tour
app.get("/book_tour", (req, res) => {
  const user = req.session.user;

  if (!user || !user.user_id) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Please log in first.",
    });
  }

  const query = `SELECT account_type FROM users WHERE user_id = ?`;

  db.query(query, [user.user_id], (err, results) => {
    if (err) {
      console.error("Failed to fetch user:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.json({
      success: true,
      account_type: results[0].account_type,
      user_id: user.user_id,
    });
  });
});

app.post("/book_tour", (req, res) => {
  const user = req.session.user;
  const {
    bookable_id,
    bookable_type,
    ticket_count,
    check_in_date,
    check_out_date,
    bulk_order,
  } = req.body;

  if (!user || !user.user_id) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized: Please log in first." });
  }

  if (
    !bookable_id ||
    !bookable_type ||
    !ticket_count ||
    !check_in_date ||
    !check_out_date
  ) {
    return res
      .status(400)
      .json({ success: false, message: "Missing required fields." });
  }

  if (!["tour", "package"].includes(bookable_type)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid bookable type." });
  }

  const getUserTypeQuery = `SELECT account_type FROM users WHERE user_id = ?`;

  db.query(getUserTypeQuery, [user.user_id], (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res
        .status(500)
        .json({ success: false, message: "Failed to fetch user type." });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    const accountType = results[0].account_type; // 1 = personal, 2 = business

    // ✅ Enforce ticket limits
    if (accountType === 1 && ticket_count > 15) {
      return res.status(400).json({
        success: false,
        message: "Personal accounts can book a maximum of 15 tickets.",
      });
    }

    if (accountType === 2 && ticket_count < 15) {
      return res.status(400).json({
        success: false,
        message: "Business accounts must book at least 15 tickets.",
      });
    }

    const insertQuery = `
      INSERT INTO bookings 
      (user_id, bookable_id, bookable_type, ticket_count, check_in_date, check_out_date, bulk_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const bulkOrderFlag = accountType === 2 && ticket_count >= 15 ? 1 : 0;

    db.query(
      insertQuery,
      [
        user.user_id,
        bookable_id,
        bookable_type,
        ticket_count,
        check_in_date,
        check_out_date,
        bulkOrderFlag,
      ],
      (err, result) => {
        if (err) {
          console.error("Booking error:", err);
          return res
            .status(500)
            .json({ success: false, message: "Database error during booking" });
        }

        return res.json({
          success: true,
          booking_id: result.insertId,
          message: "Booking successful",
        });
      }
    );
  });
});


// Book Confirmation
app.get("/book_confirmation", (req, res) => {
  const user = req.session.user;

  if (!user || !user.user_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const bookingQuery = `
    SELECT * 
    FROM bookings 
    WHERE user_id = ? 
    ORDER BY booking_id DESC 
    LIMIT 1
  `;

  db.query(bookingQuery, [user.user_id], (err, bookingResult) => {
    if (err) {
      console.error("Error fetching booking:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    if (bookingResult.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No recent booking found" });
    }

    const booking = bookingResult[0];
    const {
      booking_id,
      bookable_id,
      bookable_type,
      ticket_count,
      check_in_date,
      check_out_date,
      bulk_order,
    } = booking;

    const table = bookable_type === "package" ? "packages" : "tours";
    const idColumn = bookable_type === "package" ? "package_id" : "tour_id";

    const itemQuery = `SELECT name, price FROM ${table} WHERE ${idColumn} = ?`;

    db.query(itemQuery, [bookable_id], (err, itemResult) => {
      if (err) {
        console.error(`Error fetching ${bookable_type} details:`, err);
        return res
          .status(500)
          .json({ success: false, message: "Error fetching booking details" });
      }

      if (itemResult.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: `${bookable_type} not found` });
      }

      const { name, price } = itemResult[0];

      return res.json({
        success: true,
        booking: {
          booking_id,
          bookable_id,
          bookable_type,
          name,
          price,
          ticket_count,
          check_in_date,
          check_out_date,
          bulk_order,
        },
      });
    });
  });
});

app.post("/book_confirmation", (req, res) => {
  const { booking_id } = req.body;
  console.log("Received booking_id:", booking_id);

  const bookingIdNum = Number(booking_id);
  if (!bookingIdNum || isNaN(bookingIdNum)) {
    return res.json({ success: false, message: "Invalid booking ID" });
  }

  // First, get the booking info (including bookable_type)
  const bookingQuery = `SELECT * FROM bookings WHERE booking_id = ?`;

  db.query(bookingQuery, [bookingIdNum], (err, bookingResult) => {
    if (err) {
      console.error("Error fetching booking info:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error fetching booking" });
    }

    if (bookingResult.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    const booking = bookingResult[0];
    const {
      ticket_count,
      check_in_date,
      check_out_date,
      bulk_order,
      bookable_id,
      bookable_type,
    } = booking;

    const table = bookable_type === "package" ? "packages" : "tours";
    const idColumn = bookable_type === "package" ? "package_id" : "tour_id";

    const detailQuery = `SELECT name, price FROM ${table} WHERE ${idColumn} = ?`;

    db.query(detailQuery, [bookable_id], (err, detailResult) => {
      if (err) {
        console.error(`Error fetching ${bookable_type} details:`, err);
        return res
          .status(500)
          .json({ success: false, message: "Failed to fetch booking details" });
      }

      if (detailResult.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: `${bookable_type} not found` });
      }

      const { name, price } = detailResult[0];

      res.json({
        success: true,
        booking: {
          booking_id: bookingIdNum,
          bookable_id,
          bookable_type,
          name,
          price,
          ticket_count,
          check_in_date,
          check_out_date,
          bulk_order,
        },
      });
    });
  });
});

// Feedback_form
app.get("/feedback_form", (req, res) => {
  const { tour_id } = req.query;

  if (!tour_id) {
    return res.status(400).json({ success: false, message: "Missing tour_id" });
  }

  const sql = `
    SELECT 
      f.comment, 
      f.rating, 
      u.name AS user_name 
    FROM feedbacks f
    JOIN users u ON f.user_id = u.user_id
    WHERE f.tour_id = ? AND f.status = 'approved'
    ORDER BY f.rating_date DESC;
  `;

  db.query(sql, [tour_id], (err, results) => {
    if (err) {
      console.error("Error fetching approved feedback:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    return res.json(results); // send reviews to frontend
  });
});

app.post("/feedback_form", (req, res) => {
  const user = req.session.user;
  const { rating, comment, tour_id } = req.body;

  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized: Please log in." });
  }

  const user_id = user.user_id;
  const ratingNum = parseInt(rating, 10);

  if (!rating || !comment || ratingNum < 1 || ratingNum > 5 || !tour_id) {
    return res.status(400).json({
      success: false,
      message: "Invalid rating, comment, or tour ID.",
    });
  }

  // Insert feedback
  const insertFeedbackQuery = `
    INSERT INTO feedbacks 
    (user_id, tour_id, rating, comment, rating_date, status, admin_id)
    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, 'pending', NULL)
  `;

  db.query(
    insertFeedbackQuery,
    [user_id, tour_id, ratingNum, comment.trim()],
    (err2, result) => {
      if (err2) {
        console.error("Error inserting feedback:", err2);
        return res
          .status(500)
          .json({ success: false, message: "Failed to submit feedback." });
      }

      res.json({
        success: true,
        message: "Thank you for your feedback!",
      });
    }
  );
});

// GET: Manage Feedback with Bookable Type Info
app.get("/feedback_management", (req, res) => {
  const sql = `
SELECT 
  f.*,
  a.name AS admin_name,
  u.name AS user_name,
  COALESCE(
    (SELECT b.bookable_type 
     FROM bookings b 
     WHERE b.bookable_id = f.tour_id 
     LIMIT 1),
    'tour'
  ) AS bookable_type,
  f.tour_id AS bookable_id,
  CASE
    WHEN EXISTS (
      SELECT 1 FROM bookings 
      WHERE bookable_id = f.tour_id 
      AND bookable_type = 'package'
    ) THEN (
      SELECT p.name FROM packages p
      WHERE p.package_id = f.tour_id
      LIMIT 1
    )
    ELSE (
      SELECT t.name FROM tours t
      WHERE t.tour_id = f.tour_id
      LIMIT 1
    )
  END AS bookable_name,
  (SELECT t.name FROM tours t WHERE t.tour_id = f.tour_id LIMIT 1) AS tour_name
FROM feedbacks f
LEFT JOIN admins a ON f.admin_id = a.admin_id
LEFT JOIN users u ON f.user_id = u.user_id
ORDER BY f.feedback_id ASC;
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("[ERROR] Failed to fetch feedbacks:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error", error: err });
    }
    return res.json(result);
  });
});

app.post("/feedback_manage", (req, res) => {
  const { feedback_id, status, update_status, delete_feedback } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (update_status) {
    if (!admin_id) {
      return res
        .status(401)
        .json({ success: false, message: "Admin not logged in" });
    }

    const sql =
      "UPDATE feedbacks SET status = ?, admin_id = ? WHERE feedback_id = ?";
    db.query(sql, [status, admin_id, feedback_id], (err) => {
      if (err) {
        console.error("Update error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else if (delete_feedback) {
    const sql = "DELETE FROM feedbacks WHERE feedback_id = ?";
    db.query(sql, [feedback_id], (err) => {
      if (err) {
        console.error("Delete error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else {
    return res.json({ success: false, message: "Invalid request" });
  }
});

app.post("/feedback_manage", (req, res) => {
  const { feedback_id, status, update_status, delete_feedback } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (update_status) {
    if (!admin_id) {
      return res
        .status(401)
        .json({ success: false, message: "Admin not logged in" });
    }

    const sql =
      "UPDATE feedbacks SET status = ?, admin_id = ? WHERE feedback_id = ?";
    db.query(sql, [status, admin_id, feedback_id], (err) => {
      if (err) {
        console.error("Update error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else if (delete_feedback) {
    const sql = "DELETE FROM feedbacks WHERE feedback_id = ?";
    db.query(sql, [feedback_id], (err) => {
      if (err) {
        console.error("Delete error:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true });
    });
  } else {
    return res.json({ success: false, message: "Invalid request" });
  }
});

// GET /payment_confirmation
app.get("/payment_confirmation", (req, res) => {
  const user = req.session.user;
  const booking_id = req.query.booking_id;
  const bookable_type = req.query.bookable_type || "tour";

  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  if (!booking_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing booking ID" });
  }

  const detectTypeQuery = `
    SELECT bookable_type FROM bookings 
    WHERE booking_id = ? AND user_id = ?
  `;

  db.query(detectTypeQuery, [booking_id, user.user_id], (err, typeResult) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "DB error (detect type)",
        error: err.message,
      });
    }

    if (typeResult.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found or unauthorized" });
    }

    const bookable_type = typeResult[0].bookable_type;
    let query = "";
    let values = [];

    if (bookable_type === "package") {
      query = `
        SELECT b.*, p.package_id, p.name AS package_name, p.price AS package_price, p.image_path
        FROM bookings b
        JOIN packages p ON b.bookable_id = p.package_id
        WHERE b.booking_id = ? AND b.user_id = ?
      `;
      values = [booking_id, user.user_id];
    } else {
      query = `
        SELECT b.*, t.tour_id, t.name AS tour_name, t.price AS tour_price, t.image_path
        FROM bookings b
        JOIN tours t ON b.bookable_id = t.tour_id
        WHERE b.booking_id = ? AND b.user_id = ?
      `;
      values = [booking_id, user.user_id];
    }

    db.query(query, values, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "DB error (booking fetch)",
          error: err.message,
        });
      }

      if (result.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Booking details not found" });
      }

      const b = result[0];
      const price = b.tour_price || b.package_price;

      res.json({
        success: true,
        booking: {
          booking_id: b.booking_id,
          bookable_type,
          package_id: b.package_id,
          tour_id: b.tour_id,
          package_name: b.package_name,
          package_price: b.package_price,
          tour_name: b.tour_name,
          tour_price: b.tour_price,
          ticket_count: b.ticket_count,
          check_in_date: b.check_in_date,
          check_out_date: b.check_out_date,
          total_cost: b.ticket_count * price,
          image_path: b.image_path || null, // ✅ Include image path for frontend
        },
      });
    });
  });
});

// POST /payment_confirmation
app.post("/payment_confirmation", (req, res) => {
  const user = req.session.user;

  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const {
    booking_id,
    amount,
    method,
    bank_name,
    bank_code,
    account_number,
    remarks,
    cardNumber,
    expiryDate,
    cvv,
    nameOnCard,
  } = req.body;

  if (!booking_id || !amount || !method) {
    return res
      .status(400)
      .json({ success: false, message: "Missing required fields" });
  }

  const query = `
    INSERT INTO payments 
    (booking_id, user_id, amount, status, transaction_date, payment_date, payment_proof, admin_id) 
    VALUES (?, ?, ?, 'pending', NOW(), NULL, NULL, NULL)
  `;

  const values = [booking_id, user.user_id, amount];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Payment insert error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to confirm payment",
        error: err.message,
      });
    }

    return res.json({
      success: true,
      message: "Payment confirmation recorded in `payments` table",
    });
  });
});

// Handles payment proof image upload
app.post("/upload", uploadPaymentProof, (req, res) => {
  const user = req.session.user;
  const booking_id = req.body.booking_id;

  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  if (!booking_id || !req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Missing booking ID or file" });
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
      return res.status(404).json({
        success: false,
        message: "No payment found to attach proof to.",
      });
    }

    const payment_id = rows[0].payment_id;

    const updateQuery = `UPDATE payments SET payment_proof = ? WHERE payment_id = ?`;

    db.query(updateQuery, [filename, payment_id], (err2) => {
      if (err2) {
        console.error("DB update error:", err2);
        return res
          .status(500)
          .json({ success: false, message: "Failed to save payment proof." });
      }

      res.json({
        success: true,
        message: "Payment proof uploaded successfully.",
      });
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

  const sql =
    "UPDATE payments SET status = ?, admin_id = ? WHERE payment_id = ?";
  db.query(sql, [status, admin_id, payment_id], (err, result) => {
    if (err) {
      console.error("DB update error:", err);
      return res
        .status(500)
        .json({ message: "Failed to update payment status" });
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
      return res
        .status(500)
        .json({ message: "Failed to delete payment. DB error." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }

    res.json({ success: true, message: "Payment deleted successfully." });
  });
});
// app.get("/verify_payment", (req, res) => {
//   const query = `
//     SELECT
//       p.*,
//       u.name AS user_name,
//       a.name AS admin_name,
//       b.bookable_type,
//       b.bookable_id,
//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.name
//         WHEN b.bookable_type = 'package' THEN pk.name
//         ELSE 'Unknown'
//       END AS bookable_name,
//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.price
//         WHEN b.bookable_type = 'package' THEN pk.price
//         ELSE NULL
//       END AS bookable_price,
//       -- Explicit bookable_id selection matching your feedback pattern
//       b.bookable_id,
//       -- Explicit bookable_type selection
//       b.bookable_type
//     FROM payments p
//     LEFT JOIN bookings b ON p.booking_id = b.booking_id
//     LEFT JOIN users u ON p.user_id = u.user_id
//     LEFT JOIN admins a ON p.admin_id = a.admin_id
//     LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
//     LEFT JOIN packages pk ON b.bookable_type = 'package' AND b.bookable_id = pk.package_id
//     ORDER BY p.payment_id ASC
//   `;

//   db.query(query, (err, results) => {
//     if (err) {
//       console.error("DB query error:", err);
//       return res.status(500).json({ message: "Failed to fetch payments" });
//     }
//     res.json(results);
//   });
// });

// app.post("/verify_payment", (req, res) => {
//   const { payment_id, status } = req.body;
//   const admin_id = req.session?.admin?.admin_id;

//   if (!admin_id) {
//     return res.status(401).json({ message: "Admin not logged in." });
//   }

//   const sql =
//     "UPDATE payments SET status = ?, admin_id = ? WHERE payment_id = ?";
//   db.query(sql, [status, admin_id, payment_id], (err, result) => {
//     if (err) {
//       console.error("DB update error:", err);
//       return res
//         .status(500)
//         .json({ message: "Failed to update payment status" });
//     }

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Payment not found." });
//     }

//     res.json({ message: "Payment status updated successfully" });
//   });
// });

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
      return res
        .status(500)
        .json({ message: "Failed to delete payment. DB error." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found." });
    }

    res.json({ success: true, message: "Payment deleted successfully." });
  });
});

// View Bookings with improved admin handling
// app.get("/view_booking", (req, res) => {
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
//       b.admin_id,
//       u.name AS user_name,

//       -- Detect admin name conditionally
//       CASE
//         WHEN b.admin_id IS NOT NULL AND a.name IS NOT NULL THEN a.name
//         WHEN b.admin_id IS NOT NULL THEN CONCAT('Admin', b.admin_id)
//         WHEN b.status = 'pending' THEN '-'
//         ELSE NULL
//       END AS admin_name,

//       a.email AS admin_email,

//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.name
//         WHEN b.bookable_type = 'package' THEN pk.name
//         ELSE 'Unknown'
//       END AS resource_name,

//       CASE
//         WHEN b.bookable_type = 'tour' THEN t.price
//         WHEN b.bookable_type = 'package' THEN pk.price
//         ELSE NULL
//       END AS price

//     FROM bookings b
//     LEFT JOIN users u ON b.user_id = u.user_id
//     LEFT JOIN admins a ON b.admin_id = a.admin_id
//     LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
//     LEFT JOIN packages pk ON b.bookable_type = 'package' AND b.bookable_id = pk.package_id
//     ORDER BY b.booking_date ASC
//   `;

//   db.query(query, (err, results) => {
//     if (err) {
//       console.error("Database error:", err);
//       return res.status(500).json({
//         success: false,
//         message: "Failed to fetch bookings",
//         error: err.message,
//       });
//     }

//     // if (results.length > 0) {
//     //   console.log("Sample booking:", {
//     //     booking_id: results[0].booking_id,
//     //     admin_id: results[0].admin_id,
//     //     admin_name: results[0].admin_name,
//     //   });
//     // }

//     res.json({
//       success: true,
//       data: results,
//     });
//   });
// });

// // Update Booking Status with Admin Tracking
// app.post("/view_booking", (req, res) => {
//   const bookingId = req.body.booking_id;
//   const adminId = req.session?.admin?.admin_id;

//   if (!adminId) {
//     return res.status(401).json({
//       success: false,
//       message: "Admin not authenticated",
//     });
//   }

//   const { status } = req.body;

//   const sql = `
//     UPDATE bookings
//     SET status = ?, admin_id = ?
//     WHERE booking_id = ?
//   `;

//   db.query(sql, [status, adminId, bookingId], (err, result) => {
//     if (err) {
//       console.error("Update error:", err);
//       return res.status(500).json({
//         success: false,
//         message: "Database update failed",
//         error: err.message,
//       });
//     }

//     if (result.affectedRows === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found",
//       });
//     }

//     res.json({
//       success: true,
//       message: "Booking updated successfully",
//       admin_id: adminId,
//     });
//   });
// });
// View Bookings with improved admin handling
app.get("/view_booking", (req, res) => {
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

      -- Detect admin name conditionally
      CASE
        WHEN b.admin_id IS NOT NULL AND a.name IS NOT NULL THEN a.name
        WHEN b.admin_id IS NOT NULL THEN CONCAT('Admin', b.admin_id)
        WHEN b.status = 'pending' THEN '-'
        ELSE NULL
      END AS admin_name,

      a.email AS admin_email,

      CASE 
        WHEN b.bookable_type = 'tour' THEN t.name
        WHEN b.bookable_type = 'package' THEN pk.name
        ELSE 'Unknown'
      END AS resource_name,

      CASE
        WHEN b.bookable_type = 'tour' THEN t.price
        WHEN b.bookable_type = 'package' THEN pk.price
        ELSE NULL
      END AS price

    FROM bookings b
    LEFT JOIN users u ON b.user_id = u.user_id
    LEFT JOIN admins a ON b.admin_id = a.admin_id
    LEFT JOIN tours t ON b.bookable_type = 'tour' AND b.bookable_id = t.tour_id
    LEFT JOIN packages pk ON b.bookable_type = 'package' AND b.bookable_id = pk.package_id
    ORDER BY b.booking_date ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch bookings",
        error: err.message,
      });
    }

    if (results.length > 0) {
      console.log("Sample booking:", {
        booking_id: results[0].booking_id,
        admin_id: results[0].admin_id,
        admin_name: results[0].admin_name,
      });
    }

    res.json({
      success: true,
      data: results,
    });
  });
});

// Update Booking Status with Admin Tracking
app.post("/view_booking", (req, res) => {
  const bookingId = req.body.booking_id;
  const adminId = req.session?.admin?.admin_id;

  if (!adminId) {
    return res.status(401).json({
      success: false,
      message: "Admin not authenticated",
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
      console.error("Update error:", err);
      return res.status(500).json({
        success: false,
        message: "Database update failed",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking updated successfully",
      admin_id: adminId,
    });
  });
});
// Create Booking
app.post("/api/bookings/create", (req, res) => {
  const {
    user_id,
    bookable_id,
    bookable_type,
    status = "pending",
    booking_date = new Date(),
    check_in_date,
    check_out_date,
    ticket_count = 1,
    bulk_order = false,
  } = req.body;

  // Validation
  if (!user_id || !bookable_id || !bookable_type) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
    });
  }

  if (!["tour", "package"].includes(bookable_type)) {
    return res.status(400).json({
      success: false,
      message: "Invalid bookable type",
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
    user_id,
    bookable_id,
    bookable_type,
    status,
    booking_date,
    check_in_date,
    check_out_date,
    ticket_count,
    bulk_order,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Create booking error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to create booking",
        error: err.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking_id: result.insertId,
    });
  });
});

// Delete Booking
app.delete("/api/bookings/:id", (req, res) => {
  const bookingId = req.params.id;

  const sql = "DELETE FROM bookings WHERE booking_id = ?";

  db.query(sql, [bookingId], (err, result) => {
    if (err) {
      console.error("Delete error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to delete booking",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking deleted successfully",
    });
  });
});

// Manage_Packages
app.get("/manage_packages", (req, res) => {
  const sql = `
    SELECT p.package_id, p.name, p.description, p.price, p.image_path, p.duration_days, a.name AS admin_name 
    FROM packages p
    LEFT JOIN admins a ON a.admin_id = p.admin_id
    ORDER BY p.package_id ASC
  `;
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Manage Packages Query Error:", err);
      return res
        .status(500)
        .json({ error: "Database error", details: err.message });
    }
    res.json(result);
  });
});

//Add Packages
app.post("/add_packages", uploadPackageImage, (req, res) => {
  const { name, description, price, duration_days } = req.body;
  const admin_id = req.session?.admin?.admin_id;

  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Image file is required." });
  }

  const imagePath = req.file.filename;

  const sql = `INSERT INTO packages (name, description, price, image_path, duration_days, admin_id) VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [name, description, price, imagePath, duration_days, admin_id],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Database error" });
      }

      res.json({
        success: true,
        message: "Package uploaded successfully.",
        package: {
          name,
          description,
          price,
          duration_days,
          image_path: imagePath,
        },
      });
    }
  );
});

// GET package details by ID
app.get("/edit_packages", (req, res) => {
  const package_id = req.query.package_id;

  if (!package_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing package_id in query" });
  }

  db.query(
    "SELECT * FROM packages WHERE package_id = ?",
    [package_id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error fetching package",
          error: err,
        });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Package not found" });
      }

      // Wrap the result in a success response
      res.json({ success: true, data: results[0] });
    }
  );
});

// POST to update the package
app.post("/edit_package", uploadPackageEdit, async (req, res) => {
  const { package_id, name, description, price, duration_days } = req.body;
  const admin_id = req.session?.admin?.admin_id;
  const imageFile = req.file;

  if (!admin_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  let query, params;

  if (imageFile) {
    const imagePath = imageFile.filename;
    query = `
      UPDATE packages
      SET name = ?, description = ?, price = ?, duration_days = ?, image_path = ?, admin_id = ?
      WHERE package_id = ?
    `;
    params = [
      name,
      description,
      price,
      duration_days,
      imagePath,
      admin_id,
      package_id,
    ];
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
      res.json({ success: true, message: "Package updated successfully!" });
    } else {
      res.status(404).json({ success: false, message: "Package not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Database error", error });
  }
});

// Delete Package
app.get("/delete_package", async (req, res) => {
  const packageId = req.query.id;

  if (!packageId) {
    return res.send("No package ID found");
  }

  db.query(
    "SELECT image_path FROM packages WHERE package_id = ?",
    [packageId],
    (err, results) => {
      if (err) {
        return res.send("Database error: " + err);
      }

      if (results.length === 0) {
        return res.send("Package not found");
      }

      const imagePath = results[0].image_path;

      db.query(
        "DELETE FROM packages WHERE package_id = ?",
        [packageId],
        (deleteErr) => {
          if (deleteErr) {
            return res.send("Package deletion unsuccessful: " + deleteErr);
          }
          return res.send("Package and image deleted successfully");
        }
      );
    }
  );
});

// GET package discount by promo_code
app.get("/package_discounts", (req, res) => {
  const promo_code = req.query.promo_code;

  if (!promo_code) {
    return res
      .status(400)
      .json({ success: false, message: "Missing promo_code" });
  }

  db.query(
    "SELECT * FROM package_discounts WHERE promo_code = ? LIMIT 1",
    [promo_code],
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ success: false, message: "Database error", error: err });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Promo code not found" });
      }

      res.json({ success: true, discount: results[0] });
    }
  );
});

// GET a discount by ID
app.get("/get_discount", (req, res) => {
  const discount_id = req.query.discount_id;

  if (!discount_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing discount_id" });
  }

  db.query(
    "SELECT * FROM discounts WHERE discount_id = ?",
    [discount_id],
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ success: false, message: "Database error", error: err });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Discount not found" });
      }

      res.json({ success: true, discount: results[0] });
    }
  );
});

// PUT to update a discount
app.put("/update_discount", (req, res) => {
  const {
    discount_id,
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
  } = req.body;

  const admin_id = req.session?.admin?.admin_id;
  if (!admin_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  if (!discount_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing discount_id" });
  }

  const sql = `
    UPDATE discounts SET
      discount_name = ?,
      discount_type = ?,
      discount_value = ?,
      promo_code = ?,
      package_id = ?,
      valid_from = ?,
      valid_to = ?,
      is_active = ?,
      code_required = ?,
      admin_id = ?
    WHERE discount_id = ?
  `;

  const params = [
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
    admin_id,
    discount_id,
  ];

  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("Update error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error", error: err });
    }

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Discount not found" });
    }

    res.json({ success: true, message: "Discount updated successfully!" });
  });
});
// GET discount by ID
app.get("/get_discount", (req, res) => {
  const discount_id = req.query.discount_id;

  if (!discount_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing discount_id" });
  }

  db.query(
    "SELECT * FROM discounts WHERE discount_id = ?",
    [discount_id],
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ success: false, message: "Database error", error: err });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Discount not found" });
      }

      res.json({ success: true, discount: results[0] });
    }
  );
});

// PUT to update discount
app.put("/update_discount", (req, res) => {
  const {
    discount_id,
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
  } = req.body;

  const admin_id = req.session?.admin?.admin_id;
  if (!admin_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const sql = `
    UPDATE discounts SET 
      discount_name = ?, 
      discount_type = ?, 
      discount_value = ?, 
      promo_code = ?, 
      package_id = ?, 
      valid_from = ?, 
      valid_to = ?, 
      is_active = ?, 
      code_required = ?, 
      admin_id = ?
    WHERE discount_id = ?
  `;

  const values = [
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
    admin_id,
    discount_id,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Update error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Discount not found" });
    }

    res.json({ success: true, message: "Discount updated successfully!" });
  });
});
// GET discount by ID using query string
app.get("/get_discount", (req, res) => {
  const discount_id = req.query.discount_id;

  if (!discount_id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing discount_id in query" });
  }

  db.query(
    "SELECT * FROM discounts WHERE discount_id = ?",
    [discount_id],
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ success: false, message: "Database error", error: err });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Discount not found" });
      }

      res.json({ success: true, discount: results[0] });
    }
  );
});

// PUT update discount
app.put("/update_discount", (req, res) => {
  const {
    discount_id,
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
  } = req.body;

  const admin_id = req.session?.admin?.admin_id;

  if (!admin_id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const sql = `
    UPDATE discounts SET 
      discount_name = ?, 
      discount_type = ?, 
      discount_value = ?, 
      promo_code = ?, 
      package_id = ?, 
      valid_from = ?, 
      valid_to = ?, 
      is_active = ?, 
      code_required = ?, 
      admin_id = ?
    WHERE discount_id = ?
  `;

  const params = [
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
    admin_id,
    discount_id,
  ];

  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("Update error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error", error: err });
    }

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Discount not found" });
    }

    res.json({ success: true, message: "Discount updated successfully!" });
  });
});

// Delete Package
app.get("/delete_package", async (req, res) => {
  const packageId = req.query.id;

  if (!packageId) {
    return res.send("No package ID found");
  }

  db.query(
    "SELECT image_path FROM packages WHERE package_id = ?",
    [packageId],
    (err, results) => {
      if (err) {
        return res.send("Database error: " + err);
      }

      if (results.length === 0) {
        return res.send("Package not found");
      }

      const imagePath = results[0].image_path;

      db.query(
        "DELETE FROM packages WHERE package_id = ?",
        [packageId],
        (deleteErr) => {
          if (deleteErr) {
            return res.send("Package deletion unsuccessful: " + deleteErr);
          }
          return res.send("Package and image deleted successfully");
        }
      );
    }
  );
});

//View Tour
app.get("/view_tours", (req, res) => {
  const query =
    "SELECT tour_id, name, description, price, image_path FROM tours";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching tours:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});

// Manage Discounts
app.get("/manage_discounts", (req, res) => {
  const sql = `
  SELECT 
    d.id,
    d.discount_name,
    d.discount_type,  
    d.promo_code,
    d.discount_value,
    d.valid_from,
    d.valid_to,
    d.is_active,
    d.package_id,
    p.name,
    a.name AS admin_name
  FROM package_discounts d
  LEFT JOIN admins a ON a.admin_id = d.admin_id
  LEFT JOIN packages p ON p.package_id = d.package_id
  ORDER BY d.id ASC
`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Manage Discounts Query Error:", err);
      return res.status(500).json({
        success: false,
        error: "Database error",
        details: err.message,
      });
    }
    const formattedResults = results; // or your formatting logic

    res.json(formattedResults);
  });
});

// Route: Get Packages for Discount
app.get("/get_packages_for_discount", (req, res) => {
  const sql = `SELECT package_id, name FROM packages`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }
    res.json({ success: true, packages: results });
  });
});

// Route: Add Discount
app.post("/add_discount", (req, res) => {
  const {
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
  } = req.body;

  // Safely check for session and admin_id
  const admin_id =
    req.session && req.session.admin && req.session.admin.admin_id
      ? req.session.admin.admin_id
      : 1; // fallback to 1 if not logged in (or handle error if needed)

  if (
    !discount_name ||
    !discount_type ||
    !discount_value ||
    !valid_from ||
    !valid_to
  ) {
    return res.status(400).json({
      success: false,
      message: "All required fields must be provided",
    });
  }

  const numericValue = parseFloat(discount_value);
  if (
    discount_type === "percentage" &&
    (numericValue <= 0 || numericValue > 100)
  ) {
    return res.status(400).json({
      success: false,
      message: "Percentage discount must be between 0 and 100",
    });
  }

  const sql = `
    INSERT INTO package_discounts (
      discount_name,
      discount_type,
      discount_value,
      promo_code,
      package_id,
      valid_from,
      valid_to,
      is_active,
      code_required,
      admin_id,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  const values = [
    discount_name,
    discount_type,
    numericValue,
    code_required ? promo_code : null,
    package_id || null,
    valid_from,
    valid_to,
    is_active ? 1 : 0,
    code_required ? 1 : 0,
    admin_id,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Add Discount Error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to add discount",
        error: err.message,
      });
    }

    res.json({
      success: true,
      message: "Discount added successfully",
      discount_id: result.insertId,
    });
  });
});

// GET /edit_discounts
app.get("/edit_discounts", async (req, res) => {
  const discount_id = req.query.discount_id;

  const getPackages = () =>
    new Promise((resolve, reject) => {
      db.query(
        "SELECT package_id, name AS package_name FROM packages",
        (err, results) => {
          if (err) return reject(err);
          resolve(results);
        }
      );
    });

  if (discount_id) {
    const sql = `
      SELECT 
        id,
        discount_name AS name,
        discount_type,
        discount_value AS value,
        promo_code AS code,
        package_id,
        DATE_FORMAT(valid_from, '%Y-%m-%d') AS valid_from,
        DATE_FORMAT(valid_to, '%Y-%m-%d') AS valid_to,
        is_active,
        code_required
      FROM package_discounts
      WHERE id = ?
    `;

    db.query(sql, [discount_id], async (err, discountResults) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }

      if (!discountResults.length) {
        return res.status(404).json({
          success: false,
          message: "Discount not found",
        });
      }

      try {
        const packages = await getPackages();
        return res.json({
          success: true,
          data: discountResults[0],
          packages,
        });
      } catch (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to load packages",
        });
      }
    });
  } else {
    // No discount_id – just return package list
    getPackages()
      .then((packages) => res.json({ success: true, packages }))
      .catch((err) =>
        res.status(500).json({ success: false, message: err.message })
      );
  }
});
// POST /edit_discount
app.post("/edit_discount", (req, res) => {
  const {
    discount_id,
    discount_name,
    discount_type,
    discount_value,
    promo_code,
    package_id,
    valid_from,
    valid_to,
    is_active,
    code_required,
  } = req.body;

  if (new Date(valid_from) >= new Date(valid_to)) {
    return res
      .status(400)
      .json({ success: false, message: "End date must be after start date" });
  }

  if (
    discount_type === "percentage" &&
    (discount_value < 0 || discount_value > 100)
  ) {
    return res.status(400).json({
      success: false,
      message: "Percentage discount must be between 0 and 100",
    });
  }

  const sql = `
    UPDATE package_discounts
    SET 
      discount_name = ?, 
      discount_type = ?, 
      discount_value = ?, 
      promo_code = ?, 
      package_id = ?, 
      valid_from = ?, 
      valid_to = ?, 
      is_active = ?, 
      code_required = ? 
    WHERE id = ?
  `;

  const values = [
    discount_name,
    discount_type,
    parseFloat(discount_value),
    code_required ? promo_code : null,
    package_id || null,
    valid_from,
    valid_to,
    is_active ? 1 : 0,
    code_required ? 1 : 0,
    discount_id,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Discount not found or no changes made",
      });
    }

    res.json({
      success: true,
      message: "Discount updated successfully",
      discount_id,
    });
  });
});

// DELETE Discount endpoint
app.delete("/discounts/:id", async (req, res) => {
  const discountId = req.params.id;

  if (!discountId) {
    return res.status(400).json({
      success: false,
      message: "No discount ID provided",
    });
  }

  db.query(
    "DELETE FROM package_discounts WHERE id = ?",
    [discountId],
    (deleteErr, result) => {
      if (deleteErr) {
        console.error("Database error:", deleteErr);
        return res.status(500).json({
          success: false,
          message: "Database error",
          error: deleteErr.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Discount not found",
        });
      }

      res.json({
        success: true,
        message: "Discount deleted successfully",
      });
    }
  );
});
// app.get("/manage_discounts", (req, res) => {
//   const sql = `
//     SELECT
//       d.discount_id,
//       d.promo_code,
//       d.discount_amount,
//       d.valid_from,
//       d.valid_to,
//       d.is_active,
//       d.created_at,
//       a.name AS admin_name
//     FROM discounts d
//     LEFT JOIN admins a ON a.admin_id = d.admin_id
//     ORDER BY d.discount_id ASC
//   `;

//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("Manage Discounts Query Error:", err);
//       return res.status(500).json({
//         success: false,
//         error: "Database error",
//         details: err.message,
//       });
//     }

//     // Format the results with proper data types
//     const formattedResults = results.map((discount) => ({
//       ...discount,
//       is_active: discount.is_active === 1, // Convert tinyint to boolean
//       valid_from: discount.valid_to
//         ? new Date(discount.valid_from).toISOString()
//         : null,
//       valid_to: discount.valid_to
//         ? new Date(discount.valid_to).toISOString()
//         : null,
//       created_at: discount.created_at
//         ? new Date(discount.created_at).toISOString()
//         : null,
//     }));

//     res.json({
//       success: true,
//       data: formattedResults,
//     });
//   });
// });

// // Add Discount (without image)
// app.post("/add_discount", (req, res) => {
//   const {
//     name,
//     description,
//     discount_amount,
//     valid_from,
//     valid_to,
//     is_active,
//   } = req.body;
//   const admin_id = req.session?.admin?.admin_id;
//   const created_at = new Date().toISOString().slice(0, 19).replace("T", " ");

//   const sql = `INSERT INTO discounts
//               (name, description, discount_amount, valid_from, valid_to, is_active, created_at, admin_id)
//               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

//   db.query(
//     sql,
//     [
//       name,
//       description,
//       discount_amount,
//       valid_from,
//       valid_to,
//       is_active,
//       created_at,
//       admin_id,
//     ],
//     (err, result) => {
//       if (err) {
//         console.error("Database error:", err);
//         return res.status(500).json({
//           success: false,
//           message: "Database error",
//           error: err.message,
//         });
//       }

//       res.json({
//         success: true,
//         message: "Discount added successfully.",
//         discount: {
//           name,
//           description,
//           discount_amount,
//           valid_from,
//           valid_to,
//           is_active,
//         },
//       });
//     }
//   );
// });

// // GET discount details by ID
// app.get("/edit_discounts", (req, res) => {
//   const discount_id = req.query.discount_id;

//   if (!discount_id) {
//     return res.status(400).json({
//       success: false,
//       message: "Missing discount_id in query",
//     });
//   }

//   db.query(
//     "SELECT * FROM discounts WHERE discount_id = ?",
//     [discount_id],
//     (err, results) => {
//       if (err) {
//         return res.status(500).json({
//           success: false,
//           message: "Error fetching discount",
//           error: err.message,
//         });
//       }

//       if (results.length === 0) {
//         return res.status(404).json({
//           success: false,
//           message: "Discount not found",
//         });
//       }

//       res.json({
//         success: true,
//         data: results[0],
//       });
//     }
//   );
// });

// // POST to update the discount
// app.post("/edit_discount", async (req, res) => {
//   const {
//     discount_id,
//     name,
//     description,
//     discount_amount,
//     valid_from,
//     valid_to,
//     is_active,
//   } = req.body;
//   const admin_id = req.session?.admin?.admin_id;

//   if (!admin_id) {
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized",
//     });
//   }

//   const query = `
//     UPDATE discounts
//     SET name = ?, description = ?, discount_amount = ?,
//         valid_from = ?, valid_to = ?, is_active = ?, admin_id = ?
//     WHERE discount_id = ?
//   `;

//   const params = [
//     name,
//     description,
//     discount_amount,
//     valid_from,
//     valid_to,
//     is_active,
//     admin_id,
//     discount_id,
//   ];

//   try {
//     const [result] = await db.promise().query(query, params);

//     if (result.affectedRows > 0) {
//       res.json({
//         success: true,
//         message: "Discount updated successfully!",
//       });
//     } else {
//       res.status(404).json({
//         success: false,
//         message: "Discount not found",
//       });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Database error",
//       error: error.message,
//     });
//   }
// });

// // Delete Discount
// app.get("/delete_discount", async (req, res) => {
//   const discountId = req.query.id;

//   if (!discountId) {
//     return res.status(400).json({
//       success: false,
//       message: "No discount ID provided",
//     });
//   }

//   db.query(
//     "DELETE FROM discounts WHERE discount_id = ?",
//     [discountId],
//     (deleteErr, result) => {
//       if (deleteErr) {
//         return res.status(500).json({
//           success: false,
//           message: "Database error",
//           error: deleteErr.message,
//         });
//       }

//       if (result.affectedRows === 0) {
//         return res.status(404).json({
//           success: false,
//           message: "Discount not found",
//         });
//       }

//       res.json({
//         success: true,
//         message: "Discount deleted successfully",
//       });
//     }
//   );
// });

// All tours
app.get("/tours", (req, res) => {
  const query = "SELECT * FROM tours";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching tours" });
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

// View Package
app.get("/view_packages", (req, res) => {
  const query =
    "SELECT package_id, name, description, price, image_path, duration_days FROM packages";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching tours:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});

// Package details
app.get("/packages/:id", (req, res) => {
  const packageId = req.params.id;

  const query = "SELECT * FROM packages WHERE package_id = ?";
  db.query(query, [packageId], (err, results) => {
    if (err) {
      console.error("Error fetching package details:", err);
      return res.status(500).json({ message: "Server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Package not found" });
    }
    res.json(results[0]);
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
