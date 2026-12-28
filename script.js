// --- TAILWIND THEME (Winter palette) ---
tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    iceblue: '#38BDF8',      // Frosty Cyan
                    deepblue: '#0D2036',     // Deep Winter Night
                    midnight: '#07111F',     // Midnight Sky
                    frost: '#F8FAFC',        // Fresh Snow
                    aurora: '#2DD4BF',       // Northern Lights
                    glacier: '#16324D',      // Glacier Slate
                    silver: '#CBD5E1',
                    purple: '#A78BFA'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Impact', 'Arial Black', 'sans-serif']
            },
            screens: {
                'moto': '360px',
            }
        }
    }
}

// --- CALENDAR APP ---
// Today at midnight, so it matches the calendar cells exactly
function getToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// Open on today's date (currentDate is always the 1st of the month being viewed)
let selectedDate = getToday();
let currentDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
let isSheetExpanded = false;

// Trimmed 2026 (Dec 2+ only), Comprehensive 2027 Holidays & Events, and Key 2028 Holidays
const rawEventData = [
    // --- 2026 EVENTS (TRIMMED THROUGH DEC 1, 2026) ---
    { date: '2026-12-05', type: 'election', title: 'Gambia Presidential Election', desc: 'Presidential election cycle in Gambia.' },
    { date: '2026-12-06', type: 'global', title: 'National Day of Remembrance and Action on Violence Against Women', desc: 'Annual Canadian remembrance and action observance.' },
    { date: '2026-12-10', type: 'global', title: 'Human Rights Day', desc: 'Commemorating the Universal Declaration of Human Rights.' },
    { date: '2026-12-21', type: 'global', title: 'Winter Solstice & Yule Celebrations', desc: 'Shortest day and longest night of the year in the Northern Hemisphere.' },
    { date: '2026-12-22', type: 'election', title: 'South Sudan General Election', desc: 'National general election schedule.' },
    { date: '2026-12-25', type: 'stat', title: 'Christmas Day', desc: 'National statutory holiday across Canada.' },
    { date: '2026-12-26', type: 'stat', title: 'Boxing Day', desc: 'Statutory holiday observed in Ontario and select jurisdictions.' },
    { date: '2026-12-26', type: 'global', title: '2027 IIHF World Junior Championship Opens', desc: 'International U20 hockey tournament kick-off (runs through Jan 5, 2027).' },
    { date: '2026-12-31', type: 'adult', title: 'New Year\'s Eve', desc: 'Year-end gatherings and midnight countdowns.' },

    // --- 2027 HOLIDAYS & EVENTS (JANUARY - DECEMBER) ---
    // January 2027
    { date: '2027-01-01', type: 'stat', title: 'New Year\'s Day (2027)', desc: 'Federal and provincial statutory holiday across Canada.' },
    { date: '2027-01-05', type: 'global', title: '2027 IIHF World Junior Championship Final', desc: 'Medal round finale of the World Juniors.' },
    { date: '2027-01-06', type: 'global', title: 'Epiphany / Three Kings\' Day', desc: 'Traditional Christian feast day and cultural celebration.' },
    { date: '2027-01-18', type: 'global', title: 'Martin Luther King Jr. Day (U.S.)', desc: 'Federal holiday in the United States honoring civil rights leadership.' },

    // February 2027
    { date: '2027-02-02', type: 'adult', title: 'Groundhog Day', desc: 'Traditional North American weather lore observance.' },
    { date: '2027-02-06', type: 'global', title: 'Lunar New Year (Year of the Goat/Sheep)', desc: 'Spring Festival celebrated across East and Southeast Asia and Canadian communities.' },
    { date: '2027-02-08', type: 'global', title: 'Ramadan Begins (Tentative)', desc: 'Start of the Islamic month of fasting (subject to moon sighting).' },
    { date: '2027-02-09', type: 'adult', title: 'Shrove Tuesday / Pancake Day / Mardi Gras', desc: 'Pre-Lenten feast day celebrated with pancakes and carnivals.' },
    { date: '2027-02-10', type: 'global', title: 'Ash Wednesday', desc: 'Start of Lent in Western Christian traditions.' },
    { date: '2027-02-14', type: 'adult', title: 'Valentine\'s Day', desc: 'Annual celebration of affection, cards, and gatherings.' },
    { date: '2027-02-15', type: 'stat', title: 'Family Day / Louis Riel Day / Islander Day / Heritage Day', desc: 'Provincial statutory holiday in ON, AB, BC, SK, NB, MB, PE, and NS.' },
    { date: '2027-02-15', type: 'global', title: 'National Flag of Canada Day', desc: 'Anniversary of the 1965 inaugural hoisting of the Canadian maple leaf flag.' },
    { date: '2027-02-26', type: 'stat', title: 'Yukon Heritage Day', desc: 'Territorial statutory holiday in Yukon.' },

    // March 2027
    { date: '2027-03-08', type: 'global', title: 'International Women\'s Day', desc: 'Global observance highlighting women\'s achievements and equality.' },
    { date: '2027-03-10', type: 'global', title: 'Eid al-Fitr (Tentative)', desc: 'Islamic festival marking the end of Ramadan (subject to moon sighting).' },
    { date: '2027-03-14', type: 'adult', title: 'Daylight Saving Time Starts (2027)', desc: 'Clocks spring forward one hour in most Canadian regions.' },
    { date: '2027-03-15', type: 'school', title: 'Ontario March Break Begins', desc: 'Spring school recess week across Ontario.', rangeEnd: '2027-03-19' },
    { date: '2027-03-17', type: 'global', title: 'St. Patrick\'s Day', desc: 'Cultural celebration of Irish heritage worldwide.' },
    { date: '2027-03-20', type: 'global', title: 'Spring Equinox (Vernal Equinox)', desc: 'Astronomical start of spring in the Northern Hemisphere.' },
    { date: '2027-03-22', type: 'global', title: 'World Water Day', desc: 'United Nations observance focused on freshwater conservation.' },
    { date: '2027-03-26', type: 'stat', title: 'Good Friday (2027)', desc: 'Statutory holiday across Canada.' },
    { date: '2027-03-28', type: 'global', title: 'Easter Sunday', desc: 'Christian holiday marking Easter.' },
    { date: '2027-03-29', type: 'global', title: 'Easter Monday', desc: 'Federal holiday and observed in several provinces.' },

    // April 2027
    { date: '2027-04-01', type: 'adult', title: 'April Fools\' Day', desc: 'Traditional day of lighthearted pranks and humor.' },
    { date: '2027-04-06', type: 'global', title: 'National Tartan Day', desc: 'Celebrating Scottish heritage and tartans across Canada.' },
    { date: '2027-04-07', type: 'global', title: 'World Health Day', desc: 'WHO global public health awareness day.' },
    { date: '2027-04-09', type: 'global', title: 'Vimy Ridge Day', desc: 'Commemorating the Battle of Vimy Ridge in 1917.' },
    { date: '2027-04-22', type: 'global', title: 'Earth Day', desc: 'Global day of environmental action and sustainability.' },
    { date: '2027-04-23', type: 'global', title: 'St. George\'s Day (NL)', desc: 'Provincial holiday observed in Newfoundland and Labrador.' },

    // May 2027
    { date: '2027-05-05', type: 'global', title: 'Cinco de Mayo', desc: 'Cultural celebration of Mexican heritage and history.' },
    { date: '2027-05-09', type: 'adult', title: 'Mother\'s Day (2027)', desc: 'Observed on the second Sunday of May in Canada.' },
    { date: '2027-05-17', type: 'global', title: 'Eid al-Adha (Tentative)', desc: 'Major Islamic festival of sacrifice (subject to moon sighting).' },
    { date: '2027-05-24', type: 'stat', title: 'Victoria Day / National Patriots\' Day (2027)', desc: 'Federal holiday and National Patriots\' Day in Quebec.' },
    { date: '2027-05-31', type: 'global', title: 'Memorial Day (U.S.)', desc: 'United States holiday honoring military personnel who died in service.' },

    // June 2027
    { date: '2027-06-05', type: 'global', title: 'World Environment Day', desc: 'UN flagship day for environmental protection.' },
    { date: '2027-06-20', type: 'adult', title: 'Father\'s Day (2027)', desc: 'Observed on the third Sunday of June in Canada.' },
    { date: '2027-06-20', type: 'global', title: 'World Refugee Day', desc: 'UN observance honoring refugees worldwide.' },
    { date: '2027-06-21', type: 'stat', title: 'National Indigenous Peoples Day', desc: 'Celebrating First Nations, Inuit, and Métis heritage; statutory in NT and YT.' },
    { date: '2027-06-21', type: 'global', title: 'Summer Solstice', desc: 'Longest day of daylight in the Northern Hemisphere.' },
    { date: '2027-06-24', type: 'stat', title: 'Saint-Jean-Baptiste Day (Quebec National Holiday)', desc: 'Quebec\'s provincial holiday celebrating Québécois culture.' },

    // July 2027
    { date: '2027-07-01', type: 'stat', title: 'Canada Day & Memorial Day (NL)', desc: 'National celebration of Confederation and NL Remembrance.' },
    { date: '2027-07-04', type: 'global', title: 'Independence Day (U.S.)', desc: 'United States national holiday.' },
    { date: '2027-07-09', type: 'global', title: 'Nunavut Day', desc: 'Territorial observance marking the Nunavut Land Claims Agreement.' },
    { date: '2027-07-14', type: 'global', title: 'Bastille Day (France)', desc: 'French national day.' },

    // August 2027
    { date: '2027-08-02', type: 'stat', title: 'Civic Holiday / BC Day / Heritage Day (2027)', desc: 'First Monday in August summer holiday across ON, BC, SK, NB, NU, and others.' },
    { date: '2027-08-04', type: 'stat', title: 'Royal St. John\'s Regatta Day (NL)', desc: 'Annual civic/rowing holiday in St. John\'s, NL (weather permitting).' },
    { date: '2027-08-15', type: 'global', title: 'National Acadian Day', desc: 'Celebrating Acadian heritage and culture.' },
    { date: '2027-08-16', type: 'global', title: 'Discovery Day (Yukon)', desc: 'Territorial statutory holiday in Yukon.' },
    { date: '2027-08-20', type: 'global', title: 'FIVB Women\'s Volleyball World Championship (Canada/U.S.)', desc: 'International tournament hosted in North America (late Aug – Sept 2027).' },

    // September 2027
    { date: '2027-09-06', type: 'stat', title: 'Labour Day (2027)', desc: 'First Monday in September national statutory holiday.' },
    { date: '2027-09-07', type: 'school', title: 'Back-to-School / Fall Term Start', desc: 'Typical start of the new school year following Labour Day.' },
    { date: '2027-09-23', type: 'global', title: 'Autumnal Equinox', desc: 'Astronomical start of autumn in the Northern Hemisphere.' },
    { date: '2027-09-27', type: 'global', title: 'World Tourism Day', desc: 'Global observance highlighting travel and cultural exchange.' },
    { date: '2027-09-30', type: 'stat', title: 'National Day for Truth and Reconciliation', desc: 'Federal statutory holiday and provincial observance honoring survivors and communities.' },

    // October 2027
    { date: '2027-10-02', type: 'global', title: 'Rosh Hashanah (Tentative)', desc: 'Jewish New Year observance.' },
    { date: '2027-10-11', type: 'stat', title: 'Thanksgiving Day (Canada - 2027)', desc: 'Second Monday in October Canadian Thanksgiving statutory holiday.' },
    { date: '2027-10-18', type: 'global', title: 'Persons Day', desc: 'Commemorating the 1929 landmark legal ruling for women in Canada.' },
    { date: '2027-10-24', type: 'global', title: 'United Nations Day', desc: 'Anniversary of the UN Charter entering into force in 1945.' },
    { date: '2027-10-31', type: 'adult', title: 'Halloween', desc: 'Autumn festive evening and community celebrations.' },

    // November 2027
    { date: '2027-11-07', type: 'adult', title: 'Daylight Saving Time Ends (2027)', desc: 'Clocks fall back one hour to standard time.' },
    { date: '2027-11-08', type: 'global', title: 'National Indigenous Veterans Day', desc: 'Honoring First Nations, Inuit, and Métis military service.' },
    { date: '2027-11-11', type: 'stat', title: 'Remembrance Day (2027)', desc: 'Federal statutory holiday honoring armed forces members and veterans.' },
    { date: '2027-11-25', type: 'global', title: 'Thanksgiving Day (U.S.)', desc: 'Fourth Thursday in November American Thanksgiving holiday.' },
    { date: '2027-11-26', type: 'adult', title: 'Black Friday', desc: 'Major post-Thanksgiving retail sales event.' },

    // December 2027
    { date: '2027-12-01', type: 'global', title: 'World AIDS Day', desc: 'Global health awareness and remembrance observance.' },
    { date: '2027-12-10', type: 'global', title: 'Human Rights Day', desc: 'UN observance marking the Universal Declaration of Human Rights.' },
    { date: '2027-12-21', type: 'global', title: 'Winter Solstice (2027)', desc: 'Shortest day of the year in the Northern Hemisphere.' },
    { date: '2027-12-24', type: 'adult', title: 'Christmas Eve', desc: 'Holiday gatherings and festive preparations.' },
    { date: '2027-12-25', type: 'stat', title: 'Christmas Day (2027)', desc: 'National statutory holiday (observed Mon Dec 27 in many workplaces).' },
    { date: '2027-12-26', type: 'stat', title: 'Boxing Day (2027)', desc: 'Post-Christmas holiday (observed Tue Dec 28 where applicable).' },
    { date: '2027-12-31', type: 'adult', title: 'New Year\'s Eve (2027)', desc: 'Welcoming 2028.' },

    // --- KEY 2028 HOLIDAYS (LOOKING A YEAR AHEAD) ---
    { date: '2028-01-01', type: 'stat', title: 'New Year\'s Day (2028)', desc: 'Nationwide statutory holiday (observed Mon Jan 3 in many workplaces).' },
    { date: '2028-02-21', type: 'stat', title: 'Family Day / Louis Riel Day / Heritage Day (2028)', desc: 'Third Monday in February statutory holiday across ON, AB, BC, SK, NB, MB, PE, and NS.' },
    { date: '2028-03-12', type: 'adult', title: 'Daylight Saving Time Starts (2028)', desc: 'Clocks spring forward one hour.' },
    { date: '2028-04-14', type: 'stat', title: 'Good Friday (2028)', desc: 'National statutory holiday across Canada.' },
    { date: '2028-04-17', type: 'global', title: 'Easter Monday (2028)', desc: 'Federal holiday and observed in several provinces.' },
    { date: '2028-05-22', type: 'stat', title: 'Victoria Day / National Patriots\' Day (2028)', desc: 'Monday preceding May 25 federal statutory holiday.' },
    { date: '2028-06-21', type: 'stat', title: 'National Indigenous Peoples Day (2028)', desc: 'Annual observance honoring Indigenous heritage across Canada.' },
    { date: '2028-07-01', type: 'stat', title: 'Canada Day (2028)', desc: 'National Confederation Day (observed Mon Jul 3 in many workplaces).' },
    { date: '2028-08-07', type: 'stat', title: 'Civic Holiday / BC Day / Heritage Day (2028)', desc: 'First Monday in August summer holiday.' },
    { date: '2028-09-04', type: 'stat', title: 'Labour Day (2028)', desc: 'First Monday in September national statutory holiday.' },
    { date: '2028-09-30', type: 'stat', title: 'National Day for Truth and Reconciliation (2028)', desc: 'Annual national observance and federal statutory holiday.' },
    { date: '2028-10-09', type: 'stat', title: 'Thanksgiving Day (Canada - 2028)', desc: 'Second Monday in October Canadian Thanksgiving holiday.' },
    { date: '2028-11-05', type: 'adult', title: 'Daylight Saving Time Ends (2028)', desc: 'Clocks fall back one hour to standard time.' },
    { date: '2028-11-11', type: 'stat', title: 'Remembrance Day (2028)', desc: 'Federal statutory holiday honoring armed forces members.' },
    { date: '2028-12-25', type: 'stat', title: 'Christmas Day (2028)', desc: 'National statutory holiday.' },
    { date: '2028-12-26', type: 'stat', title: 'Boxing Day (2028)', desc: 'Statutory holiday observed in Ontario and select jurisdictions.' }
];

