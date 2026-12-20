const images = {
    Strength: 'images/site/program-strength.jpg',
    Cardio: 'images/site/program-cardio.jpg',
    Group: 'images/site/program-group.jpg',
    Personal: 'images/site/program-personal.jpg'
};

function text(value, max) {
    return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
}

function todayInAlmaty() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const get = type => parts.find(part => part.type === type).value;
    return `${get('year')}-${get('month')}-${get('day')}`;
}

function validDate(value, today = todayInAlmaty()) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00Z');
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && value >= today;
}

function validateProgram(body = {}) {
    if (!body || !text(body.name, 100)) return 'Name is required (up to 100 characters).';
    if (typeof body.category !== 'string' || !Object.hasOwn(images, body.category)) return 'Choose a valid category.';
    if (!text(body.description, 500)) return 'Description is required (up to 500 characters).';
    if (!text(body.details, 120)) return 'Details are required (up to 120 characters).';
    return null;
}

function validateRequest(body = {}, today = todayInAlmaty()) {
    if (!body || !text(body.name, 100)) return 'Name is required (up to 100 characters).';
    if (!text(body.email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) return 'Enter a valid email.';
    if (!validDate(body.preferred_date, today)) return 'Choose a valid training date from today onwards.';
    if (!text(body.message, 300)) return 'Message is required (up to 300 characters).';
    return null;
}

module.exports = { images, todayInAlmaty, validDate, validateProgram, validateRequest };
