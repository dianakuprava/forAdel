const box = document.getElementById("box");
const boxContainer  = document.getElementById("boxContainer");
const heartContainer = document.getElementById("heartContainer");
const surpriseBtn = document.getElementById("surpriseBtn");
const instruction = document.getElementById("instruction");

let isOpened=false;

function createCardboardPieces() {
    for (let i=0; i<8; i++) {
        const piece= document.createElement('div');
        piece.style.cssText = `
            position: fixed;
            width: 15px;
            height: 15px;
            background: #d2b48c;
            border: 1px solid #8b5a2b;
            border-radius: 2px;
            left: ${50 + (Math.random() - 0.5) * 20}vw;
            top: 50vh;
            z-index: 1000;
            pointer-events: none;
        `;

        document.body.appendChild(piece);

        const angle = (Math.random() - 0.5) * 200;
        const distance = 100 + Math.random() * 100;

        const animation = piece.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${-50 - Math.random() * 100}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });

        animation.onfinish = () => piece.remove();
    }
}

function openSurprise() {
    if (isOpened) return;
    
    isOpened = true;
    surpriseBtn.disabled = true;
    
    boxContainer.classList.add('lift');
    
    createCardboardPieces();
    
    setTimeout(() => {
        heartContainer.classList.add('show');
        
        instruction.style.display = 'none';
        
        surpriseBtn.style.display = 'none';
        

    }, 300);
}

surpriseBtn.addEventListener('click', openSurprise)