// Enforce trimming of all 2026 events up to December 1, 2026 inclusive
const TRIM_CUTOFF_2026 = '2026-12-01';
const eventData = rawEventData.filter(ev => {
    if (!ev.date) return false;
    if (ev.date.startsWith('2026-') && ev.date <= TRIM_CUTOFF_2026) {
        return false;
    }
    return true;
});

function getCustomLogs() {
    try {
        return JSON.parse(localStorage.getItem('two_fur_logs') || '[]');
    } catch (e) {
        return [];
    }
}

function getMoonPhase(year, month, day) {
    let c = 0, e = 0, jd = 0, b = 0;
    if (month < 3) { year--; month += 12; }
    ++month;
    c = 365.25 * year;
    e = 30.6 * month;
    jd = c + e + day - 694039.09;
    jd /= 29.5305882;
    b = parseInt(jd, 10);
    jd -= b;
    b = Math.round(jd * 8);
    if (b >= 8) b = 0;

    switch (b) {
        case 0: return { name: 'New Moon', icon: '🌑' };
        case 2: return { name: 'First Quarter', icon: '🌓' };
        case 4: return { name: 'Full Moon', icon: '🌕' };
        case 6: return { name: 'Last Quarter', icon: '🌗' };
        default: return null;
    }
}

function isDateInRange(targetDate, startStr, endStr) {
    const start = new Date(`${startStr}T00:00:00`);
    const end = new Date(`${endStr}T23:59:59`);
    return targetDate >= start && targetDate <= end;
}

function getEventsForDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;

    let dailyEvents = [];

    eventData.forEach(event => {
        if (event.rangeEnd) {
            if (isDateInRange(date, event.date, event.rangeEnd)) {
                const titleSuffix = dateStr !== event.date ? ' (Cont.)' : '';
                dailyEvents.push({ ...event, title: event.title + titleSuffix });
            }
        } else if (event.date === dateStr) {
            dailyEvents.push(event);
        }
    });

    const customLogs = getCustomLogs();
    customLogs.forEach(log => {
        const isPinnedAlways = (log.reminder === true || log.reminder === 'true');
        if (log.date === dateStr || isPinnedAlways) {
            dailyEvents.push({
                type: log.category || 'custom',
                title: log.title,
                desc: log.caption || 'No additional details provided.',
                time: log.time,
                location: log.location,
                priority: log.priority || 'normal',
                reminder: log.reminder,
                isCustom: true,
                id: log.id,
                logDate: log.date
            });
        }
    });

    const phase = getMoonPhase(yyyy, date.getMonth() + 1, date.getDate());
    if (phase) {
        dailyEvents.push({
            type: 'moon',
            title: phase.name,
            desc: 'Lunar cycle phase.',
            icon: phase.icon
        });
    }

    return dailyEvents;
}

function handleSearch(query) {
    const dropdown = document.getElementById('search-dropdown');
    const q = query.trim().toLowerCase();

    if (!q) {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        return;
    }

    const customLogs = getCustomLogs();
    const allItems = [...eventData, ...customLogs];

    const matches = allItems.filter(item =>
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.caption && item.caption.toLowerCase().includes(q)) ||
        (item.date && item.date.includes(q))
    );

    if (matches.length === 0) {
        dropdown.innerHTML = `<div class="p-3 text-xs text-sky-200/60 italic">No matching holidays or events found.</div>`;
        dropdown.classList.remove('hidden');
        return;
    }

    dropdown.innerHTML = matches.slice(0, 10).map(m => {
        return `
            <div onclick="jumpToDate('${m.date}')" class="p-2.5 hover:bg-sky-500/15 active:bg-sky-500/25 cursor-pointer border-b border-sky-400/10 text-xs flex justify-between items-center transition">
                <div>
                    <span class="font-bold text-white block text-xs sm:text-sm">${m.title}</span>
                    <span class="text-[10px] text-sky-300/70">${m.date}</span>
                </div>
                <span class="text-[9px] sm:text-[10px] uppercase px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 font-bold">${m.type || 'event'}</span>
            </div>
        `;
    }).join('');
    dropdown.classList.remove('hidden');
}

