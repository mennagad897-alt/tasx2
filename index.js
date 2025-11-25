const items = [
    { id: 1, type: 'laptop', title: 'Dell XPS 13', price: '28500', cpu: 'Intel i7', ram: '16GB', storage: '512GB SSD', color: 'Silver' ,image:'images/Dell XPS 13.jpeg' },
    { id: 2, type: 'laptop', title: 'MacBook Air M2', price: '42000', cpu: 'Apple M2', ram: '16GB', storage: '512GB SSD', color: 'Gray',image:'images/MacBook Air M2.jpeg' },
    { id: 3, type: 'desktop', title: 'Gaming PC', price: '36900', cpu: 'Ryzen 7', ram: '32GB', storage: '1TB NVMe', color: 'Black',image:'images/Gaming PC.jpg' },
    { id: 10, type: 'monitor', title: 'Samsung 27" Curved Monitor', price: '8200', refresh: '75Hz', resolution: '1080p', panel: 'VA', image:'images/Samsung 27.jpg'},
    { id: 11, type: 'monitor', title: 'LG UltraGear 24"', price: '6900', refresh: '144Hz', resolution: '1080p', panel: 'IPS', image:'images/LG UltraGear 24.jpg' },
    { id: 12, type: 'monitor', title: 'Acer Nitro VG270', price: '7500', refresh: '75Hz', resolution: '1080p', panel: 'IPS', image:'images/Acer Nitro VG270.jpg'  },
    { id: 20, type: 'phone', title: 'iPhone 14', price: '31900', storage: '128GB', ram: '6GB', color: 'Midnight', image:'images/iPhone 14.jpg' , image:'images/iPhone 14.jpg'},
    { id: 21, type: 'phone', title: 'Samsung Galaxy S23', price: '28900', storage: '256GB', ram: '8GB', color: 'Phantom Black', image:'images/Samsung Galaxy S23.jpg' },
    { id: 22, type: 'phone', title: 'Xiaomi Redmi Note 13', price: '10400', storage: '128GB', ram: '8GB', color: 'Blue', image:'images/Xiaomi Redmi Note 13.jpg' },

];

const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const empty = document.getElementById("empty");

function render(list) {
    grid.innerHTML = "";

    if (!list.length) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    list.forEach(it => {
        const card = document.createElement("div");
        card.className = "card";

     card.innerHTML = `
  <div class="thumb">
      <img src="${it.image || 'images/default.jpg'}" alt="${it.title}">
  </div>

  <div class="card-body">
      <h3>${it.title}</h3>
      <p>${it.cpu || ''} • ${it.ram || ''} • ${it.storage || ''}</p>
      <p>Color: ${it.color || ''}</p>

      <div class="tags">
        <span class="tag">${it.type}</span>
      </div>

      <div class="card-footer">
        <button class="btn" onclick="openModal(${it.id})">Details</button>
       <button class="btn secondary" onclick="addToCart(${it.id})">Add to Cart</button>


      </div>
  </div>
`;


        grid.appendChild(card);
    });
}

function filterAndSearch() {
    const q = searchInput.value.toLowerCase();
    const t = filterType.value;

    const result = items.filter(it => {
        const matchType = (t === "all" || it.type === t);
        const matchSearch = it.title.toLowerCase().includes(q);
        return matchType && matchSearch;
    });

    render(result);
}

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
    searchInput.value = "";      // مسح نص البحث
    filterType.value = "all";    // إعادة اختيار الكل
    render(items);               // إعادة عرض كل المنتجات
});

searchInput.addEventListener("input", filterAndSearch);
filterType.addEventListener("change", filterAndSearch);

render(items);

/* Modal */
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function openModal(id) {
    const it = items.find(x => x.id === id);

    modalTitle.textContent = it.title;
    modalBody.innerHTML = `
    <img src="${it.image}" class="modal-img">
    <p><strong>Price:</strong> ${it.price}</p>
    <p><strong>CPU:</strong> ${it.cpu}</p>
    <p><strong>RAM:</strong> ${it.ram}</p>
    <p><strong>Storage:</strong> ${it.storage}</p>
    <p><strong>Color:</strong> ${it.color}</p>
  `;

    modalBackdrop.style.display = "flex";
}

function addToCart(id) {
    const product = items.find(p => p.id === id);
    alert(`${product.title} added to cart!`);
}





closeModal.onclick = () => modalBackdrop.style.display = "none";
modalBackdrop.onclick = e => { if (e.target === modalBackdrop) modalBackdrop.style.display = "none"; };
