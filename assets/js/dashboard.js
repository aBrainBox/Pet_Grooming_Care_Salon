/**
 * PAW & CARE — Customer Dashboard JavaScript Engine
 * Manages appointment states, pet manager, invoice modal, grooming history, and settings.
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('customerDashboard')) return;

  initSeedData();
  renderDashboardOverview();
  renderPets();
  renderAppointments('all');
  renderGroomingHistory();
  renderInvoices();
  initDashboardTabSwitching();
  initAddPetModal();
  initInvoiceModal();
});

/* Initialize Realistic Seed Data in LocalStorage if Empty */
function initSeedData() {
  if (!localStorage.getItem('paw_appointments')) {
    const defaultAppointments = [
      {
        id: 'BK-849201',
        petName: 'Luna',
        petType: 'Dog',
        breed: 'Golden Retriever',
        service: 'Full Boutique Groom',
        groomer: 'Elena Rostova',
        date: '2026-08-15',
        time: '10:00 AM',
        amount: 95,
        status: 'Confirmed',
        notes: 'Gentle drying, sensitive coat shampoo'
      },
      {
        id: 'BK-739102',
        petName: 'Oliver',
        petType: 'Cat',
        breed: 'Persian',
        service: 'Royal Cat Spa & De-shed',
        groomer: 'Marcus Vance',
        date: '2026-08-22',
        time: '02:30 PM',
        amount: 80,
        status: 'Pending',
        notes: 'Prefers quiet environment'
      },
      {
        id: 'BK-529183',
        petName: 'Milo',
        petType: 'Dog',
        breed: 'Toy Poodle',
        service: 'Teddy Bear Trim & Bath',
        groomer: 'Chloe Bennett',
        date: '2026-07-28',
        time: '11:00 AM',
        amount: 75,
        status: 'Completed',
        notes: 'High energy, loves blueberry facial treatment'
      }
    ];
    localStorage.setItem('paw_appointments', JSON.stringify(defaultAppointments));
  }

  if (!localStorage.getItem('paw_pets')) {
    const defaultPets = [
      {
        id: 'pet-1',
        name: 'Luna',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: '3 yrs',
        weight: '62 lbs',
        coat: 'Double Coat',
        notes: 'Allergic to synthetic fragrances. Loves belly rubs.'
      },
      {
        id: 'pet-2',
        name: 'Oliver',
        species: 'Cat',
        breed: 'Persian',
        age: '2 yrs',
        weight: '9 lbs',
        coat: 'Longhair',
        notes: 'Needs calm handling and warm air dryer on low speed.'
      }
    ];
    localStorage.setItem('paw_pets', JSON.stringify(defaultPets));
  }
}

/* Dashboard Tab Navigation */
function initDashboardTabSwitching() {
  const dashLinks = document.querySelectorAll('.dash-link');
  const sections = document.querySelectorAll('.dashboard-tab-content');

  dashLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-tab');
      if (!targetId) return; // Allow normal navigation for non-tab links (like Logout)

      e.preventDefault();
      dashLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      sections.forEach(s => {
        if (s.id === targetId) {
          s.style.display = 'block';
        } else {
          s.style.display = 'none';
        }
      });
    });
  });
}

/* Render Dashboard Overview Metrics */
function renderDashboardOverview() {
  const appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
  const pets = JSON.parse(localStorage.getItem('paw_pets') || '[]');

  const upcomingCount = appointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending').length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;
  const totalSpent = appointments.reduce((sum, a) => sum + (a.amount || 0), 0);

  const elUpcoming = document.getElementById('statUpcoming');
  const elPets = document.getElementById('statPets');
  const elVisits = document.getElementById('statVisits');
  const elSpent = document.getElementById('statSpent');

  if (elUpcoming) elUpcoming.textContent = upcomingCount;
  if (elPets) elPets.textContent = pets.length;
  if (elVisits) elVisits.textContent = completedCount;
  if (elSpent) elSpent.textContent = `$${totalSpent}`;
}

