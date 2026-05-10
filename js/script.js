const canvas = document.getElementById('lienzoParticulas');
const ctx = canvas.getContext('2d');
const contenedorMensaje = document.getElementById('contenedorMensaje');
const btnSi = document.getElementById('btnSi');
const btnNo = document.getElementById('btnNo');
const pregunta = document.getElementById('pregunta');
const contenedorBotones = document.getElementById('contenedorBotones');
const mensajeFinal = document.getElementById('mensajeFinal');

let width, height;
let particulas = [];
const TOTAL_PARTICULAS = window.innerWidth < 768 ? 900 : 1200;

function redimensionarCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}
window.addEventListener('resize', redimensionarCanvas);
redimensionarCanvas();

class Particula {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 1; 
        this.targetX = this.x;
        this.targetY = this.y;
        this.color = '#ffffff';
        this.velocidad = 0.02 + Math.random() * 0.02; 
        this.anguloBalanceo = Math.random() * Math.PI * 2;
    }

    actualizar() {
        this.x += (this.targetX - this.x) * this.velocidad;
        this.y += (this.targetY - this.y) * this.velocidad;

        if (Math.abs(this.targetX - this.x) < 1) {
            this.x += Math.sin(this.anguloBalanceo) * 0.2;
            this.y += Math.cos(this.anguloBalanceo) * 0.2;
            this.anguloBalanceo += 0.03;
        }
    }

    dibujar() {
        ctx.beginPath();
        ctx.rect(this.x, this.y, this.size, this.size);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0; 
    }
}

function inicializarParticulas() {
    for (let i = 0; i < TOTAL_PARTICULAS; i++) {
        particulas.push(new Particula());
    }
}

function formarFiguras() {
    redimensionarCanvas();
    const centerX = width / 2;
    const centerY = height / 2 - 50;
    const isMobile = width <= 768;
    const P_CENTRO = Math.round(TOTAL_PARTICULAS * (isMobile ? 0.25 : 0.3));
    const P_PETALOS = Math.round(TOTAL_PARTICULAS * 0.5);
    const sunflowerCenterX = isMobile ? width * 0.5 : centerX - 180;
    const sunflowerCenterY = isMobile ? height * 0.28 : centerY;
    const heartCenterX = isMobile ? width * 0.5 : centerX + 180;
    const heartCenterY = isMobile ? height * 0.68 : centerY;

    particulas.forEach((p, index) => {
        if (index < P_CENTRO) {
            let c = 4; 
            let a = index * 137.5 * (Math.PI / 180); 
            let r = c * Math.sqrt(index);
            p.targetX = sunflowerCenterX + r * Math.cos(a);
            p.targetY = sunflowerCenterY + r * Math.sin(a);
            p.color = `hsl(${20 + Math.random() * 10}, 60%, 15%)`; 
        } else if (index < (P_CENTRO + P_PETALOS)) {
            const iPetalo = index - P_CENTRO;
            const numPetalos = 21;
            const particulasPorPetalo = P_PETALOS / numPetalos;
            const nPetaloActual = Math.floor(iPetalo / particulasPorPetalo);
            const anguloBase = (nPetaloActual * (Math.PI * 2)) / numPetalos;
            const radioInterior = 4 * Math.sqrt(P_CENTRO) + 5;
            const largoPetalo = 80; 
            const relI = (iPetalo % particulasPorPetalo) / particulasPorPetalo;
            let r = radioInterior + (relI * largoPetalo);
            let anchoMaximo = 0.2; 
            let variacionAncho = Math.sin(relI * Math.PI) * anchoMaximo;
            let anguloFinal = anguloBase + (Math.random() - 0.5) * variacionAncho;

            p.targetX = sunflowerCenterX + r * Math.cos(anguloFinal);
            p.targetY = sunflowerCenterY + r * Math.sin(anguloFinal);
            const luminosidad = 50 + Math.random() * 10;
            p.color = `hsl(45, 100%, ${luminosidad}%)`;
        } else {
            const hIndex = index - (P_CENTRO + P_PETALOS);
            const t = hIndex * 0.1;
            const escalaC = isMobile ? 5 : 7;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);

            p.targetX = heartCenterX + x * escalaC;
            p.targetY = heartCenterY - y * escalaC;
            p.color = '#ff4d6d';
        }
    });
}

function animar() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, width, height);

    particulas.forEach(p => {
        p.actualizar();
        p.dibujar();
    });

    requestAnimationFrame(animar);
}

const esquivarBoton = () => {
    btnNo.style.position = 'fixed';
    const maxX = window.innerWidth - btnNo.offsetWidth - 20;
    const maxY = window.innerHeight - btnNo.offsetHeight - 20;
    const randomX = Math.max(20, Math.floor(Math.random() * maxX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxY));
    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
};

btnNo.addEventListener('mouseover', esquivarBoton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    esquivarBoton();
});

btnSi.addEventListener('click', () => {
    pregunta.style.display = 'none';
    contenedorBotones.style.display = 'none';
    mensajeFinal.classList.remove('oculto');
    for (let i = 0; i < 30; i++) {
        let p = new Particula();
        const rect = btnSi.getBoundingClientRect();
        p.x = rect.left + rect.width / 2;
        p.y = rect.top + rect.height / 2;
        p.targetX = p.x + (Math.random() - 0.5) * 300;
        p.targetY = p.y + (Math.random() - 0.5) * 300;
        p.color = '#ffb703';
        particulas.push(p);
    }
});
inicializarParticulas();
animar(); 

setTimeout(() => {
    formarFiguras();
}, 2000);

setTimeout(() => {
    contenedorMensaje.classList.remove('oculto');
}, 7000);