function jumpToDate(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        const d = parseInt(parts[2], 10);
        currentDate = new Date(y, m, 1);
        selectDate(new Date(y, m, d));
        document.getElementById('event-search').value = '';
        document.getElementById('search-dropdown').classList.add('hidden');
    }
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    document.getElementById('current-month-display').innerText = `${monthNames[month]} ${year}`;

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'bg-brand-midnight/35 rounded-xl sm:rounded-2xl border border-sky-400/5';
        grid.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const iterDate = new Date(year, month, day);
        const isSelected = selectedDate.getTime() === iterDate.getTime();

        const today = new Date();
        const isToday = iterDate.getDate() === today.getDate() &&
                        iterDate.getMonth() === today.getMonth() &&
                        iterDate.getFullYear() === today.getFullYear();

        const events = getEventsForDate(iterDate);

        const cell = document.createElement('div');
        cell.className = `calendar-cell relative glass-panel rounded-xl sm:rounded-2xl p-1.5 sm:p-2.5 cursor-pointer flex flex-col justify-between ${isSelected ? 'active' : ''} ${isToday ? 'ring-2 ring-sky-300 shadow-[0_0_15px_rgba(186,230,253,0.4)]' : ''}`;
        cell.onclick = () => selectDate(new Date(year, month, day));

        const dayNum = document.createElement('span');
        dayNum.className = `text-xs sm:text-sm font-bold ${isToday ? 'text-sky-300' : 'text-slate-50'} leading-none`;
        dayNum.innerText = day;
        cell.appendChild(dayNum);

        const indContainer = document.createElement('div');
        indContainer.className = 'flex flex-wrap gap-0.5 sm:gap-1 mt-auto pt-1';

        const moonEvent = events.find(e => e.type === 'moon');
        if (moonEvent) {
            const moonIcon = document.createElement('span');
            moonIcon.className = 'absolute top-1 right-1 text-[9px] sm:text-xs opacity-80';
            moonIcon.innerText = moonEvent.icon;
            cell.appendChild(moonIcon);
        }

        const dateKey = `${iterDate.getFullYear()}-${String(iterDate.getMonth() + 1).padStart(2, '0')}-${String(iterDate.getDate()).padStart(2, '0')}`;
        events.forEach(e => {
            if (e.type !== 'moon' && (!e.isCustom || e.logDate === dateKey)) {
                const dot = document.createElement('div');
                dot.className = `w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full indicator-${e.type}`;
                dot.title = e.title;
                indContainer.appendChild(dot);
            }
        });

        cell.appendChild(indContainer);
        grid.appendChild(cell);
    }
}

