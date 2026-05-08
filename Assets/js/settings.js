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
 // Mode Switching logic
        function setMode(mode) {
            const lightCard = document.getElementById('lightCard');
            const darkCard = document.getElementById('darkCard');
            const lightRadio = document.getElementById('lightRadio');
            const darkRadio = document.getElementById('darkRadio');

            if (mode === 'light') {
                lightCard.className = "flex items-center justify-between p-4 border-2 border-[#4f9e31] rounded-xl cursor-pointer bg-green-50/30 transition-all";
                darkCard.className = "flex items-center justify-between p-4 border-2 border-transparent bg-gray-50/50 rounded-xl cursor-pointer hover:bg-gray-100 transition-all";
                lightRadio.className = "w-5 h-5 rounded-full border-[6px] border-[#4f9e31] bg-white";
                darkRadio.className = "w-5 h-5 rounded-full border-2 border-gray-300 bg-white";
            } else {
                darkCard.className = "flex items-center justify-between p-4 border-2 border-[#4f9e31] rounded-xl cursor-pointer bg-green-50/30 transition-all";
                lightCard.className = "flex items-center justify-between p-4 border-2 border-transparent bg-gray-50/50 rounded-xl cursor-pointer hover:bg-gray-100 transition-all";
                darkRadio.className = "w-5 h-5 rounded-full border-[6px] border-[#4f9e31] bg-white";
                lightRadio.className = "w-5 h-5 rounded-full border-2 border-gray-300 bg-white";
            }
        }

        // Save Functionality logic
        function handleSave() {
            const btn = document.getElementById('saveBtn');
            const btnText = document.getElementById('btnText');
            const saveIcon = document.getElementById('saveIcon');
            const loadingIcon = document.getElementById('loadingIcon');
            const toast = document.getElementById('toast');

            // Set Loading
            btn.disabled = true;
            btn.classList.add('opacity-80', 'cursor-not-allowed');
            btnText.innerText = "Saving Changes...";
            saveIcon.classList.add('hidden');
            loadingIcon.classList.remove('hidden');

            // Simulate API delay
            setTimeout(() => {
                // Reset Button
                btn.disabled = false;
                btn.classList.remove('opacity-80', 'cursor-not-allowed');
                btnText.innerText = "Save Settings";
                saveIcon.classList.remove('hidden');
                loadingIcon.classList.add('hidden');

                // Show Success Toast
                toast.classList.remove('opacity-0', 'pointer-events-none');
                toast.classList.add('translate-y-[-20px]');

                // Hide Toast
                setTimeout(() => {
                    toast.classList.add('opacity-0', 'pointer-events-none');
                    toast.classList.remove('translate-y-[-20px]');
                }, 3000);
            }, 1200);
        }