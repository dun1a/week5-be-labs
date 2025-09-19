const bcrypt = require('bcrypt');

async function hashPassword() {
    const password = 'hyunechanniejin';

    try{
        // generate a salt with 10 rounds (10 is default)
        const salt = await bcrypt.genSalt(10);

        // hash the password using the generate salt
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('Password: ', password);
        console.log('Salt: ', salt);
        console.log('Hashed Password: ', hashedPassword);

    }catch(err) {
        console.error('Error:', err);
    }
}

hashPassword();

// comparing password with hash

// async function comparePassword() {
//     const inputPassword = 'hyunechanniejin';
//     const hashedPassword = '$2b$10$TTRUNsIkwNlfwAz863feSeB5ieq68Egl9H7CQPufUeHRlWDq9Wqsq'
    
//     try{
//         const isMatch = await bcrypt.compare(inputPassword, hashedPassword);

//         if(isMatch) {
//             console.log('Password is correct');
//         } else{
//             console.log('Password is incorrect');
//         }
//     } catch(err){
//         console.error('Error', err);
//     }
// }

// comparePassword();


////////////////////////////////////////////
// no async function

// const password = 'sheeshkabaab';
// const salt = bcrypt.genSaltSync(10);
// const hashedPassword = bcrypt.hashSync(password, salt);
// console.log('Synchronous Hashed password: ', hashedPassword);