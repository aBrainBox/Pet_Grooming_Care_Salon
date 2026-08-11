/**
 * PAW & CARE — 7-Step Interactive Booking Engine
 * Manages appointment flow, dynamic price calculation, step validation, and LocalStorage state.
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('bookingWizard')) return;

  const bookingState = {
    step: 1,
    petType: 'Dog',
    petName: '',
    petBreed: '',
    petSize: 'Medium (20-50 lbs)',
    petAge: '',
    coatType: 'Double Coat',
    serviceId: 'full-groom',
    serviceName: 'Full Boutique Groom',
    servicePrice: 85,
    addons: [],
    groomer: 'Elena Rostova (Master Stylist)',
    date: new Date().toISOString().split('T')[0],
    time: '10:00 AM',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    notes: ''
  };

  initBookingWizard(bookingState);
});

function initBookingWizard(state) {
  const wizardContainer = document.getElementById('bookingWizard');
  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');

  // Step 1: Pet Type Selection
  const petTypeBtns = document.querySelectorAll('.pet-type-card');
  petTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      petTypeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.petType = btn.getAttribute('data-type');
    });
  });

  // Step 3: Service Selection
  const serviceCards = document.querySelectorAll('.service-select-card');
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      serviceCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.serviceId = card.getAttribute('data-id');
      state.serviceName = card.querySelector('.service-title').textContent.trim();
      state.servicePrice = parseInt(card.getAttribute('data-price'), 10);
      updateTotalSummary(state);
    });
  });

  // Addons Selection
  const addonCheckboxes = document.querySelectorAll('.addon-checkbox');
  addonCheckboxes.forEach(chk => {
    chk.addEventListener('change', () => {
      state.addons = Array.from(addonCheckboxes)
        .filter(c => c.checked)
        .map(c => ({ name: c.getAttribute('data-name'), price: parseInt(c.getAttribute('data-price'), 10) }));
      updateTotalSummary(state);
    });
  });

  // Groomer Selection
  const groomerCards = document.querySelectorAll('.groomer-select-card');
  groomerCards.forEach(card => {
    card.addEventListener('click', () => {
      groomerCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.groomer = card.getAttribute('data-name');
    });
  });

  // Time Slot Selection
  const slotBtns = document.querySelectorAll('.slot-btn');
  slotBtns.forEach(slot => {
    slot.addEventListener('click', () => {
      slotBtns.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      state.time = slot.textContent.trim();
    });
  });

  // Step Navigation Buttons
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateStep(state.step, state)) {
        if (state.step < 7) {
          state.step++;
          renderStep(state);
        } else {
          confirmBooking(state);
        }
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (state.step > 1) {
        state.step--;
        renderStep(state);
      }
    });
  }

  renderStep(state);
}

function validateStep(step, state) {
  if (step === 2) {
    const nameInput = document.getElementById('bookingPetName');
    const breedInput = document.getElementById('bookingPetBreed');
    if (!nameInput.value.trim()) {
      showToast('Please enter your pet name', 'error');
      nameInput.focus();
      return false;
    }
    state.petName = nameInput.value.trim();
    state.petBreed = breedInput.value.trim() || 'Mixed Breed';
  } else if (step === 6) {
    const ownerName = document.getElementById('bookingOwnerName');
    const ownerEmail = document.getElementById('bookingOwnerEmail');
    const ownerPhone = document.getElementById('bookingOwnerPhone');
    if (!ownerName.value.trim() || !ownerEmail.value.trim() || !ownerPhone.value.trim()) {
      showToast('Please fill in your contact information', 'error');
      return false;
    }
    state.ownerName = ownerName.value.trim();
    state.ownerEmail = ownerEmail.value.trim();
    state.ownerPhone = ownerPhone.value.trim();
    state.notes = document.getElementById('bookingNotes')?.value.trim() || '';
  }
  return true;
}

function renderStep(state) {
  document.querySelectorAll('.wizard-step').forEach((el, index) => {
    el.style.display = (index + 1 === state.step) ? 'block' : 'none';
  });

  // Update step progress indicator bar
  const stepItems = document.querySelectorAll('.step-item');
  stepItems.forEach((item, index) => {
    const stepNum = index + 1;
    if (stepNum === state.step) {
      item.className = 'step-item active';
    } else if (stepNum < state.step) {
      item.className = 'step-item completed';
    } else {
      item.className = 'step-item';
    }
  });

  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');

  if (prevBtn) prevBtn.style.visibility = (state.step === 1) ? 'hidden' : 'visible';
  if (nextBtn) {
    if (state.step === 6) {
      nextBtn.textContent = 'Review & Confirm';
      nextBtn.className = 'btn btn-primary btn-lg';
    } else if (state.step === 7) {
      nextBtn.textContent = 'Confirm Appointment';
      nextBtn.className = 'btn btn-primary btn-lg';
    } else {
      nextBtn.textContent = 'Continue';
      nextBtn.className = 'btn btn-primary';
    }
  }

  if (state.step === 7) {
    populateConfirmation(state);
  }
}

function calculateTotal(state) {
  const addonTotal = state.addons.reduce((acc, a) => acc + a.price, 0);
  return state.servicePrice + addonTotal;
}

function updateTotalSummary(state) {
  const total = calculateTotal(state);
  const totalEl = document.getElementById('wizardTotalAmount');
  if (totalEl) {
    totalEl.textContent = `$${total}`;
  }
}

function populateConfirmation(state) {
  const summaryEl = document.getElementById('bookingSummaryDetails');
  if (!summaryEl) return;

  const total = calculateTotal(state);
  const addonListHtml = state.addons.length 
    ? state.addons.map(a => `<li>${a.name} (+$${a.price})</li>`).join('') 
    : '<li>None</li>';

  summaryEl.innerHTML = `
    <div class="summary-card" style="background: var(--bg-subtle); padding: 24px; border-radius: 16px;">
      <h4 style="margin-bottom: 16px; color: var(--color-primary);">Appointment Summary</h4>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
        <div><strong>Pet:</strong> ${state.petName} (${state.petType} - ${state.petBreed})</div>
        <div><strong>Groomer:</strong> ${state.groomer}</div>
        <div><strong>Service:</strong> ${state.serviceName} ($${state.servicePrice})</div>
        <div><strong>Date & Time:</strong> ${state.date} at ${state.time}</div>
        <div><strong>Owner:</strong> ${state.ownerName} (${state.ownerPhone})</div>
        <div><strong>Estimated Total:</strong> <span style="font-size: 1.4rem; color: var(--color-primary); font-weight:700;">$${total}</span></div>
      </div>
      <div style="margin-top: 16px;">
        <strong>Selected Add-ons:</strong>
        <ul style="margin-top: 4px; padding-left: 20px; font-size: 0.9rem;">
          ${addonListHtml}
        </ul>
      </div>
    </div>
  `;
}

function confirmBooking(state) {
  const newAppointment = {
    id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
    petName: state.petName,
    petType: state.petType,
    breed: state.petBreed,
    service: state.serviceName,
    groomer: state.groomer,
    date: state.date,
    time: state.time,
    amount: calculateTotal(state),
    status: 'Confirmed',
    ownerName: state.ownerName,
    ownerEmail: state.ownerEmail
  };

  // Save into LocalStorage array
  const existing = JSON.parse(localStorage.getItem('paw_appointments') || '[]');
  existing.unshift(newAppointment);
  localStorage.setItem('paw_appointments', JSON.stringify(existing));

  showToast('🎉 Appointment Confirmed! Redirecting to dashboard...', 'success');

  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1500);
}
