// Navigation Highlight
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = '#e67e22';
            link.style.fontWeight = 'bold';
        }
    });
});

// تشغيل صوت الكلب
function playDogSound() {
    var sound = new Audio("audio/dog-bark.mp3");
    sound.play();
}

// تكبير وتصغير النص
let fontSize = 16;

function increaseFont() {
    fontSize += 2;
    document.documentElement.style.fontSize = fontSize + "px";
}

function decreaseFont() {

    if(fontSize > 12){
        fontSize -= 2;
        document.documentElement.style.fontSize = fontSize + "px";
    }

}

let currentLang = 'en';

function changeLang() {

    if(currentLang === 'en') {

        document.documentElement.lang = "ar";
        document.body.dir = "rtl";

        document.getElementById('siteTitle')?.innerText = 'لوبينغ هومز';
        document.getElementById('heroText')?.innerText = 'فندق للكلاب في هونج كونج';

        document.getElementById('navHome')?.innerText = 'الرئيسية';
        document.getElementById('navAbout')?.innerText = 'من نحن';
        document.getElementById('navServices')?.innerText = 'خدماتنا';
        document.getElementById('navContact')?.innerText = 'اتصل بنا';

        document.getElementById('contactBtn')?.innerText = 'تواصل معنا';
        document.getElementById('packagesBtn')?.innerText = 'الباقات';

        currentLang = 'ar';

    } else {

        document.documentElement.lang = "en";
        document.body.dir = "ltr";

        document.getElementById('siteTitle')?.innerText = 'Loving Homes';
        document.getElementById('heroText')?.innerText = 'Dog Hotel in Hong Kong';

        document.getElementById('navHome')?.innerText = 'Home';
        document.getElementById('navAbout')?.innerText = 'About';
        document.getElementById('navServices')?.innerText = 'Services';
        document.getElementById('navContact')?.innerText = 'Contact';

        document.getElementById('contactBtn')?.innerText = 'Contact Us';
        document.getElementById('packagesBtn')?.innerText = 'Packages';

        currentLang = 'en';

    }

}
// قراءة النص المحدد
function speakSelectedText(){

    if(currentLang !== 'en'){
        alert("Text reader works only in English");
        return;
    }

    let text = window.getSelection().toString();

    if(text.length === 0){
        alert("Please select text first");
        return;
    }

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
}