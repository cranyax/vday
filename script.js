document.addEventListener("DOMContentLoaded", () => {
  initPetals();
  initButtons();
});

function initPetals() {
  const container = document.getElementById("petals-container");
  const petalCount = 20;

  for (let i = 0; i < petalCount; i++) {
    createPetal(container);
  }
}

function createPetal(container) {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  // Random initial position
  petal.style.left = Math.random() * 100 + "%";

  // Random animation properties
  const duration = 8 + Math.random() * 10;
  const delay = Math.random() * 5;

  petal.style.animationDuration = `${duration}s`;
  petal.style.animationDelay = `-${delay}s`; // Negative delay to start mid-animation

  container.appendChild(petal);
}

function initButtons() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  // Messages for YES hover
  const messages = [
    "You know you want to! 🌻",
    "It's destiny! ✨",
    "Don't break my heart! 💔",
    "Click me! Click me! 💛",
    "Best decision ever! 🚀",
    "I promise to buy you flowers! 💐",
  ];

    // Hover listener removed as requested - messages will loop automatically when button is huge!
    /*
    yesBtn.addEventListener('mouseenter', () => {
        const msg = messages[Math.floor(Math.random() * messages.length)];
        showTooltip(yesBtn, msg);
    });
    */

  yesBtn.addEventListener("click", () => {
    celebrateAndRedirect();
  });

    // NO button physics
    let escapeCount = 0;
    const noMessages = [
        "Are you sure? 🥺",
        "Lots of ghoomi ghoomi! 🚗",
        "Think about the sunflowers! 🌻🌻",
        "But we look so cute together! 💕",
        "Please? 🥺",
        "Don't be cold! ❄️",
        "Just click YES! 💛",
        "I'll cook for you! 🍝",
        "Free hugs forever! 🤗"
    ];
    
    document.addEventListener('mousemove', (e) => {
        const rect = noBtn.getBoundingClientRect();
        const container = document.querySelector('.container');
        const containerRect = container.getBoundingClientRect();
        const buttonsContainerRect = document.querySelector('.buttons').getBoundingClientRect();
        
        const btnCenter = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
        
        const mouse = { x: e.clientX, y: e.clientY };
        
        const dist = Math.sqrt(Math.pow(mouse.x - btnCenter.x, 2) + Math.pow(mouse.y - btnCenter.y, 2));
        
        const triggerDistance = 120; // Increased trigger distance
        
        if (dist < triggerDistance) {
            escapeCount++;
            
            // Vector from mouse to button
            const angle = Math.atan2(btnCenter.y - mouse.y, btnCenter.x - mouse.x);
            
            // Move away
            const moveDist = 200; // significantly increased jump distance (was 80)
            
            // Calculate new position relative to the viewport first to check direction
            let idealX = btnCenter.x + Math.cos(angle) * moveDist;
            let idealY = btnCenter.y + Math.sin(angle) * moveDist;
            
            // Convert to relative coordinates within the .buttons container
            let newLeft = idealX - buttonsContainerRect.left - rect.width/2;
            let newTop = idealY - buttonsContainerRect.top - rect.height/2;

            // Boundaries relative to .buttons container
            const minLeft = containerRect.left - buttonsContainerRect.left + 20; 
            const maxLeft = containerRect.right - buttonsContainerRect.left - rect.width - 20;
            const minTop = containerRect.top - buttonsContainerRect.top + 20;
            const maxTop = containerRect.bottom - buttonsContainerRect.top - rect.height - 20;

            // Clamp
            newLeft = Math.max(minLeft, Math.min(maxLeft, newLeft));
            newTop = Math.max(minTop, Math.min(maxTop, newTop));
            
            // If the calculation puts it at the edge/clamp (cornered), try to jump to opposite side
            // Simple check: if delta is small despite desire to move
            
            // Apply new position
            noBtn.style.position = 'absolute';
            noBtn.style.left = newLeft + 'px';
            noBtn.style.top = newTop + 'px';
            
            // Grow YES button with CAP
            const currentScale = parseFloat(yesBtn.getAttribute('data-scale')) || 1;
            const maxScale = 3.0;
            
            if (currentScale < maxScale) { 
                const newScale = currentScale + 0.1; 
                yesBtn.style.transform = `scale(${newScale})`;
                yesBtn.setAttribute('data-scale', newScale);
                
                // Check if we just hit the peak
                if (newScale >= maxScale) {
                    startYesMessageLoop(yesBtn, messages);
                }
            }
            
            // Leave trail
            createSeedTrail(btnCenter.x, btnCenter.y);
            
            // Show persuasion message occasionally
            // INCREASE this number to make messages appear LESS often (slower speed)
            // DECREASE this number to make messages appear MORE often (faster speed)
            if (escapeCount % 35 === 0) { 
                const msg = noMessages[Math.floor(Math.random() * noMessages.length)];
                const msgX = buttonsContainerRect.left + newLeft;
                const msgY = buttonsContainerRect.top + newTop;
                showFloatingText(msgX, msgY, msg);
            }
        }
    });

    // Remove hover listener since we want auto-loop at peak only
    // yesBtn.addEventListener('mouseenter', ...); 
}