function selectDate(date) {
    selectedDate = date;
    renderCalendar();
    updateSidebar();

    if (window.innerWidth < 1024) {
        toggleSheet(false);
    }
}

function changeMonth(delta) {
    currentDate.setMonth(currentDate.getMonth() + delta);
    renderCalendar();
}

function goToToday() {
    const today = getToday();
    currentDate = new Date(today.getFullYear(), today.getMonth(), 1);
    selectDate(today);
}

function updateSidebar() {
    const sidebarDate = document.getElementById('selected-date-display');
    const sidebarSub = document.getElementById('selected-date-sub');
    const eventList = document.getElementById('event-list');

    sidebarDate.innerText = selectedDate.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
    sidebarSub.innerText = selectedDate.toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric' });

    const events = getEventsForDate(selectedDate);
    eventList.innerHTML = '';

    if (events.length === 0) {
        eventList.innerHTML = `
            <div class="flex flex-col items-center justify-center h-28 sm:h-48 text-sky-200/50">
                <svg class="w-8 h-8 sm:w-12 sm:h-12 mb-2 stroke-sky-300/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <p class="italic text-xs sm:text-sm">No holidays or events scheduled for this date.</p>
            </div>`;
        return;
    }

    events.forEach(e => {
        const card = document.createElement('div');
        card.className = 'glass-panel rounded-2xl p-3 sm:p-4 border border-sky-400/20 shadow-lg relative overflow-hidden group transition-all hover:border-sky-300/50';

        const colorMap = {
            'stat': 'bg-sky-400',
            'school': 'bg-orange-400',
            'adult': 'bg-yellow-200',
            'global': 'bg-teal-400',
            'election': 'bg-violet-400',
            'custom': 'bg-pink-400',
            'moon': 'bg-slate-50'
        };
        const colorClass = colorMap[e.type] || 'bg-slate-500';

        const typeLabel = {
            'stat': 'Statutory Holiday',
            'school': 'Education / Break',
            'adult': 'Social / Seasonal',
            'global': 'Global Observance / Festival',
            'election': 'Civic / Election Event',
            'custom': 'Custom Tok Log',
            'moon': 'Lunar Phase'
        }[e.type];

        const priorityBadge = e.priority && e.priority !== 'normal' ?
            `<span class="text-[9px] sm:text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-md font-bold uppercase border border-red-500/30">${e.priority}</span>` : '';

        const isPinned = (e.reminder === true || e.reminder === 'true');
        const reminderBadge = isPinned ?
            `<span class="text-[9px] sm:text-[10px] bg-sky-400/25 text-sky-200 px-2 py-0.5 rounded-md font-bold border border-sky-300/40 shadow-sm flex items-center gap-1">📌 Pinned</span>` : '';

        const yyyy = selectedDate.getFullYear();
        const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const dd = String(selectedDate.getDate()).padStart(2, '0');
        const currentDateStr = `${yyyy}-${mm}-${dd}`;
        const dateIndicator = (e.isCustom && e.logDate && e.logDate !== currentDateStr) ?
            `<div class="text-[10px] text-sky-300 font-semibold mb-1">📅 Scheduled for: ${e.logDate}</div>` : '';

        card.innerHTML = `
            <div class="absolute left-0 top-0 bottom-0 w-1.5 ${colorClass} shadow-[0_0_10px_currentColor]"></div>
            <div class="ml-2 sm:ml-2.5">
                <div class="flex items-center justify-between mb-1 sm:mb-1.5">
                    <span class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-sky-300/85">${typeLabel}</span>
                    <div class="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-end">
                        ${priorityBadge}
                        ${reminderBadge}
                        ${e.icon ? `<span class="text-base sm:text-xl">${e.icon}</span>` : ''}
                    </div>
                </div>
                <h4 class="text-sm sm:text-base font-bold text-white mb-1 sm:mb-1.5 group-hover:text-sky-200 transition-colors leading-snug">${e.title}</h4>
                ${dateIndicator}
                ${e.time ? `<div class="text-xs text-sky-300 font-medium mb-1 flex items-center gap-1">🕒 ${e.time}</div>` : ''}
                ${e.location ? `<div class="text-xs text-sky-200/85 mb-1 flex items-center gap-1">📍 ${e.location}</div>` : ''}
                <p class="text-xs text-slate-50/80 leading-relaxed">${e.desc || e.caption || ''}</p>
                ${e.isCustom ? `<button onclick="deleteLog('${e.id}')" class="mt-2.5 sm:mt-3 text-[10px] sm:text-[11px] text-red-400 hover:text-red-300 font-semibold underline transition">Delete Tok Log</button>` : ''}
            </div>
        `;
        eventList.appendChild(card);
    });
}

