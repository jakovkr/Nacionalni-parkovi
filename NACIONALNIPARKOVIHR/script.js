// Tamna tema
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
});

// ========== SUSTAV ZA KUPOVINU KARATA ==========

// Cijena karata po parku
const parkPrices = {
    'Plitvička jezera': 30,
    'Krka': 25,
    'Kornati': 40,
    'Mljet': 35,
    'Paklenica': 20,
    'Sjeverni Velebit': 18,
    'Risnjak': 22,
    'Brijuni': 38
};

// Otvaranje modalnog prozora za kupovinu karata
function openTicketModal(parkName, price) {
    const modal = document.getElementById('ticket-modal');
    const parkNameSpan = document.getElementById('park-name');
    const unitPrice = document.getElementById('unit-price');
    const totalPrice = document.getElementById('total-price');
    const ticketQuantity = document.getElementById('ticket-quantity');
    const studentDiscount = document.getElementById('student-discount');
    const form = document.getElementById('ticket-form');
    
    // Postavi naziv parka i cijenu
    parkNameSpan.textContent = parkName;
    unitPrice.textContent = price + '€';
    totalPrice.textContent = price + '€';
    
    // Resetiraj formu
    form.reset();
    ticketQuantity.value = 1;
    
    // Prikaži modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Zabrani scrollanje
    
    // Spremi trenutnu cijenu u data atribut
    form.setAttribute('data-park-price', price);
    
    // Eventovi za dinamički izračun cijene
    ticketQuantity.addEventListener('input', updateTotalPrice);
    studentDiscount.addEventListener('change', updateTotalPrice);
}

// Zatvori modal
function closeTicketModal() {
    const modal = document.getElementById('ticket-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Ažuriraj ukupnu cijenu
function updateTotalPrice() {
    const unitPrice = parseFloat(document.getElementById('unit-price').textContent);
    const quantity = parseInt(document.getElementById('ticket-quantity').value);
    const studentDiscount = document.getElementById('student-discount').checked;
    
    let total = unitPrice * quantity;
    
    // Primijeni 50% studentsku popust
    if (studentDiscount) {
        total = total * 0.5;
    }
    
    document.getElementById('total-price').textContent = total.toFixed(2) + '€';
}

// Rukovanje slanjem forme
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('ticket-form');
    const modalClose = document.querySelector('.modal-close');
    const modal = document.getElementById('ticket-modal');
    
    // Zatvori modal na × klik
    if (modalClose) {
        modalClose.addEventListener('click', closeTicketModal);
    }
    
    // Zatvori modal ako klikneš na pozadinu
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeTicketModal();
            }
        });
    }
    
    // Slanje forme - kupnja karata
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Prikupi podatke
            const parkName = document.getElementById('park-name').textContent;
            const visitorName = document.getElementById('visitor-name').value;
            const visitorEmail = document.getElementById('visitor-email').value;
            const visitorPhone = document.getElementById('visitor-phone').value;
            const visitDate = document.getElementById('visit-date').value;
            const ticketQuantity = parseInt(document.getElementById('ticket-quantity').value);
            const studentDiscount = document.getElementById('student-discount').checked;
            const totalPrice = document.getElementById('total-price').textContent;
            
            // Validiraj e-mail
            if (!visitorEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                alert('Molim unesi validan email!');
                return;
            }
            
            // Validiraj telefon
            if (!visitorPhone.match(/[0-9+\s\-()]/)) {
                alert('Molim unesi validan telefon!');
                return;
            }
            
            // Kreiraj potvrdu
            const confirmation = `
═══════════════════════════════════════
✅ SIMULACIJA KUPNJE KARATA
(Ovo je samo primjer za studentski seminar)
═══════════════════════════════════════
Park: ${parkName}
Posjetitelj: ${visitorName}
Email: ${visitorEmail}
Telefon: ${visitorPhone}
Datum posjetite: ${visitDate}
Broj karata: ${ticketQuantity}
Popust: ${studentDiscount ? 'DA (50%)' : 'NE'}
UKUPNO: ${totalPrice}
═══════════════════════════════════════

⚠️ OVO JE SAMO PRIMJER!
Ova kupnja nije pravna i nije naplaćena.
Podatke je sprema samo u preglednik (localStorage).

Hvala što istraživaš naše nacionalne parkove! 🌲
            `;
            
            // Prikaži potvrdu
            alert(confirmation);
            
            // Spremi u localStorage (simulacija baze podataka)
            const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
            tickets.push({
                parkName,
                visitorName,
                visitorEmail,
                visitorPhone,
                visitDate,
                ticketQuantity,
                studentDiscount,
                totalPrice,
                purchaseDate: new Date().toLocaleString('hr-HR')
            });
            localStorage.setItem('tickets', JSON.stringify(tickets));
            
            console.log('✅ Kupnja uspješna! Spremi u bazu.');
            console.log(tickets);
            
            // Resetiraj formu i zatvori modal
            form.reset();
            closeTicketModal();
            
            // Prikaži poruku o uspjehu
            showSuccessMessage(visitorEmail, parkName, totalPrice);
        });
    }
});

// Prikaži poruku o uspjehu
function showSuccessMessage(email, parkName, totalPrice) {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.textContent = `✅ Hvala! Potvrda je poslana na ${email}`;
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => message.remove(), 300);
    }, 4000);
}

// Funkcija za detalje o parku
function info(park) {
    // Simulacija dohvaćanja podataka - student style
    const poruke = {
        'Plitvice': 'Cijena ulaznice: 30€ (Sezona). Obavezna rezervacija!',
        'Krka': 'Dozvoljeno kupanje na označenim mjestima.',
        'Kornati': 'Najbolje posjetiti brodom iz Murtera.',
        'Mljet': 'Moguć najam bicikala za vožnju oko jezera.',
        'Paklenica': 'Raj za penjače! Ponesite opremu.',
        'Brijuni': 'Vlak vozi kroz safari park.',
        'Risnjak': 'Pazite na medvjede! Šalim se, ali budite oprezni.',
        'Sjeverni Velebit': 'Posjetite Zavižan, najvišu meteo postaju.'
    };

    alert(poruke[park] || "Više informacija uskoro na webu!");
}

console.log("Web učitan. Spreman za ocjenjivanje!");

// ========== DEBUG CONSOLE ==========
// Prikaži sve "kupljene" karte iz localStorage
function showAllTickets() {
    const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
    console.log('📋 Sve kupljene karte (simulacija):', tickets);
    if (tickets.length === 0) {
        console.log('   Nema kupljenih karata.');
    }
    return tickets;
}

// Očisti sve karte
function clearAllTickets() {
    localStorage.removeItem('tickets');
    console.log('🗑️  Sve karte obrisane iz localStorage.');
}

console.log('💡 Tip: Koristi showAllTickets() ili clearAllTickets() u konzoli.');