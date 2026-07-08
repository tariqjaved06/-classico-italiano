document.addEventListener('DOMContentLoaded', () => {
  const categories = {
    "Starters (Antipasti)": ['bruschetta', 'arancini', 'caprese', 'carpaccio'],
    "Main Course (Primi & Secondi)": ['tagliatelle', 'risotto', 'margherita', 'bistecca', 'pollo'],
    "Desserts (Dolci)": ['tiramisu', 'panna-cotta', 'gelato', 'cannoli'],
    "Drinks (Bevande)": ['espresso', 'chianti', 'limoncello', 'acqua']
  };

  const container = document.getElementById('order-menu-container');
  const summaryItems = document.getElementById('summary-items');
  const summaryTotal = document.getElementById('summary-total');
  const orderForm = document.getElementById('order-form');

  // Success Modal Elements
  const successModal = document.getElementById('success-modal');
  const successModalContent = document.getElementById('success-modal-content');
  const successModalClose = document.getElementById('success-modal-close');
  const confName = document.getElementById('conf-name');
  const confPhone = document.getElementById('conf-phone');
  const confAddress = document.getElementById('conf-address');
  const confTotal = document.getElementById('conf-total');

  // State object to store ordered quantities
  // Format: { "dishKey_optionLabel": { dishKey, optionLabel, name, unitPrice, quantity } }
  const orderState = {};

  // Utility to parse price strings
  function parsePrice(priceStr) {
    if (priceStr.includes('/')) {
      const parts = priceStr.split('/');
      const cleanParts = parts.map(p => parseFloat(p.replace(/[^0-9.]/g, '')));
      return {
        hasOptions: true,
        options: [
          { label: 'Glass', value: cleanParts[0], raw: parts[0].trim() },
          { label: 'Bottle', value: cleanParts[1], raw: parts[1].trim() }
        ]
      };
    } else {
      const val = parseFloat(priceStr.replace(/[^0-9.]/g, ''));
      return {
        hasOptions: false,
        value: val,
        raw: priceStr.trim()
      };
    }
  }

  // Generate unique state key for a dish & option selection
  function getStateKey(dishKey, selectedOption = '') {
    return selectedOption ? `${dishKey}_${selectedOption}` : dishKey;
  }

  // Update real-time summary on the left
  function updateSummary() {
    summaryItems.innerHTML = '';
    let total = 0;
    const activeItems = Object.values(orderState).filter(item => item.quantity > 0);

    if (activeItems.length === 0) {
      summaryItems.innerHTML = `<p class="text-sm text-espresso/60 italic">No dishes selected yet. Select items from the menu on the right.</p>`;
      summaryTotal.textContent = '€0.00';
      return;
    }

    activeItems.forEach(item => {
      const itemCost = item.unitPrice * item.quantity;
      total += itemCost;

      const itemDiv = document.createElement('div');
      itemDiv.className = 'flex justify-between items-center text-sm border-b border-espresso/5 pb-2';
      
      const labelText = item.optionLabel ? `${item.name} (${item.optionLabel})` : item.name;
      
      itemDiv.innerHTML = `
        <div class="flex flex-col">
          <span class="font-medium text-espresso">${labelText}</span>
          <span class="text-xs text-espresso/60">${item.quantity} x €${item.unitPrice.toFixed(2)}</span>
        </div>
        <span class="font-semibold text-espresso">€${itemCost.toFixed(2)}</span>
      `;
      summaryItems.appendChild(itemDiv);
    });

    summaryTotal.textContent = `€${total.toFixed(2)}`;
  }

  // Render the menu items
  function renderMenu() {
    container.innerHTML = '';

    Object.entries(categories).forEach(([catName, dishKeys]) => {
      // Category Section
      const section = document.createElement('section');
      section.className = 'mb-8';
      section.innerHTML = `<h3 class="font-display font-semibold text-lg text-espresso mb-4 border-b border-espresso/10 pb-1">${catName}</h3>`;

      const listDiv = document.createElement('div');
      listDiv.className = 'flex flex-col gap-4';

      dishKeys.forEach(dishKey => {
        const dish = dishes[dishKey];
        if (!dish) return;

        const priceInfo = parsePrice(dish.price);
        let optionsHTML = '';
        let initialUnitPrice = 0;
        let initialOption = '';

        if (priceInfo.hasOptions) {
          initialOption = priceInfo.options[0].label;
          initialUnitPrice = priceInfo.options[0].value;
          
          optionsHTML = `
            <select class="option-select text-xs border border-espresso/25 rounded px-2.5 py-1.5 bg-white text-espresso focus:outline-none focus:border-tomato mt-1.5 cursor-pointer" data-dish="${dishKey}">
              ${priceInfo.options.map(opt => `<option value="${opt.label}" data-price="${opt.value}">${opt.label} (${opt.raw})</option>`).join('')}
            </select>
          `;
        } else {
          initialUnitPrice = priceInfo.value;
          optionsHTML = `<span class="text-sm font-semibold text-tomato">${dish.price}</span>`;
        }

        // Card HTML
        const card = document.createElement('div');
        card.className = 'flex items-center gap-4 border-b border-espresso/5 pb-4 last:border-b-0 last:pb-0';
        card.innerHTML = `
          <img src="${dish.image}" alt="${dish.name}" class="w-16 h-16 object-cover rounded-md flex-shrink-0 border border-espresso/10">
          <div class="flex-1">
            <h4 class="font-display font-semibold text-base text-espresso leading-tight">${dish.name}</h4>
            <p class="text-xs text-espresso/60 italic">${dish.english}</p>
            <div class="mt-1">
              ${optionsHTML}
            </div>
          </div>
          
          <!-- Quantity controls -->
          <div class="flex items-center gap-2.5">
            <button type="button" class="quantity-btn dec-btn" data-dish="${dishKey}">-</button>
            <span class="font-semibold text-espresso w-6 text-center qty-display" data-dish="${dishKey}">0</span>
            <button type="button" class="quantity-btn inc-btn" data-dish="${dishKey}">+</button>
          </div>
        `;

        // Attach listeners to options dropdown and increment/decrement buttons
        const optionSelect = card.querySelector('.option-select');
        const qtyDisplay = card.querySelector('.qty-display');
        const decBtn = card.querySelector('.dec-btn');
        const incBtn = card.querySelector('.inc-btn');

        // Helper to get active option details
        function getActiveState() {
          const opt = optionSelect ? optionSelect.value : '';
          const price = optionSelect ? parseFloat(optionSelect.selectedOptions[0].dataset.price) : initialUnitPrice;
          return {
            key: getStateKey(dishKey, opt),
            optionLabel: opt,
            price: price
          };
        }

        // Set initial quantity display
        function refreshDisplay() {
          const { key } = getActiveState();
          const currentQty = orderState[key] ? orderState[key].quantity : 0;
          qtyDisplay.textContent = currentQty;
        }

        if (optionSelect) {
          optionSelect.addEventListener('change', () => {
            refreshDisplay();
          });
        }

        // Adjust quantity
        function adjustQty(amount) {
          const { key, optionLabel, price } = getActiveState();
          
          if (!orderState[key]) {
            orderState[key] = {
              dishKey: dishKey,
              optionLabel: optionLabel,
              name: dish.name,
              unitPrice: price,
              quantity: 0
            };
          }

          orderState[key].quantity += amount;
          if (orderState[key].quantity < 0) {
            orderState[key].quantity = 0;
          }

          refreshDisplay();
          updateSummary();
        }

        decBtn.addEventListener('click', () => adjustQty(-1));
        incBtn.addEventListener('click', () => adjustQty(1));

        listDiv.appendChild(card);
      });

      section.appendChild(listDiv);
      container.appendChild(section);
    });
  }

  // Handle Form Submit
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const activeItems = Object.values(orderState).filter(item => item.quantity > 0);
      if (activeItems.length === 0) {
        alert("Per favore, select at least one item from the menu to order.");
        return;
      }

      // Collect form info
      const name = document.getElementById('customer-name').value;
      const phone = document.getElementById('contact-number').value;
      const address = document.getElementById('delivery-address').value;
      const postalCode = document.getElementById('postal-code').value;
      
      let totalAmount = 0;
      const orderSummaryList = activeItems.map(item => {
        const cost = item.unitPrice * item.quantity;
        totalAmount += cost;
        return {
          dish: item.name,
          option: item.optionLabel || 'N/A',
          quantity: item.quantity,
          unitPrice: `€${item.unitPrice.toFixed(2)}`,
          itemTotal: `€${cost.toFixed(2)}`
        };
      });

      const orderPayload = {
        customer: {
          name,
          phone,
          address,
          postalCode
        },
        items: orderSummaryList,
        total: `€${totalAmount.toFixed(2)}`,
        timestamp: new Date().toISOString()
      };

      // 1. Log order details to the console
      console.log("=== NEW ORDER RECEIVED ===");
      console.log(JSON.stringify(orderPayload, null, 2));
      console.log("==========================");

      // 2. Populate and open Success Modal
      confName.textContent = name;
      confPhone.textContent = phone;
      confAddress.textContent = `${address}, ${postalCode}`;
      confTotal.textContent = `€${totalAmount.toFixed(2)}`;

      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
      
      // Force reflow
      successModalContent.offsetHeight;
      successModalContent.classList.remove('scale-95', 'opacity-0');
      successModalContent.classList.add('scale-100', 'opacity-100');
    });
  }

  // Handle modal closing
  if (successModalClose) {
    successModalClose.addEventListener('click', () => {
      successModalContent.classList.remove('scale-100', 'opacity-100');
      successModalContent.classList.add('scale-95', 'opacity-0');
      
      setTimeout(() => {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
        
        // Reset form and summary
        orderForm.reset();
        Object.keys(orderState).forEach(k => delete orderState[k]);
        updateSummary();
        renderMenu(); // refresh displays to 0
      }, 300);
    });
  }

  // Initialize
  renderMenu();
  updateSummary();
});
