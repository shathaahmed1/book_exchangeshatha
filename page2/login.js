const logapi = 'http://127.0.0.1:3000/api/login';

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('typeEmailX-2').value;
    const password = document.getElementById('typePasswordX-2').value;

    fetch(logapi, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.user) {
            alert('تم تسجيل الدخول ');
            localStorage.setItem('user', JSON.stringify(data.user)); //عشان يحافظ ع جلستي طول ما انا بنتقل بين الصفحات 
            window.location.href = '../mainpage/صفحة رئيسية.html';
        } else {
            alert(data.error); 
        }
    });
});