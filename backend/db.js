const mysql = require('mysql2');


const conInfo = {
    host: '127.0.0.1',
    user: 'root',
    port: 3306,
    password: '1234',
    database: 'book_exchange' 
};

//  Connection
const con = mysql.createConnection(conInfo);

// تشييك 
con.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('Connection with DB was Successful');
});

module.exports = con;