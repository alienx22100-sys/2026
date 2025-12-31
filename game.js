// 1. إعداد المشهد ثلاثي الأبعاد
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('experience-canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// 2. نظام الجزيئات (Particles)
const particlesCount = 5000;
const posArray = new Float32Array(particlesCount * 3);
for(let i=0; i<particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}
const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({ size: 0.005, color: 0x00FF41 });
const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

camera.position.z = 3;

// 3. منطق التحكم والجدول الزمني (GSAP)
const tl = gsap.timeline();

// دخول أولي
tl.from("#status-text", { opacity: 0, duration: 2 });

document.getElementById('initiate-btn').addEventListener('click', () => {
    gsap.to("#initiate-btn", { opacity: 0, display: "none" });
    gsap.to("#status-text", { color: "#FF3B30", text: "SYSTEM COMPROMISED" });
    document.getElementById('warning-box').classList.remove('hidden');
    gsap.to("#warning-box", { opacity: 1, duration: 1 });
});

document.getElementById('confirm-btn').addEventListener('click', () => {
    // لحظة الانفجار (The Blackout)
    gsap.to("#ui-layer", { opacity: 0, duration: 0.2 });
    
    // تحويل الجزيئات إلى انفجار
    gsap.to(particlesMesh.rotation, { y: 10, duration: 2 });
    gsap.to(particlesMesh.scale, { x: 20, y: 20, z: 20, duration: 1 });
    
    setTimeout(startPurge, 2000);
});

function startPurge() {
    const words = ["FEAR", "DELAY", "NOISE", "EXCUSES", "FAILURE"];
    const container = document.getElementById('purge-container');
    const wordEl = document.getElementById('purge-word');
    
    container.classList.remove('hidden');
    gsap.to(container, { opacity: 1 });

    let i = 0;
    const interval = setInterval(() => {
        if(i < words.length) {
            wordEl.innerText = words[i];
            gsap.fromTo(wordEl, { scale: 0.5, opacity: 0 }, { scale: 1.5, opacity: 1, duration: 0.4 });
            i++;
        } else {
            clearInterval(interval);
            show2026();
        }
    }, 1000);
}

function show2026() {
    gsap.to("#purge-container", { opacity: 0, display: "none" });
    
    // تأثير ولادة 2026 مبهراً
    particlesMaterial.color.set(0xffffff);
    gsap.to(particlesMesh.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" });
    
    document.getElementById('final-message').classList.remove('hidden');
    gsap.to("#final-message", { opacity: 1, duration: 3 });
    
    const manifesto = ["No more preparation.", "No more waiting.", "Execution only.", "This year won't be different.", "Unless you are."];
    let mIndex = 0;
    const manifestoDiv = document.getElementById('manifesto');

    const mInterval = setInterval(() => {
        if(mIndex < manifesto.length) {
            const p = document.createElement('p');
            p.innerText = manifesto[mIndex];
            p.style.opacity = 0;
            manifestoDiv.appendChild(p);
            gsap.to(p, { opacity: 1, y: -10, duration: 1 });
            mIndex++;
        } else {
            clearInterval(mInterval);
            document.getElementById('enter-btn').classList.remove('hidden-btn');
            gsap.to("#enter-btn", { opacity: 1, display: "block", duration: 2 });
        }
    }, 2000);
}

// حلقة التحديث (Animation Loop)
function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.001;
    renderer.render(scene, camera);
}
animate();