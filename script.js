document.addEventListener("DOMContentLoaded", () => {
    // Referencias
    const tipBtn = document.getElementById("tip-btn");
    const toast = document.getElementById("cyber-toast");
    
    // --- EFECTO GLITCH EN HOVER DEL TÍTULO PRINCIPAL ---
    const glitchElement = document.querySelector('.glitch-text');
    let originalText = glitchElement.innerText;
    let chars = '!<>-_\\/[]{}—=+*^?#________';
    
    glitchElement.addEventListener('mouseover', () => {
        let iterations = 0;
        const interval = setInterval(() => {
            glitchElement.innerText = originalText.split('')
                .map((letter, index) => {
                    if (index < iterations) return originalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            if (iterations >= originalText.length) clearInterval(interval);
            iterations += 1 / 3;
        }, 30);
    });

    // --- FUNCIÓN COPIAR AL PORTAPAPELES (GORRA VIRTUAL) ---
    const copyAlias = "repartobuenaonda";

    tipBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(copyAlias)
                .then(() => showToast())
                .catch(err => fallbackCopy(copyAlias));
        } else {
            fallbackCopy(copyAlias);
        }
    });

    function fallbackCopy(text) {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.top = "0";
        tempInput.style.left = "0";

        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();

        try {
            document.execCommand("copy");
            showToast();
        } catch (err) {
            console.error("Fallback: El navegador no soporta copiado.", err);
        }
        document.body.removeChild(tempInput);
    }

    // --- MANEJO DEL TOAST ---
    let toastTimer;
    function showToast() {
        toast.classList.remove("toast-hidden");
        
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { 
            toast.classList.add("toast-hidden"); 
        }, 3500);
    }
});
