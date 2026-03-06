document.addEventListener('DOMContentLoaded', () => {
    const shiftInput = document.getElementById('shift');
    const plainTextarea = document.getElementById('plain');
    const cipherTextarea = document.getElementById('cipher');

    // Funzione che sposta un singolo carattere
    function shiftChar(char, shift) {
        const code = char.charCodeAt(0);
        
        // Lettere maiuscole (A-Z)
        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
        }
        
        // Lettere minuscole (a-z)
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
        }
        
        // Ignora spazi, numeri e punteggiatura
        return char;
    }

    // Processa l'intero blocco di testo
    function processText(text, shift) {
        return text.split('').map(c => shiftChar(c, shift)).join('');
    }

    // Aggiorna da In Chiaro a Crittografato
    function updateCipher() {
        const shift = parseInt(shiftInput.value) || 0;
        cipherTextarea.value = processText(plainTextarea.value, shift);
    }

    // Aggiorna da Crittografato a In Chiaro
    function updatePlain() {
        const shift = parseInt(shiftInput.value) || 0;
        plainTextarea.value = processText(cipherTextarea.value, -shift);
    }

    // Listeners per gli input in tempo reale
    plainTextarea.addEventListener('input', updateCipher);
    cipherTextarea.addEventListener('input', updatePlain);

    // Quando la chiave cambia, aggiorniamo il crittografato in base a quello in chiaro
    shiftInput.addEventListener('input', () => {
        if (plainTextarea.value) {
            updateCipher();
        } else if (cipherTextarea.value) {
            updatePlain();
        }
    });
});
