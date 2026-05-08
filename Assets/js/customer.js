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
 let customers = [];
        const dBody = document.getElementById('desktopBody');
        const mGrid = document.getElementById('mobileGrid');
        const status = document.getElementById('statusMsg');

        // 1. Fetch JSON Data
        async function init() {
            try {
                const res = await fetch('./Assets/js/customers.json');
                customers = await res.json();
                render();
            } catch (e) {
                status.innerHTML = "Error loading JSON file. Please use a local server.";
            }
        }

        // 2. Render Both Views
        function render(query = '') {
            dBody.innerHTML = '';
            mGrid.innerHTML = '';
            
            const filtered = customers.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
            status.classList.toggle('hidden', filtered.length > 0);
            if(filtered.length === 0) status.innerText = "No customers found.";

            filtered.forEach(c => {
                // Table Row
                const tr = document.createElement('tr');
                tr.innerHTML = `<td class="px-6 py-4 font-bold text-gray-800">${c.name}</td>
                                <td class="text-l font-normal text-gray-900">${c.email || ''}</td>
                                <td class="px-6 py-4 text-gray-800 text-l">${c.phone}</td>
                                <td class="px-6 py-4 font-bold text-green-600">${c.spent}</td>
                                <td class="px-6 py-4 text-right"><button onclick="del(${c.id})" class="text-red-400 hover:text-red-600 font-bold text-xs"><i class="bi bi-trash3"></i></button></td>`;
                dBody.appendChild(tr);

                // Card Item
                const card = document.createElement('div');
                card.className = "bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex justify-between items-center";
                card.innerHTML = `<div><div class="font-bold text-gray-800">${c.name}</div><div class="text-l text-gray-800">${c.phone}</div><div class="text-l text-gray-800">${c.email || ''}</div></div>
                                  <div class="text-right"><div class="text-green-600 font-bold">${c.spent}</div><button onclick="del(${c.id})" class="text-red-400 text-xl font-bold"><i class="bi bi-trash3"></i></button></div>`;
                mGrid.appendChild(card);
            });
        }

        // 3. Handle Form (Add to Array)
        document.getElementById('customerForm').onsubmit = (e) => {
            e.preventDefault();
            const newCust = {
                id: Date.now(),
                name: document.getElementById('mName').value,
                phone: document.getElementById('mPhone').value,
                email: document.getElementById('mEmail').value,
                spent: '₹' + Math.floor(Math.random() * 1000).toLocaleString()
            };
            customers.unshift(newCust); // Add to top
            render();
            toggleModal();
        };

        // UI Helpers
        function del(id) { customers = customers.filter(c => c.id !== id); render(); }
        function toggleModal() { document.getElementById('modal').classList.toggle('hidden'); document.getElementById('customerForm').reset(); }
        document.getElementById('searchInput').oninput = (e) => render(e.target.value);

        init();
        window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        toggleModal(false);
    }
}