function toggleSheet(forceExpand) {
    const sidebar = document.getElementById('details-sidebar');
    const backdrop = document.getElementById('sheet-backdrop');
    const iconUp = document.getElementById('toggle-icon-up');
    const iconDown = document.getElementById('toggle-icon-down');
    const hint = document.getElementById('drag-hint');

    if (forceExpand !== undefined) {
        isSheetExpanded = forceExpand;
    } else {
        isSheetExpanded = !isSheetExpanded;
    }

    sidebar.style.transform = '';

    if (isSheetExpanded) {
        sidebar.classList.add('sheet-expanded');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        iconUp.classList.add('hidden');
        iconDown.classList.remove('hidden');
        if (hint) hint.innerText = "Swipe down to collapse";
    } else {
        sidebar.classList.remove('sheet-expanded');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        iconUp.classList.remove('hidden');
        iconDown.classList.add('hidden');
        if (hint) hint.innerText = "Swipe up for event details or down to peek";
    }
}

function initMobileDragSheet() {
    const sidebar = document.getElementById('details-sidebar');
    const dragHandle = document.getElementById('drag-handle');
    const sidebarHeader = document.getElementById('sidebar-header');

    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    let initialTransformY = 0;

    function getPeekOffset() {
        const fullHeight = sidebar.getBoundingClientRect().height;
        return fullHeight - 72;
    }

    function onTouchStart(e) {
        if (window.innerWidth >= 1024) return;
        const touch = e.touches[0];
        startY = touch.clientY;
        currentY = startY;
        isDragging = true;
        sidebar.classList.add('dragging');
        initialTransformY = isSheetExpanded ? 0 : getPeekOffset();
    }

    function onTouchMove(e) {
        if (!isDragging || window.innerWidth >= 1024) return;
        const touch = e.touches[0];
        currentY = touch.clientY;
        const deltaY = currentY - startY;
        let newY = initialTransformY + deltaY;

        const maxPeek = getPeekOffset();
        if (newY < 0) newY = newY * 0.2;
        if (newY > maxPeek) newY = maxPeek + (newY - maxPeek) * 0.2;

        sidebar.style.transform = `translateY(${newY}px)`;

        if (e.cancelable) {
            e.preventDefault();
        }
    }

    function onTouchEnd(e) {
        if (!isDragging || window.innerWidth >= 1024) return;
        isDragging = false;
        sidebar.classList.remove('dragging');

        const touch = e.changedTouches[0];
        const deltaY = touch.clientY - startY;

        if (deltaY > 50) {
            toggleSheet(false);
        } else if (deltaY < -50) {
            toggleSheet(true);
        } else {
            toggleSheet(isSheetExpanded);
        }
    }

    if (dragHandle) {
        dragHandle.addEventListener('touchstart', onTouchStart, { passive: false });
        dragHandle.addEventListener('touchmove', onTouchMove, { passive: false });
        dragHandle.addEventListener('touchend', onTouchEnd);
    }
    if (sidebarHeader) {
        sidebarHeader.addEventListener('touchstart', onTouchStart, { passive: true });
        sidebarHeader.addEventListener('touchmove', onTouchMove, { passive: false });
        sidebarHeader.addEventListener('touchend', onTouchEnd);
        sidebarHeader.addEventListener('click', () => {
            if (window.innerWidth < 1024 && Math.abs(currentY - startY) < 5) {
                toggleSheet();
            }
        });
    }
}

