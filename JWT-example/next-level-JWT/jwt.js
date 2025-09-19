const jwt = require("jsonwebtoken");

const token = jwt.sign(payload, secret, { expiresIn: "1h" });
const decoded = jwt.verify(token, secret);

console.log('')
console.log(decoded);