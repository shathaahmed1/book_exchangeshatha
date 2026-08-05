const express = require('express');
const cors = require('cors'); 
const con = require('./db');

const app = express();

app.use(cors()); 
app.use(express.json());

// معلومات السيرفر  
const serverInfo = {
    host: '127.0.0.1',
    port: 3000
};

// Create api
app.get('/api/books', (req, res) => {
    con.query('SELECT * FROM books', (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(result);
    });
});




// لتسجيل الدخول
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
    con.query(sql, [email, password], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.length > 0) {
        
            res.json({ message: "تم تسجيل الدخول بنجاح", user: results[0] });
        } else {
      
            res.status(401).json({ error: "الإيميل أو كلمة المرور غير صحيحة" });
        }
    });
});


//  إنشاء حساب جديد (Register)
app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;

 // بدور عليهم كلهم 
    const findUser = 'SELECT * FROM users WHERE email = ?';
    con.query(findUser, [email], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.length > 0) { //  تعني انه لقى اكتر من مستخدم بنفس البريد 
            return res.status(400).json({ error: 'البريد الإلكتروني مُسجل مسبقاً!' });
        }

        // إدخال المستخدم الجديد 
        const insertUser = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        con.query(insertUser, [name, email, password], (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });  //  هاد بده يرجعلي شو الايرور 
            }
res.json({ message: 'تم إنشاء الحساب !' });
        });
    });
});



const multer = require('multer');//مكتبة لتخزين الصور اللي بحملهم المستخدم 
const path = require('path');

// لتخزين الصور 
const storage = multer.diskStorage(
    {
    destination: function (req, file, cb) {//  بحدد اسم الملف اللي بدي اخزن فيه
        cb(null, 'uploads/'); 
    },


    filename: function (req, file, cb)
     {
        cb(null, Date.now() + path.extname(file.originalname)); // حتى امنع تكرار الاسماء للكتب 
    }
});






const upload = multer({ storage: storage });


app.post('/api/books', upload.single('bookImage'), (req, res) => {
   










    const { name, OPrice, SPrice, category_id, exchange_book } = req.body;
    const imageName = req.file ? req.file.filename : 'default.jpg'; 

  




    const sql = 'INSERT INTO books (name, OPrice, SPrice, image, category_id, exchange_book) VALUES (?, ?, ?, ?, ?, ?)';
    
    con.query(sql, [name, OPrice, SPrice, imageName, category_id, exchange_book], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ 
            message: 'تم إضافة الكتاب بنجاح!', 
            bookId: result.insertId,
            image: imageName 
        });
    });
});




//  عرض الصور على المتصفح
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



// تمرير لمعلومات السيرفر 
app.listen(serverInfo.port, serverInfo.host, () => {
    console.log(`Server is running on http://${serverInfo.host}:${serverInfo.port}`);
});