document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // 1. ضبط المظهر تلقائياً حسب إعدادات الجهاز
    const setTheme = (isDark) => {
        if (isDark) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    };

    setTheme(prefersDarkScheme.matches);

    prefersDarkScheme.addEventListener('change', (e) => {
        setTheme(e.matches);
    });

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    // 2. إرسال الطلب مباشرة إلى واتساب
    const contactForm = document.getElementById('contact-form');
    const statusMsg = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const clientName = document.getElementById('name').value;
        const clientPhone = document.getElementById('phone').value;
        const clientMessage = document.getElementById('message').value;

        // غير الرقم ده لرقمك بصيغة دولية بدون علامة + أو أصفار في البداية
        const myWhatsappNumber = "201107884282"; // مثال: 201234567890

        const text = `أهلاً، عندي طلب مشروع جديد:%0A` +
                     `*الاسم:* ${clientName}%0A` +
                     `*رقم التواصل:* ${clientPhone}%0A` +
                     `*التفاصيل:* ${clientMessage}`;

        const whatsappUrl = `https://wa.me/${myWhatsappNumber}?text=${text}`;
        
        statusMsg.textContent = "جاري تحويلك إلى واتساب لإرسال الطلب...";
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
        
        setTimeout(() => {
            statusMsg.textContent = '';
        }, 5000);
    });
});