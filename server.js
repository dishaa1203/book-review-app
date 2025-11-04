const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const { general } = require('./general.js');
const { authenticated } = require('./auth_users.js');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(session({ secret: "fingerprint", resave: true, saveUninitialized: true }));

app.use("/", general);
app.use("/", authenticated);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
