 const sidebar = document.getElementById('sidebar');
        const menuBtn = document.getElementById('menuBtn');
        const closeBtn = document.getElementById('closeBtn');
        const overlay = document.getElementById('overlay');

        function toggleSidebar() {
            sidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
        }

        menuBtn.addEventListener('click', toggleSidebar);
        closeBtn.addEventListener('click', toggleSidebar);
        overlay.addEventListener('click', toggleSidebar);


let inventory = [];
let products = fetch('./Assets/js/products.json')
    .then(response => response.json())
    .then(data => {
        inventory = data;
        render(inventory);})
    .catch(error => console.error('Error fetching data:', error));
const wrapper = document.getElementById('productWrapper');
const modal = document.getElementById('productModal');

// Render the Table/Cards
function render(data = inventory) {
    wrapper.innerHTML = data.map(item => `
        <div class="grid grid-cols-1 md:grid-cols-6 gap-2 md:gap-4 p-5 md:px-6 hover:bg-gray-50 transition items-center">
            <div class="flex justify-between md:block"><span class="md:hidden font-bold text-xs text-gray-400">PRODUCT</span><span class="font-semibold">${item.name}</span></div>
            <div class="flex justify-between md:block"><span class="md:hidden font-bold text-xs text-gray-400">SKU</span><span class="text-gray-500">${item.sku}</span></div>
            <div class="flex justify-between md:block"><span class="md:hidden font-bold text-xs text-gray-400">PRICE</span><span class="font-bold text-green-700">&#8377;${item.price}</span></div>
            <div class="flex justify-between md:block"><span class="md:hidden font-bold text-xs text-gray-400">STOCK</span><span>${item.stock}</span></div>
            <div class="flex justify-between md:block"><span class="md:hidden font-bold text-xs text-gray-400">GST</span><span class="text-gray-500">${item.gst}</span></div>
            <div class="flex justify-center gap-6 mt-3 md:mt-0 pt-3 md:pt-0 border-t md:border-none">
                <button onclick="deleteItem('${item.sku}')" class="text-red-400 hover:text-red-600"><i class="bi bi-trash3"></i></button>
            </div>
        </div>
    `).join('');
}

// Modal Toggle
function toggleModal(show) {
    modal.classList.toggle('hidden', !show);
}

// Add New Product
document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    inventory.push({
        id: Date.now(),
        name: document.getElementById('pName').value,
        sku: document.getElementById('pSku').value,
        price: document.getElementById('pPrice').value,
        stock: document.getElementById('pStock').value,
        gst: document.getElementById('pGst').value
    });
    toggleModal(false);
    e.target.reset();
    render();
});

// Search
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = inventory.filter(i => i.name.toLowerCase().includes(term) || i.sku.toLowerCase().includes(term));
    render(filtered);
});

function deleteItem(sku) {
    
    inventory = inventory.filter(i => i.sku !== sku)
    render();
}

render();

// Close modal if user clicks the dark overlay (the backdrop)
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) {
        toggleModal(false);
    }
}
    