/*
    INSTALLATION SCRIPT: npm i
    PACKAGE REQUIREMENTS:
    - express
    - cors
    - path
*/

const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
//Serve HTML file in back end
app.use(express.static(path.join(__dirname, 'public')))

//Dataset
const students = [
    {
        id: 1,
        name: "John Doe",
        yearLevel: 1,
    },
    {
        id: 2,
        name: "Jane Doe",
        yearLevel: 2,
    },
    {
        id: 3,
        name: "Johanne Doe",
        yearLevel: 3,
    },
]

//API endpoints
//GET ALL STUDENTS
app.get('/api/students', (req, res) => {
    res.json(students)
})
//ADD NEW STUDENT
app.post('/api/students', (req, res) => {
    const {name, yearLevel} = req.body
    const newStudent = {name, yearLevel}
    students.push(newStudent)

    res.json(201).json({
        message: "Student Added Successfuly",
        student: newStudent
    })
})

//Listen for incoming requests
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})