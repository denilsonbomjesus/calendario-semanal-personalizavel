document.addEventListener('DOMContentLoaded', () => {
    const daysContainer = document.querySelector('.days-container');
    const globalTooltip = document.getElementById('global-tooltip'); // Pega o tooltip global
    const weekdays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
    const today = new Date().getDay();
    const startHour = 7;
    const hourHeight = 40;
    
    const activities = [
        { day: 'Terça', title: 'Presencial', info: 'Trabalho Presencial.', hora: '12h30 - 17h', local: 'Escritório de Processos', start: 12.5, end: 17 },
        { day: 'Quarta', title: 'Presencial', info: 'Trabalho Presencial.', hora: '7h - 17h', local: 'Escritório de Processos', start: 7, end: 17 },
        { day: 'Sexta', title: 'Presencial', info: 'Trabalho Presencial.', hora: '7h - 17h', local: 'Escritório de Processos', start: 7, end: 17 }
    ];
    
    function getPosition(hour) {
        const totalMinutes = (hour - startHour) * 60;
        return totalMinutes * (hourHeight / 60);
    }

    weekdays.forEach((day, index) => {
        const dayColumn = document.createElement('div');
        dayColumn.classList.add('day-column');
        
        if (index + 1 === today) { dayColumn.classList.add('today'); }

        const dayHeader = document.createElement('div');
        dayHeader.classList.add('day-header');
        dayHeader.textContent = day;
        if (index + 1 === today) { dayHeader.classList.add('today'); }
        dayColumn.appendChild(dayHeader);

        const dayEvents = document.createElement('div');
        dayEvents.classList.add('day-events');
        
        for (let i = startHour; i < 18; i++) {
            const eventSlot = document.createElement('div');
            eventSlot.classList.add('event-slot');
            dayEvents.appendChild(eventSlot);
        }
        
        // --- LÓGICA DE CRIAÇÃO DE EVENTOS E TOOLTIP MODIFICADA ---
        const dayActivities = activities.filter(activity => activity.day === day);
        dayActivities.forEach(activity => {
            const event = document.createElement('div');
            event.classList.add('event');

            const startPos = getPosition(activity.start);
            const endPos = getPosition(activity.end);
            const duration = endPos - startPos;
            
            event.style.top = `${startPos}px`;
            event.style.height = `${duration}px`;

            event.innerHTML = `<span class="event-title">${activity.title}</span>`;

            // Guarda as informações no elemento para o JS acessar
            event.dataset.info = activity.info;
            event.dataset.hora = activity.hora;
            event.dataset.local = activity.local;

            // Eventos de mouse para mostrar/esconder o tooltip global
            event.addEventListener('mouseover', (e) => {
                globalTooltip.innerHTML = `
                    <strong>${e.currentTarget.dataset.info}</strong>
                    <br>
                    Horário: ${e.currentTarget.dataset.hora}
                    <br>
                    Local: ${e.currentTarget.dataset.local}
                `;
                
                const rect = e.currentTarget.getBoundingClientRect();
                globalTooltip.style.left = `${rect.left + rect.width / 2}px`;
                globalTooltip.style.top = `${rect.top}px`;
                globalTooltip.style.transform = `translate(-50%, -100%) translateY(-10px)`;
                
                globalTooltip.style.opacity = '1';
                globalTooltip.style.visibility = 'visible';
            });

            event.addEventListener('mouseout', () => {
                globalTooltip.style.opacity = '0';
                globalTooltip.style.visibility = 'hidden';
            });
            
            dayEvents.appendChild(event);
        });

        dayColumn.appendChild(dayEvents);
        daysContainer.appendChild(dayColumn);
    });

    function updateTimeLine() {
        const now = new Date();
        const currentDay = now.getDay();
        
        const oldLine = document.querySelector('.current-time-line');
        if (oldLine) { oldLine.remove(); }

        // Mostra a linha do tempo apenas no dia atual e dentro do horário de trabalho
        if (currentDay >= 1 && currentDay <= 5 && now.getHours() >= startHour && now.getHours() < 18) {
            const currentHour = now.getHours() + (now.getMinutes() / 60);
            const positionTop = getPosition(currentHour);
            
            const todayColumn = document.querySelector('.day-column.today .day-events');
            
            if (todayColumn) {
                const timeLine = document.createElement('div');
                timeLine.classList.add('current-time-line');
                timeLine.style.top = `${positionTop}px`;
                todayColumn.appendChild(timeLine);
            }
        }
    }
    updateTimeLine();
    setInterval(updateTimeLine, 60000);
});