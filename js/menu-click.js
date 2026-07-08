// Select every menu card on the page
const menuCards = document.querySelectorAll('.menu-card');
const modal = document.getElementById('dish-modal');
const modalContent = document.getElementById('dish-modal-content');
const modalClose = document.getElementById('dish-modal-close');

const modalImage = document.getElementById('modal-dish-image');
const modalName = document.getElementById('modal-dish-name');
const modalEnglish = document.getElementById('modal-dish-english');
const modalPrice = document.getElementById('modal-dish-price');
const modalDescription = document.getElementById('modal-dish-description');
const modalIngredients = document.getElementById('modal-dish-ingredients');

function openModal(dishKey) {
  const dish = dishes[dishKey];
  if (!dish) return;

  // Populate data
  modalImage.src = dish.image;
  modalImage.alt = dish.name;
  modalName.textContent = dish.name;
  modalEnglish.textContent = `(${dish.english})`;
  modalPrice.textContent = dish.price;
  modalDescription.textContent = dish.description;

  // Clear and populate ingredients
  modalIngredients.innerHTML = '';
  dish.ingredients.forEach(ingredient => {
    const badge = document.createElement('span');
    badge.className = 'bg-espresso/5 text-espresso/80 text-xs px-2.5 py-1 rounded-sm border border-espresso/10';
    badge.textContent = ingredient;
    modalIngredients.appendChild(badge);
  });

  // Show modal with animation
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  
  // Force a reflow to trigger CSS transitions
  modalContent.offsetHeight;

  // Trigger animation classes
  modalContent.classList.remove('scale-95', 'opacity-0');
  modalContent.classList.add('scale-100', 'opacity-100');
}

function closeModal() {
  modalContent.classList.remove('scale-100', 'opacity-100');
  modalContent.classList.add('scale-95', 'opacity-0');

  // Wait for transition duration to hide display
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }, 300);
}

// Attach a click listener to each card
menuCards.forEach(card => {
  card.addEventListener('click', () => {
    const clickedItem = card.dataset.item;
    openModal(clickedItem);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
    closeModal();
  }
});