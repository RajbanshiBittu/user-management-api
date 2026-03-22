import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "../users.db");

// Database helper functions
const openDB = () => {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(dbPath, (err) => {
            if (err) reject(err);
            else resolve(db);
        });
    });
};

const runSQL = (db, sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
};

const prepareAndInsert = (db, users) => {
    return new Promise((resolve, reject) => {
        const stmt = db.prepare(
            `INSERT OR IGNORE INTO users (name, email, age) VALUES (?, ?, ?)`
        );

        stmt.on('error', reject);

        let count = 0;
        users.forEach((user) => {
            stmt.run([user.name, user.email, user.age], function(err) {
                if (err) {
                    stmt.finalize();
                    reject(err);
                    return;
                }
                count++;
            });
        });

        stmt.finalize((err) => {
            if (err) reject(err);
            else resolve(count);
        });
    });
};

// Male names (50+ names)
const maleNames = [
    "Bittu", "Raju", "Amit", "Raj", "Arjun", "Arun", "Ashok", "Atul", "Adil", "Amar",
    "Anand", "Akshay", "Bhavesh", "Bhanu", "Brijesh", "Chandra", "Chirag", "Chetan", "Deepak", "Devendra",
    "Devesh", "Dharmendra", "Dilip", "Dinesh", "Eknath", "Farhan", "Faisal", "Girish", "Gaurav", "Gajendra",
    "Garvit", "Harish", "Hari", "Harsh", "Hemant", "Hemendra", "Hrishikesh", "Ishan", "Imran", "Ishwar",
    "Jagdish", "Janardan", "Javed", "Jitendra", "Jatin", "Kamal", "Karan", "Keshav", "Khurram", "Kishor",
    "Kiran", "Lakshminarayan", "Lalit", "Lokesh", "Mahendra", "Manoj", "Madhav", "Manohar", "Manish", "Mirza"
];

// Female names (50+ names)
const femaleNames = [
    "Aisha", "Anjali", "Anu", "Ananya", "Anisa", "Anitha", "Ankita", "Arshi", "Aruna", "Ashima",
    "Asha", "Ashwini", "Ava", "Avni", "Ayesha", "Babita", "Bani", "Banita", "Basanti", "Bela",
    "Bella", "Bhakti", "Bhanu", "Bhanupriya", "Bhavna", "Bhavi", "Bhawna", "Bhoomika", "Bhumika", "Bhumini",
    "Bianca", "Bilkis", "Bindiya", "Bindu", "Birangana", "Bisakha", "Bishakha", "Bishnupriya", "Bistra", "Bithika",
    "Bithya", "Bitten", "Bitusha", "Bivid", "Bividha", "Bivisha", "Bivithi", "Bivoni", "Biya", "Biyanka",
    "Chhavi", "Chandrika", "Chanda", "Chandni", "Chaya", "Chitra", "Chumki", "Damayanti", "Dani", "Darshini"
];

// Email domains for variety
const emailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "email.com"];

// Generate unique emails
const generateEmails = (count) => {
    const emails = [];
    const usedEmails = new Set();

    for (let i = 1; i <= count; i++) {
        let email;
        do {
            const randomDomain = emailDomains[Math.floor(Math.random() * emailDomains.length)];
            email = `user${i}@${randomDomain}`;
        } while (usedEmails.has(email));

        usedEmails.add(email);
        emails.push(email);
    }
    return emails;
};

// Generate random age between 18 and 65
const generateAge = () => {
    return Math.floor(Math.random() * (65 - 18 + 1)) + 18;
};

// Combine all names
const allNames = [...maleNames, ...femaleNames];

// Generate user data following schema: name, email, age
const generateUsers = (count) => {
    const users = [];
    const emails = generateEmails(count);

    for (let i = 0; i < count; i++) {
        const name = allNames[Math.floor(Math.random() * allNames.length)];
        const email = emails[i];
        const age = generateAge();

        users.push({ name, email, age });
    }

    return users;
};

// Insert 100 users into database
const insertUsers = async () => {
    try {
        console.log("📌 Opening database connection...");
        const db = await openDB();
        console.log("✓ Database connection opened");

        // Create table with schema from config/db.config.js
        console.log("📌 Creating/verifying users table...");
        await runSQL(
            db,
            `CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                age INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )`
        );
        console.log("✓ Table verified with schema:");
        console.log("   - id (PRIMARY KEY, AUTOINCREMENT)");
        console.log("   - name (TEXT, NOT NULL)");
        console.log("   - email (TEXT, UNIQUE, NOT NULL)");
        console.log("   - age (INTEGER)");
        console.log("   - created_at (DATETIME, DEFAULT CURRENT_TIMESTAMP)");

        console.log("\n📌 Generating 100 users with diverse names...");
        const users = generateUsers(100);
        console.log(`✓ Generated ${users.length} user records`);

        // Start transaction
        console.log("\n📌 Starting database transaction...");
        await runSQL(db, "BEGIN TRANSACTION");
        console.log("✓ Transaction started");

        // Insert users
        console.log("📌 Inserting 100 users into database...");
        await prepareAndInsert(db, users);
        console.log("✓ All users inserted using prepared statements");

        // Commit transaction
        console.log("📌 Committing transaction...");
        await runSQL(db, "COMMIT");
        console.log("✓ Transaction committed successfully");

        // Display sample users
        console.log("\n📋 Sample users inserted:");
        users.slice(0, 5).forEach((user, index) => {
            console.log(`   ${index + 1}. ${user.name} | ${user.email} | Age: ${user.age}`);
        });
        console.log(`   ... and ${users.length - 5} more users`);

        console.log("\n" + "=".repeat(50));
        console.log("✓ SUCCESS: 100 users inserted successfully!");
        console.log("=".repeat(50));
        console.log(`\nDatabase location: ${dbPath}`);
        console.log("Duplicate emails are handled gracefully with INSERT OR IGNORE\n");

        db.close();
        process.exit(0);
    } catch (error) {
        console.error("\n❌ ERROR:", error.message);
        console.error("\nStack:", error.stack);
        process.exit(1);
    }
};

// Run the script
insertUsers();
