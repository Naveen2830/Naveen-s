// server.js
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection details
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Vasavi@14', // Replace with your MySQL password
    database: 'naveens_cabs'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err.stack);
        return;
    }
    console.log('Connected to MySQL database as ID ' + db.threadId);
});

// Endpoint to handle booking submissions
app.post('/api/book-cab', (req, res) => {
    const {
        customer_name,
        phone_number,
        car_name,
        trip_type,
        pickup_location,
        dropoff_location,
        pickup_date,
        pickup_time,
        return_date,
        return_time,
        kms_included,
        distance_km,
        total_fare
    } = req.body;

    let sql;
    let values;

    // Insert into the correct table based on trip type
    switch (trip_type) {
        case 'Local':
        case 'Airport':
            sql = `INSERT INTO ${trip_type.toLowerCase()}_trips (customer_name, phone_number, car_name, pickup_location, pickup_date, pickup_time, kms_included, total_fare) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
            values = [customer_name, phone_number, car_name, pickup_location, pickup_date, pickup_time, kms_included, total_fare];
            break;
        case 'Round Trip':
            sql = 'INSERT INTO round_trips (customer_name, phone_number, car_name, pickup_location, dropoff_location, pickup_date, pickup_time, return_date, return_time, distance_km, total_fare) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            values = [customer_name, phone_number, car_name, pickup_location, dropoff_location, pickup_date, pickup_time, return_date, return_time, distance_km, total_fare];
            break;
        case 'One Way':
            sql = 'INSERT INTO one_way_trips (customer_name, phone_number, car_name, pickup_location, dropoff_location, pickup_date, pickup_time, distance_km, total_fare) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
            values = [customer_name, phone_number, car_name, pickup_location, dropoff_location, pickup_date, pickup_time, distance_km, total_fare];
            break;
        default:
            return res.status(400).send({ message: 'Invalid trip type' });
    }

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Database insertion error:', err);
            return res.status(500).send({ message: 'Error saving booking details to the database.' });
        }
        res.status(200).send({ message: 'Booking details saved successfully!', bookingId: result.insertId });
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});