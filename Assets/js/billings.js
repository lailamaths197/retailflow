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

        const products = [
            { id: 1, name: 'Rice (1kg)', price: 90 },
            { id: 2, name: 'Milk (1L)', price: 40 },
            { id: 3, name: 'Bread', price: 50 },
            { id: 4, name: 'Egg (12pc)', price: 46 },
            { id: 5, name: 'Sugar (1kg)', price: 30 },
            { id: 6, name: 'Tea Powder(1kg)', price: 210 },
            { id: 7, name: 'Cooking Oil', price: 180 },
            { id: 8, name: 'Salt (1kg)', price: 20 }
        ];

        let cart = [];

        function renderCatalog(filtered = products) {
            const list = document.getElementById('catalogList');
            list.innerHTML = filtered.map(p => `
                <div class="p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer" onclick="updateCart('${p.name}', ${p.price}, 1)">
                    <div><p class="font-semibold text-sm">${p.name}</p><p class="text-xs text-gray-400">₹${p.price}</p></div>
                    <button class="text-[#4CAF50]"><i class="fas fa-plus-circle text-lg"></i></button>
                </div>
            `).join('');
        }

        function searchCatalog() {
            const query = document.getElementById('catalogSearch').value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(query));
            renderCatalog(filtered);
        }

        // DYNAMIC QUANTITY LOGIC
        function updateCart(name, price, delta) {
            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.qty += delta;
                if (existing.qty < 1) cart = cart.filter(item => item.name !== name);
            } else if (delta > 0) {
                cart.push({ name, price, qty: 1 });
            }
            renderInvoice();
        }

        function renderInvoice() {
            const tray = document.getElementById('invoiceTray');
            if (cart.length === 0) {
                tray.innerHTML = `<div class="text-center text-gray-300 py-10 italic">Your cart is empty</div>`;
            } else {
                tray.innerHTML = cart.map((item, i) => `
                    <div class="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0">
                        <div class="w-1/2">
                            <p class="text-xs font-bold text-gray-700 truncate">${item.name}</p>
                            <p class="text-[10px] text-gray-400">Total: ₹${item.price * item.qty}</p>
                        </div>
                        <div class="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                            <button onclick="updateCart('${item.name}', ${item.price}, -1)" class="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-xs hover:text-red-500">-</button>
                            <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
                            <button onclick="updateCart('${item.name}', ${item.price}, 1)" class="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-xs hover:text-[#4CAF50]">+</button>
                        </div>
                    </div>
                `).join('');
            }
            calculateTotals();
        }

        function calculateTotals() {
            const sub = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
            const gst = sub * 0.05;
            document.getElementById('subtotal').innerText = `₹${sub}`;
                document.getElementById('gst').innerText = `₹${gst.toFixed(2)}`;
            document.getElementById('total').innerText = `₹${(sub + gst).toFixed(2)}`;
            document.getElementById('itemCount').innerText = `${cart.length} Items`;
        }

        function checkout() {
            if (cart.length === 0) return alert("Cart is empty!");
            localStorage.setItem('finalInvoice', JSON.stringify({
                items: cart,
                grandTotal: (cart.reduce((a, b) => a + (b.price * b.qty), 0) * 1.05).toFixed(2),
                date: new Date().toLocaleDateString()
            }));
            window.location.href = 'generatebill.html';
        }

        // Initialize
        renderCatalog();
        renderInvoice();