// Cart counter functionality
const cartBtn = document.getElementById('cartBtn');
//const cartCount = document.getElementById('cartCount');
let count = 0;
cartBtn.addEventListener('click', () => {
count++;
cartCount.textContent = count;
cartCount.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:260});
});


// Live search filtering
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
const q = e.target.value.trim().toLowerCase();
document.querySelectorAll('#newCarousel .card').forEach(card => {
const text = (card.querySelector('.title')?.textContent || '').toLowerCase();
card.style.display = text.includes(q) ? '' : 'none';
});
document.querySelectorAll('#categoryGrid .cat').forEach(cat => {
const name = (cat.dataset.name || '').toLowerCase();
cat.style.display = name.includes(q) ? '' : 'none';
});
});


// Category click behaviour
//document.querySelectorAll('.cat').forEach(cat => {
//cat.addEventListener('click', () => {
//const name = cat.dataset.name || 'category';
//alert('Open category: ' + name);
//});
//});

let cartCount = 0;
const cartCounter = document.getElementById("cartCount");

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Increment cart
    cartCount++;
    cartCounter.textContent = cartCount;

    // Show green tick effect
    btn.classList.add("added");
    btn.textContent = "Added";

    // Revert back after 1 second
    setTimeout(() => {
      btn.classList.remove("added");
      btn.textContent = "Buy";
    }, 1000);
  });
});

// Slide show for each category
document.querySelectorAll('.cat').forEach(cat => {
  const slides = cat.querySelectorAll('.slide');
  let current = 0;

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 3000);

  // Scroll to section on click
  cat.addEventListener('click', () => {
    const targetId = cat.dataset.target;
    const targetEl = document.getElementById(targetId);
    if(targetEl){
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelectorAll('.cat').forEach(category => {
    category.addEventListener('click', () => {
      const targetId = category.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