/* Render Pet Cards */
function renderPets() {
  const petContainer = document.getElementById('petsCardGrid');
  if (!petContainer) return;

  const pets = JSON.parse(localStorage.getItem('paw_pets') || '[]');

  if (pets.length === 0) {
    petContainer.innerHTML = '<p class="text-muted">No pets registered yet. Click "Add New Pet" to get started!</p>';
    return;
  }

  petContainer.innerHTML = pets.map(pet => `
    <div class="card" style="position: relative;">
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
        <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--color-primary-light); color: var(--color-primary); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="fas ${pet.species === 'Cat' ? 'fa-cat' : 'fa-dog'}"></i>
        </div>
        <div>
          <h4 style="margin: 0;">${pet.name}</h4>
          <span style="font-size: 0.85rem; color: var(--text-muted);">${pet.breed} • ${pet.age}</span>
        </div>
      </div>
      <div style="font-size: 0.9rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 6px;">
        <div><strong>Weight:</strong> ${pet.weight}</div>
        <div><strong>Coat Type:</strong> ${pet.coat}</div>
        <div><strong>Care Notes:</strong> ${pet.notes}</div>
      </div>
      <div style="margin-top: 20px; display: flex; gap: 8px;">
        <a href="booking.html" class="btn btn-primary btn-sm" style="flex: 1;">Book Grooming</a>
      </div>
    </div>
  `).join('');
}

/* Render Appointments Table with Filters */
function renderAppointments(filterStatus = 'all') {
  const tableBody = document.getElementById('appointmentsTableBody');
  if (!tableBody) return;

  const appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
  
  const filtered = appointments.filter(a => {
    if (filterStatus === 'all') return true;
    return a.status.toLowerCase() === filterStatus.toLowerCase();
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 32px;">No ${filterStatus !== 'all' ? filterStatus : ''} appointments found.</td></tr>`;
    return;
  }

  tableBody.innerHTML = filtered.map(app => `
    <tr>
      <td><strong>${app.id}</strong></td>
      <td>
        <div style="font-weight: 600;">${app.petName}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">${app.breed}</div>
      </td>
      <td>${app.service}</td>
      <td>${app.groomer}</td>
      <td>${app.date}<br><span style="font-size: 0.8rem; color: var(--text-muted);">${app.time}</span></td>
      <td><span class="status-pill ${app.status.toLowerCase()}">${app.status}</span></td>
      <td>
        ${app.status === 'Confirmed' || app.status === 'Pending' ? `
          <button class="btn btn-outline btn-sm" onclick="cancelAppointment('${app.id}')">Cancel</button>
        ` : `<span style="font-size: 0.85rem; color: var(--text-muted);">Completed</span>`}
      </td>
    </tr>
  `).join('');
}

/* Cancel Appointment */
window.cancelAppointment = function(id) {
  if (confirm(`Are you sure you want to cancel appointment ${id}?`)) {
    let appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
    appointments = appointments.map(a => {
      if (a.id === id) a.status = 'Cancelled';
      return a;
    });
    localStorage.setItem('paw_appointments', JSON.stringify(appointments));
    renderAppointments('all');
    renderDashboardOverview();
    showToast(`Appointment ${id} has been cancelled`, 'info');
  }
};

/* Add Pet Modal Handler */
function initAddPetModal() {
  const addPetForm = document.getElementById('addPetForm');
  if (addPetForm) {
    addPetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('petNameInput').value;
      const species = document.getElementById('petSpeciesInput').value;
      const breed = document.getElementById('petBreedInput').value;
      const age = document.getElementById('petAgeInput').value;
      const weight = document.getElementById('petWeightInput').value;
      const coat = document.getElementById('petCoatInput').value;
      const notes = document.getElementById('petNotesInput').value;

      const newPet = { id: 'pet-' + Date.now(), name, species, breed, age, weight, coat, notes };
      const pets = JSON.parse(localStorage.getItem('paw_pets') || '[]');
      pets.push(newPet);
      localStorage.setItem('paw_pets', JSON.stringify(pets));

      renderPets();
      renderDashboardOverview();
      document.getElementById('addPetModal').classList.remove('active');
      document.body.style.overflow = '';
      addPetForm.reset();
      showToast(`🎉 ${name} registered successfully!`, 'success');
    });
  }
}

