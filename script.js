const searchInput = document.querySelector('.search-container input');
const searchButton = document.querySelector('.search-container button');

if (searchButton) {
  searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();

    if (query === '') {
      alert('Please enter something to search');
    } else {
      console.log('Search query:', query);
      alert(`Searching for: ${query}`);
    }
  });
}

const dropdowns = document.querySelectorAll('.dropdown, .setting-link');

dropdowns.forEach(dropdown => {
  dropdown.addEventListener('click', () => {
    dropdown.classList.toggle('active');
    console.log('Dropdown toggled');
  });
});


const productCards = document.querySelectorAll('.product-card, .product-item, .stuffs');

productCards.forEach(card => {
  card.addEventListener('click', () => {
    console.log('Product clicked');

  
  });
});


const buttons = document.querySelectorAll(
  '.learn-btn, .join-btn, .login-btn, .in-btn, button'
);

buttons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    console.log(`Button clicked: ${btn.innerText}`);
  });
});

const sizeSelect = document.querySelector('#size-select');

if (sizeSelect) {
  sizeSelect.addEventListener('change', () => {
    console.log('Selected size:', sizeSelect.value);
  });
}


document.addEventListener('DOMContentLoaded', () => {
  console.log('Ecommerce frontend loaded successfully');
});