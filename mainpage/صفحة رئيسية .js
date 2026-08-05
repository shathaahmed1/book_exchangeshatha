/* هاد عشان جزء الهيدر انواع الكتب */
const typebook = [
  { name: 'كتب الأدب', id: 'lit' }, { name: 'كتب دينية', id: 'rel' }, { name: 'الطب والصحة', id: 'health' }, { name: 'كتب للأطفال', id: 'kids' },
  { name: 'تطوير الذات', id: 'selfdev' }, { name: 'روايات', id: 'novels' }, { name: 'تاريخ', id: 'hist' }, { name: 'علوم وتكنولوجيا', id: 'tech' }
];

let str = '';
typebook.forEach((a) => {
  str += `<li><a class="dropdown-item" href="#${a.id}">${a.name}</a></li>`;
});
if (document.getElementById('typebook')) {
  document.getElementById('typebook').innerHTML = str;
}

/* كود الكارد من Bootstrap */
function createBookCard(book) {

  // console.log("Book Name:", book.name, "Image Value:", book.image); مجرد تست

  let imagePath = book.image;
  
  if (book.image && !book.image.startsWith('../') && !book.image.startsWith('http')) {
    imagePath = `http://127.0.0.1:3000/uploads/${book.image}`;
  }

  return `
    <div class="col-md-4 col-lg-3 mb-4">
      <div class="card h-100 shadow-sm border">
        <img src="${imagePath}" class="card-img-top" alt="${book.name}" style="height: 230px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title fw-bold">${book.name}</h5>
          <p class="card-text text-muted mb-1">السعر الأصلي: <del>${book.OPrice} دينار</del></p>
          <p class="card-text text-success fw-bold">سعر البيع: ${book.SPrice} دينار</p>
        </div>
        <div class="card-footer bg-white border-0 pb-3">
          <button class="btn btn-outline-danger order-btn" data-name="${book.name}" data-price="${book.SPrice}">
            طلب الكتاب
          </button>
            </div>
          </div>
             </div>
  `;
}




// دالة جلب وعرض الكتب من الباك إند
async function displayBooks() {
  const Bookdist = {
    1: "literature-container", // الأدب
    2: "health-container",     // الصحة والتغذية
    3: "islamic-container",    // كتب دينية
    4: "kids-container",       // أطفال
    5: "self-container",       // تطوير الذات
    6: "novels-container",     // روايات
    7: "history-container",    // تاريخ
    8: "science-container"     // علوم وتكنولوجيا
  };

  try {

const response = await fetch('http://127.0.0.1:3000/api/books');
    const fetchedBooks = await response.json();

    Object.keys(Bookdist).forEach(catId => {
      const container = document.getElementById(Bookdist[catId]);
      if (container) {
        const catBooks = fetchedBooks.filter(b => b.category_id == catId);
        container.innerHTML = catBooks.map(createBookCard).join('');
      }
    });

    if (typeof injectModalAndEvents === "function") {
      injectModalAndEvents();
    }

  } catch (error) {
    console.error('حدث خطأ أثناء جلب الكتب من السيرفر:', error);
  }
}








//  استدعاء الدالة لما نحميل الصفحة
document.addEventListener("DOMContentLoaded", displayBooks);

function injectModalAndEvents() {
  const modalHTML = `
    <div id="customOrderModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:9999; justify-content:center; align-items:center;">
      <div style="background:#fff; padding:25px; border-radius:12px; max-width:420px; width:90%; text-align:center; box-shadow:0 5px 15px rgba(0,0,0,0.3); font-family:sans-serif;">
        <h4 style="margin-top:0; color:#dc3545;">طلب كتاب: <span id="customModalBookTitle" style="color:#0d6efd;"></span></h4>
        <hr style="margin: 15px 0; border: 0; border-top: 1px solid #eee;">
        <p style="font-size:16px; margin-bottom:10px;">
          يرجى التواصل مع الرقم لطلب الكتاب:<br>
          <a href="tel:0788421640" style="font-weight:bold; font-size:22px; color:#0d6efd; text-decoration:none; display:inline-block; margin:10px 0;">0788421640</a>
        </p>
        <div style="background:#e7f1ff; color:#0c5460; padding:10px; border-radius:6px; font-size:14px; margin-bottom:15px;">
          📌 يرجى إرسال <strong>اسم الكتاب</strong> عند التواصل.<br>
          <strong>الدفع عند الاستلام</strong>
        </div>
        <p style="font-weight:bold; color:#198754; font-size:16px; margin-bottom:15px;">
          السعر: <span id="customModalBookPrice"></span> دينار
        </p>
        <a id="customWhatsappBtn" href="#" target="_blank" style="display:block; background:#25d366; color:#fff; text-decoration:none; padding:12px; border-radius:6px; font-weight:bold; margin-bottom:10px;">
          💬 التواصل عبر الواتساب مباشرة
        </a>
        <button id="closeCustomModal" style="width:100%; background:#6c757d; color:#fff; border:none; padding:10px; border-radius:6px; cursor:pointer; font-weight:bold;">إغلاق</button>
      </div>
    </div>
  `;

  if (!document.getElementById('customOrderModal')) {
    const modalWrapper = document.createElement('div');
    modalWrapper.innerHTML = modalHTML;
    document.body.appendChild(modalWrapper.firstElementChild);
  }

  const modal = document.getElementById('customOrderModal');
  const closeBtn = document.getElementById('closeCustomModal');

  const allOrderButtons = document.querySelectorAll('.order-btn');
  allOrderButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      const bookName = button.getAttribute('data-name');
      const bookPrice = button.getAttribute('data-price');

      document.getElementById('customModalBookTitle').innerText = bookName;
      document.getElementById('customModalBookPrice').innerText = bookPrice;

      const phone = "962788421640"; 
      const message = `مرحباً، أرغب بطلب كتاب "${bookName}" بسعر ${bookPrice} دينار (الدفع عند الاستلام).`;
      
      document.getElementById('customWhatsappBtn').setAttribute('href', `https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
      
      modal.style.display = 'flex';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }

  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
}