document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.getElementById('greeting-text');
    const subTextElement = document.getElementById('sub-text');
    const langSelect = document.getElementById('lang-select');
    const speakBtn = document.getElementById('speak-btn');
    const iconElement = document.querySelector('.greeting-icon');

    // 1. 文案：符合銀河與星空的浪漫
    const greetings = {
        zh: { text: "你好，世界！", lang: "zh-TW", sub: "在這無盡銀河中，很高興遇見你。", icon: "🪐" },
        en: { text: "Hello, World!", lang: "en-US", sub: "Greetings from across the galaxy.", icon: "🌌" },
        ja: { text: "こんにちは、世界", lang: "ja-JP", sub: "星々の海からご挨拶。", icon: "🚀" },
        fr: { text: "Bonjour le monde", lang: "fr-FR", sub: "Bienvenue dans l'univers numérique.", icon: "🌠" },
        es: { text: "¡Hola Mundo!", lang: "es-ES", sub: "Saludos desde las estrellas.", icon: "🔭" }
    };

    function getTimeBasedGreeting() {
        const hour = new Date().getHours();
        if (hour < 5) return "夜深了";
        if (hour < 11) return "早安";
        if (hour < 17) return "午安";
        return "晚安";
    }

    let typeInterval;
    function typeWriter(text, element, speed = 100) {
        if (typeInterval) clearInterval(typeInterval);
        element.innerHTML = "";
        let i = 0;
        typeInterval = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, speed);
    }

    function updateDisplay(langCode) {
        const data = greetings[langCode];
        const timeGreeting = getTimeBasedGreeting();
        
        iconElement.textContent = data.icon;
        typeWriter(data.text, greetingElement);
        
        subTextElement.style.opacity = 0;
        setTimeout(() => {
            if(langCode === 'zh' || langCode === 'ja') {
                subTextElement.textContent = `${timeGreeting}，${data.sub}`;
            } else {
                subTextElement.textContent = data.sub;
            }
            subTextElement.style.opacity = 1;
            subTextElement.style.transition = "opacity 1s ease";
        }, 800);
    }

    function speakText() {
        const langCode = langSelect.value;
        const data = greetings[langCode];
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(data.text);
            utterance.lang = data.lang;
            utterance.rate = 0.8;
            window.speechSynthesis.speak(utterance);
        } else {
            alert("瀏覽器不支援語音");
        }
    }

    updateDisplay('zh');

    langSelect.addEventListener('change', (e) => updateDisplay(e.target.value));
    speakBtn.addEventListener('click', () => {
        speakText();
        speakBtn.style.transform = "scale(0.95)";
        setTimeout(() => speakBtn.style.transform = "scale(1)", 150);
    });
});