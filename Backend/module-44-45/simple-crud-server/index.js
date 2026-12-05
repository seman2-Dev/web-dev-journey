'use client';
import express from "express";
import { MongoClient, ObjectId } from 'mongodb';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

const client = new MongoClient(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dfbl7kr.mongodb.net/?appName=Cluster0`);

export async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("Successfully Connected to MongoDB");
        return client;
    } catch(err) {
        console.error("Failed to connect to MongoDB", err);
        throw err;
    }
}
// await connectToMongoDB();

const connectedClient = await connectToMongoDB();
const db = connectedClient.db('m44-crud-operation');
const users = db.collection('users');

app.get('/', (req, res) => {
    res.send('Simple CRUD Server is runnign')
});

app.get('/users', async(req, res) => {
    try {
        const allUsers = await users.find({}).toArray();
        res.json(allUsers);
    } catch (error) {
        console.error("Failed to retrieve users", error);
        res.status(500).json({ error: "Failed to retrieve users" });
    }
});

app.get('/users/:id', async(req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await users.findOne(query);
    if (!result) {
        return res.status(404).json({ error: "User not found" });
    }
    res.send(result);
});

app.post('/users', async(req, res) => {
    try {
        const { name, email } = req.body ?? {};

        if (typeof name !== 'string' || !name.trim() ||
            typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({ error: "Name and email are required" });
        }

        const newUser = { name: name.trim(), email: email.trim() };
        const result = await users.insertOne(newUser);
        res.status(201).json({ message: "User created successfully", userId: result.insertedId });
    } catch (error) {
        console.error("Failed to create user", error);
        res.status(500).json({ error: "Failed to create user" });
    }
});

app.delete('/users/:id', async(req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await users.deleteOne(query);
    if (result.deletedCount === 0) {
        return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
});

// app.put('/users/:id', async(req, res) => {
//     const id = req.params.id;
//     const { name, email } = req.body ?? {};
//     const query = { _id: new ObjectId(id) };
//     const updateDoc = {
//         $set: {
//             name: name,
//             email: email
//         }
//     };
//     const result = await users.updateOne(query, updateDoc);
//     if (result.matchedCount === 0) {
//         return res.status(404).json({ error: "User not found" });
//     }
//     res.json({ message: "User updated successfully" });
// });

// Optional: Handle 404 for undefined routes

// app.use((req, res) => {
//     res.status(404).json({ error: "Route not found" });
// });

app.listen(port, () => {
    console.log(`Simple CRUD Server is running on port: ${port}`);
});