/* Grooming History Render */
function renderGroomingHistory() {
  const historyContainer = document.getElementById('historyTimeline');
  if (!historyContainer) return;

  const appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
  const historyItems = appointments.filter(a => a.status === 'Completed' || a.status === 'Confirmed');

  historyContainer.innerHTML = historyItems.map(item => `
    <div style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-md); border: 1px solid var(--border-light); margin-bottom: 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h4 style="margin: 0; color: var(--color-primary);">${item.service} — ${item.petName}</h4>
        <span style="font-size: 0.85rem; color: var(--text-muted);">${item.date}</span>
      </div>
      <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px;">
        <strong>Groomer:</strong> ${item.groomer} | <strong>Price:</strong> $${item.amount}
      </p>
      <div style="background: var(--bg-subtle); padding: 12px 16px; border-radius: var(--radius-sm); font-size: 0.875rem;">
        <i class="fas fa-clipboard-check" style="color: var(--color-primary); margin-right: 8px;"></i>
        <strong>Groomer Notes:</strong> ${item.notes || 'Full coat wash, gentle nail trim, blueberry facial spa treatment.'}
      </div>
    </div>
  `).join('');
}

/* Invoices Render & Modal */
function renderInvoices() {
  const invoiceTable = document.getElementById('invoiceTableBody');
  if (!invoiceTable) return;

  const appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');

  invoiceTable.innerHTML = appointments.map(app => `
    <tr>
      <td><strong>INV-${app.id.replace('BK-', '')}</strong></td>
      <td>${app.date}</td>
      <td>${app.petName} (${app.breed})</td>
      <td>${app.service}</td>
      <td><strong>$${app.amount}</strong></td>
      <td><span class="status-pill confirmed">PAID</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openInvoiceModal('${app.id}')">
          <i class="fas fa-file-invoice"></i> View Invoice
        </button>
      </td>
    </tr>
  `).join('');
}

/* Invoice Modal Viewer */
function initInvoiceModal() {
  window.openInvoiceModal = function(bookingId) {
    const appointments = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
    const item = appointments.find(a => a.id === bookingId);
    if (!item) return;

    const modal = document.getElementById('invoiceModal');
    const content = document.getElementById('invoiceModalContent');

    if (modal && content) {
      content.innerHTML = `
        <div style="padding: 24px; font-family: var(--font-body);">
          <div style="display: flex; justify-content: space-between; border-bottom: 2px solid var(--color-primary); padding-bottom: 16px; margin-bottom: 24px;">
            <div>
              <h2 style="color: var(--color-secondary); font-family: var(--font-heading); margin: 0;">Paw & Care Salon</h2>
              <p style="font-size: 0.85rem; color: var(--text-muted);">142 Luxury Pet Boulevard, Suite 100<br>Beverly Hills, CA 90210</p>
            </div>
            <div style="text-align: right;">
              <h3 style="margin: 0; color: var(--color-primary);">INVOICE</h3>
              <p style="font-size: 0.85rem; color: var(--text-muted);">#INV-${item.id.replace('BK-', '')}<br>Date: ${item.date}</p>
            </div>
          </div>
          
          <div style="margin-bottom: 24px; font-size: 0.9rem;">
            <strong>Billed To:</strong> ${item.ownerName || 'Valued Customer'}<br>
            <strong>Pet Name:</strong> ${item.petName} (${item.breed})<br>
            <strong>Assigned Groomer:</strong> ${item.groomer}
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <thead>
              <tr style="background: var(--bg-subtle);">
                <th style="padding: 10px; text-align: left;">Service Description</th>
                <th style="padding: 10px; text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 12px 10px; border-bottom: 1px solid var(--border-light);">${item.service}</td>
                <td style="padding: 12px 10px; border-bottom: 1px solid var(--border-light); text-align: right;">$${item.amount}</td>
              </tr>
            </tbody>
          </table>

          <div style="text-align: right; margin-bottom: 24px;">
            <p style="margin: 4px 0; font-size: 0.9rem;">Subtotal: $${item.amount}</p>
            <p style="margin: 4px 0; font-size: 0.9rem;">Tax (0%): $0.00</p>
            <h3 style="color: var(--color-primary); margin-top: 8px;">Total Paid: $${item.amount}</h3>
          </div>

          <div style="display: flex; gap: 12px; justify-content: flex-end;">
            <button class="btn btn-outline" onclick="window.print()"><i class="fas fa-print"></i> Print Invoice</button>
            <button class="btn btn-primary modal-close">Close</button>
          </div>
        </div>
      `;
      modal.classList.add('active');
    }
  };
}
