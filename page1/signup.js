document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault(); // يمنع  تحديث الصفحة

  
    const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
const matchPassword = document.getElementById('regConfirmPassword').value;

    //  التحقق من تطابق كلمتي المرور
    if (password !== matchPassword ) {
        alert('كلمات المرور غير متطابقة!');
        return;
    }


    fetch('http://127.0.0.1:3000/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert('خطأ: ' + data.error);
        } else {
            alert('تم إنشاء الحساب وتخزينه  ');
            window.location.href = '../mainpage/صفحة رئيسية.html';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('حدث خطأ أثناء الاتصال بالسيرفر');
    });
});