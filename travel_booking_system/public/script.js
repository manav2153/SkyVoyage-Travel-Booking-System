
async function loadData() {
    const res = await fetch('/api/data');
    const data = await res.json();

    const cards = document.getElementById('cards');

    data.destinations.forEach(d => {
        cards.innerHTML += `
        <div class="card">
            <h3>${d.city}</h3>
            <p>${d.country}</p>
            <strong>₹${d.price}</strong>
        </div>`;
    });

    loadBookings();
}

async function bookTrip() {
    const payload = {
        customer_name: document.getElementById('name').value,
        destination: document.getElementById('destination').value,
        hotel: document.getElementById('hotel').value,
        flight: document.getElementById('flight').value,
        total_amount: document.getElementById('amount').value
    };

    await fetch('/api/book', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body:JSON.stringify(payload)
    });

    alert('Booking Successful');
    loadBookings();
}

async function loadBookings() {
    const res = await fetch('/api/bookings');
    const bookings = await res.json();

    const list = document.getElementById('bookingList');
    list.innerHTML = '';

    bookings.forEach(b => {
        list.innerHTML += `
        <li>
            ${b.customer_name} booked ${b.destination} - ₹${b.total_amount}
        </li>`;
    });
}

loadData();
