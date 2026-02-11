require('dotenv').config()
const express = require('express')
const app = express()
//const port = 3000;

app.get('/', (req, res) => {
    function party() {
        return "I am in party mode";
    }
    let details = party();
    res.send(details);
})

app.get('/twitter', (req, res) => {
    res.send('Welcome to Twitter')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})