let messageLoopActive = false;
function startYesMessageLoop(btn, messages) {
    if (messageLoopActive) return;
    messageLoopActive = true;
    
    let index = 0;
    
    // Immediate first message
    showTooltip(btn, messages[0]);
    
    setInterval(() => {
        index = (index + 1) % messages.length;
        showTooltip(btn, messages[index]);
    }, 2000); // Change message every 2 seconds
}

function showFloatingText(x, y, text) {
    const floatEl = document.createElement('div');
    floatEl.innerText = text;
    Object.assign(floatEl.style, {
        position: 'fixed',
        left: x + 'px',
        top: y + 'px',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#E91E63', // Pink
        pointerEvents: 'none',
        opacity: '1',
        transition: 'all 1.5s ease',
        zIndex: '100',
        textShadow: '1px 1px 2px white',
        whiteSpace: 'nowrap'
    });
    
    document.body.appendChild(floatEl);
    
    setTimeout(() => {
        floatEl.style.transform = 'translateY(-50px)'; // Float up
        floatEl.style.opacity = '0';
    }, 50);
    
    setTimeout(() => floatEl.remove(), 1500);
}

function showTooltip(element, text) {
  // Remove existing tooltips
  const existing = document.querySelector(".floating-tooltip");
  if (existing) existing.remove();

  const tooltip = document.createElement("div");
  tooltip.className = "floating-tooltip";
  tooltip.innerText = text;

  Object.assign(tooltip.style, {
    position: "absolute",
    background: "#FFF",
    padding: "5px 10px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    pointerEvents: "none",
    zIndex: "100",
    fontSize: "0.9rem",
    color: "#E91E63",
    border: "1px solid #FF69B4",
    top: "-40px",
    left: "50%",
    transform: "translateX(-50%)",
    whiteSpace: "nowrap",
  });

  element.appendChild(tooltip); // Append to button so it moves with it? relative parent needed
  // Actually button is relative, so appending to it should work for positioning relative to it

  setTimeout(() => tooltip.remove(), 2000);
}

function createSeedTrail(x, y) {
  const seed = document.createElement("div");
  seed.innerText = "🌻"; // Using emoji for simplicity or could be small dot
  Object.assign(seed.style, {
    position: "fixed",
    left: x + "px",
    top: y + "px",
    fontSize: "10px",
    pointerEvents: "none",
    opacity: "0.8",
    transition: "all 1s ease",
    zIndex: "5",
  });

  document.body.appendChild(seed);

  setTimeout(() => {
    seed.style.transform = "translateY(20px)";
    seed.style.opacity = "0";
  }, 50);

  setTimeout(() => seed.remove(), 1000);
}

function celebrateAndRedirect() {
  // Confetti explosion
  var duration = 1500;
  var end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 7,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 7,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  // Play sound if possible? (Browser auto-play strict, skipped for now or add click sound)

  setTimeout(() => {
    window.location.href = "success.html";
  }, 1500);
}
