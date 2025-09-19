// Helper: Base64URL Encode/Decode

// Encode to Base64URL
function base64UrlEncode(data) {
    return Buffer.from(data)              // Convert the input string into a Buffer (binary data)
        .toString("base64")               // Encode that binary data into standard Base64
        .replace(/=/g, "")                // Remove '=' padding (optional in Base64URL)
        .replace(/\+/g, "-")              // Replace '+' with '-' (URL-safe)
        .replace(/\//g, "_");              // Replace '/' with '_' (URL-safe)
}

// Decode from Base64URL
function base64UrlDecode(encodedData) {
    const base64 = encodedData
        .replace(/-/g, "+")               // Convert '-' back to '+'
        .replace(/_/g, "/");               // Convert '_' back to '/'
    return Buffer.from(base64, "base64")   // Decode Base64 back to bytes
        .toString();                       // Convert bytes back to a normal string
}

// Test
console.log("Encoded Data:", base64UrlEncode("hello")); // aGVsbG8
console.log("Decoded Data:", base64UrlDecode("aGVsbG8")); // hello
///////////////////////////////////////////////

const crypto = require("crypto");

// Hash function
function hash(payload, secret, header) {
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  return crypto
    .createHmac("sha256", secret)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest("hex");
}

// Test
// const header1 = { alg: "HS256", typ: "JWT" }; // Customizable
// const payload1 = { userId: 123, exp: Math.floor(Date.now() / 1000) + 60 }; // Custom payload
// const secret1 = "my-secret-key";

// console.log("Hash:", hash(payload1, secret1, header1));
const mySecret = require("crypto").randomBytes(64).toString("hex");
console.log("Generated Secret:", mySecret); // Example strong secret
/////////////////////////////////////////////////////////


function jwtSign(payload, secret ,header = {alg:"HS256", typ: "JWT"}){
    const encodedHeader = base64UrlEncode(JSON.stringify(header))
    const encodedPayload = base64UrlDecode(JSON.stringify(payload));

    // step 2: create asignature using the encoded header, payload and secret
    const signature = hash(payload, secret, header);

    // step 3: combine all parts into the JWT structure
    return `${encodedHeader}.${encodedPayload}.${signature}`;
}

/// simulating jwt.sing();

function jwtverify(token,secret) {
    const [encodedHeader, encodedPayload, signature] = token.split(".");
    
    if(!encodedHeader || !encodedPayload, !signature) {
        return {valid: false, error: "malformed token"};
    }

    // decoded header and payload
    const header = JSON.parse(base64UrlDecode(encodedHeader));
    const payload = JSON.parse(base64UrlDecode(encodedPayload));

    // recreate signature
    const validSignature = hash(payload, secret, header); 

    // compsare signitures
    if (validSignature !== signature){
        return {valid: false, error: "invalid signiture"};

    }
    return {valid: true, payload: payload};
}

console.log(jwtverify(token2, mySecret2));

