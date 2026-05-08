
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./travel.db');

app.use(bodyParser.json());
app.use(express.static('public'));

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS destinations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        city TEXT,
        country TEXT,
        price INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS hotels (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        hotel_name TEXT,
        city TEXT,
        price_per_night INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS flights (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        airline TEXT,
        source TEXT,
        destination TEXT,
        amount INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT,
        destination TEXT,
        hotel TEXT,
        flight TEXT,
        total_amount INTEGER
    )`);

    db.run(`INSERT INTO destinations (city, country, price)
        SELECT 'Dubai','UAE',45000
        WHERE NOT EXISTS (SELECT 1 FROM destinations)`);

    db.run(`INSERT INTO hotels (hotel_name, city, price_per_night)
        SELECT 'Royal Stay','Dubai',8000
        WHERE NOT EXISTS (SELECT 1 FROM hotels)`);

    db.run(`INSERT INTO flights (airline, source, destination, amount)
        SELECT 'IndiGo','Pune','Dubai',18000
        WHERE NOT EXISTS (SELECT 1 FROM flights)`);
});

app.get('/api/data', (req, res) => {
    db.all("SELECT * FROM destinations", [], (err, destinations) => {
        db.all("SELECT * FROM hotels", [], (err2, hotels) => {
            db.all("SELECT * FROM flights", [], (err3, flights) => {
                res.json({ destinations, hotels, flights });
            });
        });
    });
});

app.post('/api/book', (req, res) => {
    const { customer_name, destination, hotel, flight, total_amount } = req.body;

    db.run(
        `INSERT INTO bookings 
        (customer_name, destination, hotel, flight, total_amount)
        VALUES (?, ?, ?, ?, ?)`,
        [customer_name, destination, hotel, flight, total_amount],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Booking Successful!' });
        }
    );
});

app.get('/api/bookings', (req, res) => {
    db.all("SELECT * FROM bookings", [], (err, rows) => {
        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
