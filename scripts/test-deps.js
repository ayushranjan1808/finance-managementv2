const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

console.log("bcrypt:", typeof bcrypt.hash);
console.log("jwt:", typeof jwt.sign);
console.log("mongoose:", typeof mongoose.connect);
