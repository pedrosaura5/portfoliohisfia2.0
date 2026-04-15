document.addEventListener('DOMContentLoaded', () => {

    // --- Demo 1: Phone Agent Logic ---
    const btnPhoneCall = document.getElementById('btn-phone-call');
    const btnPhoneEnd = document.getElementById('btn-phone-end');
    const phoneStatusText = document.getElementById('phone-status-text');
    const phoneTimer = document.getElementById('phone-timer');
    const phoneAvatar = document.querySelector('.phone-avatar');
    
    let callTimerInterval;
    let secondsElapsed = 0;

    function formatTime(secs) {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    btnPhoneCall.addEventListener('click', () => {
        btnPhoneCall.classList.add('hidden');
        phoneStatusText.textContent = 'Conectando...';
        
        setTimeout(() => {
            btnPhoneEnd.classList.remove('hidden');
            phoneTimer.classList.remove('hidden');
            phoneAvatar.classList.add('calling');
            phoneStatusText.textContent = 'Llamada en progreso';
            
            secondsElapsed = 0;
            phoneTimer.textContent = '00:00';
            callTimerInterval = setInterval(() => {
                secondsElapsed++;
                phoneTimer.textContent = formatTime(secondsElapsed);
            }, 1000);
        }, 1500);
    });

    btnPhoneEnd.addEventListener('click', () => {
        clearInterval(callTimerInterval);
        phoneAvatar.classList.remove('calling');
        btnPhoneEnd.classList.add('hidden');
        phoneTimer.classList.add('hidden');
        phoneStatusText.textContent = 'Llamada finalizada';
        
        setTimeout(() => {
            phoneStatusText.textContent = 'Listo para llamar';
            btnPhoneCall.classList.remove('hidden');
        }, 3000);
    });


    // --- Demo 2: WhatsApp AI Logic ---
    const btnWaStart = document.getElementById('btn-wa-start');
    const waWindow = document.getElementById('whatsapp-window');
    
    const waFlow = [
        { sender: 'user', text: "Busco automatizar mis pipelines comerciales." },
        { sender: 'bot', text: "¡Excelente! Vamos a automatizarlo. ¿Qué CRM operan en su empresa actualmente?", delay: 1000 },
        { sender: 'user', text: "Operamos con HubSpot.", delay: 2000 },
        { sender: 'bot', text: "Perfecto. Disponemos de orquestación nativa mediante API con HubSpot. He reservado un espacio en agenda mañana para evaluar la arquitectura.", delay: 1500 }
    ];

    btnWaStart.addEventListener('click', () => {
        btnWaStart.disabled = true;
        btnWaStart.textContent = 'Simulando transmisión...';
        
        let currentStep = 0;

        function renderNextMessage() {
            if (currentStep >= waFlow.length) {
                setTimeout(() => {
                    btnWaStart.disabled = false;
                    btnWaStart.textContent = 'Reiniciar simulación';
                    // clear window except first msg
                    while(waWindow.children.length > 1) {
                        waWindow.removeChild(waWindow.lastChild);
                    }
                    currentStep = 0;
                }, 5000);
                return;
            }

            const msgData = waFlow[currentStep];
            const delay = msgData.delay || 0;

            setTimeout(() => {
                const msgEl = document.createElement('div');
                msgEl.className = `chat-message ${msgData.sender}`;
                msgEl.textContent = msgData.text;
                waWindow.appendChild(msgEl);
                waWindow.scrollTop = waWindow.scrollHeight;
                currentStep++;
                renderNextMessage();
            }, delay);
        }

        renderNextMessage();
    });

    // --- Demo 3: Lead Qualification Bot ---
    const btnBotTest = document.getElementById('btn-bot-test');
    const btnBotReset = document.getElementById('btn-bot-reset');
    const botScreen1 = document.getElementById('bot-screen-1');
    const botScreen2 = document.getElementById('bot-screen-2');
    const botScreen3 = document.getElementById('bot-screen-3');
    const botInput = document.getElementById('bot-input');

    btnBotTest.addEventListener('click', () => {
        if(!botInput.value.trim()) {
            botInput.value = "SaaS, 80 empleados"; // default mock value
        }
        
        botScreen1.classList.add('hidden');
        botScreen2.classList.remove('hidden');

        // Simulate API call / analysis
        setTimeout(() => {
            botScreen2.classList.add('hidden');
            botScreen3.classList.remove('hidden');
        }, 2500);
    });

    btnBotReset.addEventListener('click', () => {
        botScreen3.classList.add('hidden');
        botScreen1.classList.remove('hidden');
        botInput.value = '';
    });


    // --- Demo 4: Email Automation Flow ---
    const btnEmailTrigger = document.getElementById('btn-email-trigger');
    const flowSteps = document.querySelectorAll('.flow-step');
    const flowConnectors = document.querySelectorAll('.flow-connector');

    btnEmailTrigger.addEventListener('click', () => {
        btnEmailTrigger.disabled = true;
        btnEmailTrigger.textContent = 'Secuencia en curso...';

        // Reset
        flowSteps.forEach((step, idx) => {
            if(idx > 0) step.classList.add('pending');
            step.classList.remove('active');
        });
        flowConnectors.forEach(conn => conn.classList.remove('active'));

        // Step 1 active
        flowSteps[0].classList.add('active');

        // Trigger sequence animations
        setTimeout(() => {
            flowConnectors[0].classList.add('active');
            flowSteps[0].classList.remove('active');
            flowSteps[1].classList.remove('pending');
            flowSteps[1].classList.add('active');
        }, 1500);

        setTimeout(() => {
            flowConnectors[1].classList.add('active');
            flowSteps[1].classList.remove('active');
            flowSteps[2].classList.remove('pending');
            flowSteps[2].classList.add('active');
        }, 3500);

        setTimeout(() => {
            flowSteps[2].classList.remove('active');
            btnEmailTrigger.disabled = false;
            btnEmailTrigger.textContent = 'Reiniciar demostración';
            
        }, 6000);
    });

});
