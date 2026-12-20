const form = document.querySelector('#program-form');
const status = document.querySelector('#admin-status');
const programs = document.querySelector('#admin-programs');
const requests = document.querySelector('#admin-requests');
const programListStatus = document.querySelector('#program-list-status');
const requestListStatus = document.querySelector('#request-list-status');

async function api(url, options = {}) {
    const response = await fetch(url, { cache: 'no-store', ...options });
    if (response.status === 204) return null;
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Request failed.');
    return data;
}

function element(tag, value, classes) {
    const node = document.createElement(tag);
    node.textContent = value;
    node.className = classes;
    return node;
}

async function loadPrograms() {
    programListStatus.textContent = 'Loading...';
    programs.replaceChildren();
    try {
        const rows = await api('/api/programs');
        for (const program of rows) {
            const row = element('div', '', 'flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#111315] border border-[#34383A] p-3');
            const info = element('div', '', 'min-w-0 break-words');
            info.append(element('p', program.name, 'font-semibold'), element('p', program.category, 'text-sm text-[#A1A1AA]'));
            const button = element('button', 'Delete', 'border border-red-500 text-red-300 rounded-lg px-3 py-1.5 text-sm');
            button.type = 'button';
            button.addEventListener('click', async () => {
                if (!confirm('Delete this program?')) return;
                button.disabled = true;
                try {
                    await api('/api/programs/' + program.id, { method: 'DELETE' });
                    status.textContent = 'Program deleted.';
                    await loadPrograms();
                } catch (error) {
                    status.textContent = error.message;
                    button.disabled = false;
                }
            });
            row.append(info, button);
            programs.append(row);
        }
        programListStatus.textContent = rows.length ? rows.length + ' programs' : 'No programs yet.';
    } catch (error) { programListStatus.textContent = 'Unable to load programs: ' + error.message; }
}

async function loadRequests() {
    requestListStatus.textContent = 'Loading...';
    requests.replaceChildren();
    try {
        const rows = await api('/api/requests');
        for (const request of rows) {
            const card = element('article', '', 'min-w-0 rounded-lg bg-[#111315] border border-[#34383A] p-4');
            card.append(element('h3', request.name, 'font-bold text-lg'),
                element('p', request.email, 'text-sm text-[#A1A1AA]'),
                element('p', 'Preferred date: ' + request.preferred_date, 'text-sm text-[#D7FF45] mt-2'),
                element('p', request.message, 'text-sm mt-3 whitespace-pre-wrap'),
                element('p', 'Request #' + request.id, 'text-xs text-[#A1A1AA] mt-3'));
            requests.append(card);
        }
        requestListStatus.textContent = rows.length ? rows.length + ' requests' : 'No requests yet.';
    } catch (error) { requestListStatus.textContent = 'Unable to load requests: ' + error.message; }
}

form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Saving...';
    try {
        await api('/api/programs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
        form.reset();
        status.textContent = 'Program added. Reload the public page to see it.';
        await loadPrograms();
    } catch (error) { status.textContent = error.message; }
    finally { button.disabled = false; }
});
document.querySelector('#reload-programs').addEventListener('click', loadPrograms);
document.querySelector('#reload-requests').addEventListener('click', loadRequests);
loadPrograms();
loadRequests();
