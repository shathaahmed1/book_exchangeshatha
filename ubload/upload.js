const addBookForm = document.getElementById('addBook');
if (addBookForm) {
    addBookForm.addEventListener('submit', function (e) {
        e.preventDefault(); //بتمنع الصفحة من عمل تحديث، وبتعطي الفرصة لكود الجافا سكريبت أنه يبعث البيانات براحته عبر  fetch

        const formData = new FormData();

        formData.append('name', document.getElementById('bookTitle').value);
        formData.append('category_id', document.getElementById('bookCategory').value);
        
        formData.append('OPrice', document.getElementById('OPrice').value);
        formData.append('SPrice', document.getElementById('sPrice').value); 
        



        const imageInput = document.getElementById('bookImage');
        if (imageInput && imageInput.files[0]) {
            formData.append('bookImage', imageInput.files[0]);
        }

        fetch('http://127.0.0.1:3000/api/books', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('حدث خطأ: ' + data.error);
            } else {
                alert('تم نشر الكتاب وتخزينه ح! ');
                window.location.href = '../mainpage/صفحة رئيسية.html';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('حدث خطأ أثناء الاتصال بالسيرفر!');
        });
    });
}