// Países e Fusos
const countries = [
    { name: 'Brasil', flagCode: 'br', code: 'BR', timezone: 'America/Sao_Paulo', fixedOffset: -3 },
    { name: 'China', flagCode: 'cn', code: 'CN', timezone: 'Asia/Shanghai', fixedOffset: null },
    { name: 'Ghana', flagCode: 'gh', code: 'GH', timezone: 'Africa/Accra', fixedOffset: null },
    { name: 'Argentina', flagCode: 'ar', code: 'AR', timezone: 'America/Argentina/Buenos_Aires', fixedOffset: null },
    { name: 'Dubai', flagCode: 'ae', code: 'AE', timezone: 'Asia/Dubai', fixedOffset: null },
    { name: 'Estados Unidos', flagCode: 'us', code: 'US', timezone: 'America/New_York', fixedOffset: null },
    { name: 'Chile', flagCode: 'cl', code: 'CL', timezone: 'America/Santiago', fixedOffset: null },
    { name: 'Alemanha', flagCode: 'de', code: 'DE', timezone: 'Europe/Berlin', fixedOffset: null },
    { name: 'México', flagCode: 'mx', code: 'MX', timezone: 'America/Mazatlan', fixedOffset: null }
];

// Lista de Aniversariantes
const employeeBirthdays = [
    { name: "Jaime", date: "17/01" }, { name: "Laysa", date: "04/02" },
    { name: "Mauricio", date: "23/03" }, { name: "Pedro", date: "12/04" },
    { name: "Lucas", date: "23/04" }, { name: "Paulo", date: "29/06" },
    { name: "Mariano", date: "29/08" }, { name: "Romi", date: "01/09" },
    { name: "Arthur", date: "22/09" }, { name: "Iuri", date: "02/10" },
    { name: "Gabriel", date: "03/10" }, { name: "Satish", date: "09/12" }
];

// Lógica de Aniversário (12:00 às 12:07)
function checkBirthdays() {
    const now = new Date();
    const today = now.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
    const peopleToday = employeeBirthdays.filter(p => p.date === today);
    const overlay = document.getElementById("birthday-overlay");

    if (peopleToday.length > 0 && now.getHours() === 12 && now.getMinutes() < 7) {
        document.getElementById("bday-employee-name").innerText = peopleToday.map(p => p.name).join(" e ") + "!!";
        overlay.style.display = "flex";
    } else {
        overlay.style.display = "none";
    }
}
setInterval(checkBirthdays, 30000);
checkBirthdays();

// Tradução e UI do Dashboard
const dictionary = {
    "New Year's Day": "Ano Novo", "Christmas Day": "Natal", "Good Friday": "Sexta-feira Santa",
    "Easter Monday": "Segunda-feira de Páscoa", "Independence Day": "Dia da Independência",
    "Labor Day": "Dia do Trabalho", "National Day": "Dia Nacional"
};
const translateName = (name) => dictionary[name] || name;

const container = document.getElementById('countries-container');
countries.forEach(country => {
    const safeName = country.name.replace(/\s+/g, '');
    const card = document.createElement('div');
    card.className = `country-card`;
    card.innerHTML = `
        <div class="card-header">
            <div class="country-name"><span class="flag-icon flag-icon-${country.flagCode}"></span>${country.name}</div>
        </div>
        <div class="clock-area">
            <div class="clock-time" id="time-${safeName}">--:--</div>
            <div class="clock-day" id="day-${safeName}"><i class="fa-regular fa-calendar"></i> --</div>
        </div>
        <div class="holiday-section">
            <div class="holiday-label"><i class="fa-solid fa-umbrella-beach"></i> Próximos Feriados</div>
            <div class="holiday-list" id="holiday-${safeName}"><i class="fa-solid fa-spinner fa-spin"></i> Buscando...</div>
        </div>`;
    container.appendChild(card);
});

// Sincronização e Relógios
let globalTimeDiff = 0;
(async function sync() {
    try {
        const res = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC');
        if (res.ok) {
            const data = await res.json();
            globalTimeDiff = new Date(data.utc_datetime).getTime() - Date.now();
        }
    } catch (e) { }
})();

function updateClock() {
    const nowUTC = new Date(Date.now() + globalTimeDiff);
    const brDate = new Date(nowUTC.getTime() - (3 * 3600000));
    document.getElementById('main-date').innerText = `${brDate.getUTCDate().toString().padStart(2, '0')}/${(brDate.getUTCMonth() + 1).toString().padStart(2, '0')}`;

    countries.forEach(c => {
        const safe = c.name.replace(/\s+/g, '');
        let time, day;
        if (c.fixedOffset !== null) {
            const target = new Date(nowUTC.getTime() + (c.fixedOffset * 3600000));
            time = `${target.getUTCHours().toString().padStart(2, '0')}:${target.getUTCMinutes().toString().padStart(2, '0')}`;
            day = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'][target.getUTCDay()];
        } else {
            time = nowUTC.toLocaleTimeString('pt-BR', { timeZone: c.timezone, hour: '2-digit', minute: '2-digit' });
            day = nowUTC.toLocaleDateString('pt-BR', { timeZone: c.timezone, weekday: 'long' });
        }
        document.getElementById(`time-${safe}`).innerText = time;
        document.getElementById(`day-${safe}`).innerHTML = `<i class="fa-regular fa-calendar"></i> ${day}`;
    });
}
setInterval(updateClock, 1000);
updateClock();

// APIs de Feriados e Câmbio
async function fetchHolidays() {
    countries.forEach(async (c) => {
        const el = document.getElementById(`holiday-${c.name.replace(/\s+/g, '')}`);
        try {
            const r = await fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${c.code}`);
            if (r.ok) {
                const d = await r.json();
                el.innerHTML = d.slice(0, 2).map(h => `<div><i class="fa-solid fa-calendar-day"></i> ${h.date.split('-')[2]}/${h.date.split('-')[1]} - ${translateName(h.name)}</div>`).join('');
            }
        } catch (e) { el.innerHTML = '<div>Sem dados</div>'; }
    });
}
fetchHolidays();

async function updateCurrencies() {
    try {
        const r = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,EUR-USD');
        const d = await r.json();
        const upd = (id, obj) => {
            const el = document.getElementById(id);
            const cls = parseFloat(obj.pctChange) < 0 ? 'down' : 'up';
            el.innerHTML = `<span class="${cls}">${parseFloat(obj.bid).toFixed(3)}</span>`;
        };
        upd('usd-brl', d.USDBRL); upd('eur-brl', d.EURBRL); upd('eur-usd', d.EURUSD);
    } catch (e) { }
}
setInterval(updateCurrencies, 30000);
updateCurrencies();
