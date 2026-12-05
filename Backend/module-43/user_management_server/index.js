import express from "express";
import cors from "cors";

const app = express();
app.disable('x-powered-by');
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send(`users are coming soon`);
});

const users = [
    {id: 1, name: 'user1', email: 'user1@gmail.com'},
    {id: 2, name: 'user2', email: 'user2@gmail.com'},
    {id: 3, name: 'user3', email: 'user3@gmail.com'},
    {id: 4, name: 'user4', email: 'user4@gmail.com'},
    {id: 5, name: 'user5', email: 'user5@gmail.com'}
]

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    // Temporarily store the new user in memory. In a real application, you would save this to a database.
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({success: false, message: 'Name and email are required'});
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    res.send({success: true, message: 'User added successfully'});
})

app.listen(PORT, () => [
    console.log(`Server is running on port: ${PORT}`)
]);
