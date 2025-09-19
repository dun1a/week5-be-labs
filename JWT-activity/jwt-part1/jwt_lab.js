// Step 4: Creating and Signing a JWT

// importing jsonwebtoken library
const jwt = require('jsonwebtoken');

//Function to create and sign a JWT
function createJWT(){
    const payload = {
        userId: 123,
        username: 'exapmpleUser'
    };
    const secretKey = 'a-string-secret-at-least-256-bits-long';  // Replace with own secret key

    // sign the JWT with the payload and secret key
    const token = jwt.sign(payload, secretKey);

    console.log('JWT Token:', token);
}
//call the function to create and sign a JWT
createJWT();
//output = JWT Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywidXNlcm5hbWUiOiJleGFwbXBsZVVzZXIiLCJpYXQiOjE3NTgyODg0ODN9.7XAGLM4d0Vl1Oq4VJe_6ha3VegoZk3HyIj355g7LuoI


// Step 5: Verifying a JWT

// Function to verify a JWT
function verifyJWT(token) {
    const secretKey = 'a-string-secret-at-least-256-bits-long'; // replace with actual secret key

    jwt.verify(token, secretKey, (err, decoded) => {
        if(err){
            console.error('JET Verification Failed:', err.message);
        } else {
            console.log('JWT Verified. Decoded:', decoded);
        }
    });
}

// replace 'yourTokenHere' with JWT token you generated in step 4
const jwtTokenVerify = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywidXNlcm5hbWUiOiJleGFwbXBsZVVzZXIiLCJpYXQiOjE3NTgzMDM4MzB9.kxRnycvSc_nq9z4yzz2UOGecLMeJ8fESVJrvHiW9K6A';

verifyJWT(jwtTokenVerify);


///////////////////
// Step 6: Decoding a JWT
function decodeJWT(token){
    const decoded = jwt.decode(token);

    console.log('Decoded JWT:', decoded);
}

// replace 'yourTokenHere with the token you generated in step 4.
const jwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywidXNlcm5hbWUiOiJleGFwbXBsZVVzZXIiLCJpYXQiOjE3NTgzMDM4MzB9.kxRnycvSc_nq9z4yzz2UOGecLMeJ8fESVJrvHiW9K6A";

// call the function to decode the JWT
decodeJWT(jwtToken);