function openModal() {
    const modal = document.getElementById('log-modal');
    const dateInput = document.getElementById('log-date');

    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selectedDate.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;

    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('log-modal').classList.add('hidden');
    document.getElementById('log-form').reset();
}

function saveCustomLog(e) {
    e.preventDefault();
    const title = document.getElementById('log-title').value.trim();
    const date = document.getElementById('log-date').value;
    const category = document.getElementById('log-category').value;
    const time = document.getElementById('log-time').value.trim();
    const priority = document.getElementById('log-priority').value;
    const location = document.getElementById('log-location').value.trim();
    const caption = document.getElementById('log-caption').value.trim();
    const reminder = document.getElementById('log-reminder').checked;

    if (!title || !date) return;

    const newLog = {
        id: 'log_' + Date.now(),
        title,
        date,
        category,
        time,
        priority,
        location,
        caption,
        reminder
    };

    const logs = getCustomLogs();
    logs.push(newLog);
    localStorage.setItem('two_fur_logs', JSON.stringify(logs));

    closeModal();
    jumpToDate(date);
}

function deleteLog(id) {
    let logs = getCustomLogs();
    logs = logs.filter(l => l.id !== id);
    localStorage.setItem('two_fur_logs', JSON.stringify(logs));
    updateSidebar();
    renderCalendar();
}

window.onload = () => {
    renderCalendar();
    updateSidebar();
    initMobileDragSheet();
};
