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

        // Dynamic Data
        const invoices = [
            { id: "INV-2026-001", customer: "Rajesh Kumar", amount: "4,280", date: "20 Mar 2026", status: "Paid" },
            { id: "INV-2026-002", customer: "Priya Sharma", amount: "3,150", date: "20 Mar 2026", status: "Paid" },
            { id: "INV-2026-003", customer: "Amit Patel", amount: "2,890", date: "20 Mar 2026", status: "Pending" },
            { id: "INV-2026-004", customer: "Suresh Raina", amount: "1,450", date: "21 Mar 2026", status: "Paid" },
            { id: "INV-2026-005", customer: "Neha Gupta", amount: "6,700", date: "22 Mar 2026", status: "Cancelled" }
        ];

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-hidden');
        }

        function renderData(data) {
            const desktopBody = document.getElementById('desktopTableBody');
            const mobileList = document.getElementById('mobileCardList');
            const emptyState = document.getElementById('emptyState');

            if (data.length === 0) {
                emptyState.classList.remove('hidden');
                desktopBody.innerHTML = "";
                mobileList.innerHTML = "";
                return;
            } else {
                emptyState.classList.add('hidden');
            }

            // Render Desktop
            desktopBody.innerHTML = data.map(inv => {
                const badge = inv.status === "Paid" ? 'bg-green-100 text-green-600' : 
                              inv.status === "Pending" ? 'bg-orange-100 text-orange-500' : 'bg-red-100 text-red-500';
                return `
                    <tr class="hover:bg-gray-50 transition-colors">
                        <td class="py-5 px-6 font-medium text-gray-900">${inv.id}</td>
                        <td class="py-5 px-6">${inv.customer}</td>
                        <td class="py-5 px-6 text-center font-bold">₹${inv.amount}</td>
                        <td class="py-5 px-6 text-center text-gray-400 text-sm">${inv.date}</td>
                        <td class="py-5 px-6 text-center">
                            <span class="${badge} px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">${inv.status}</span>
                        </td>
                        <td class="py-5 px-6 text-center">
                            <button onclick="viewInvoice('${inv.id}')" class="text-[#4CAF50] hover:opacity-70 transition-opacity">
                                <i class="bi bi-eye text-lg"></i>
                                <p class="text-[9px] font-black uppercase">View</p>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            // Render Mobile
            mobileList.innerHTML = data.map(inv => {
                const badge = inv.status === "Paid" ? 'bg-green-100 text-green-600' : 
                              inv.status === "Pending" ? 'bg-orange-100 text-orange-500' : 'bg-red-100 text-red-500';
                return `
                    <div class="p-5 flex flex-col gap-4">
                        <div class="flex justify-between items-center">
                            <span class="text-[10px] font-black text-gray-300 uppercase tracking-widest">${inv.id}</span>
                            <span class="${badge} px-3 py-1 rounded-full text-[10px] font-black uppercase">${inv.status}</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <h4 class="font-bold text-gray-800">${inv.customer}</h4>
                                <p class="text-xs text-gray-400">${inv.date}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-xl font-black text-gray-900">₹${inv.amount}</p>
                                <button onclick="viewInvoice('${inv.id}')" class="text-[#4CAF50] text-[10px] font-black uppercase mt-1">
                                    <i class="bi bi-eye mr-1"></i> View Details
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function filterInvoices() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const filtered = invoices.filter(i => 
                i.customer.toLowerCase().includes(query) || 
                i.id.toLowerCase().includes(query)
            );
            renderData(filtered);
        }

        function viewInvoice(id) {
            alert("Viewing details for " + id);
             window.location.href = 'generatebill.html';
        }

        // Initial Load
        renderData(invoices);