// ==========================================
// Profile Dropdown
// ==========================================

export function initializeDropdown() {

    const profileBtn = document.getElementById("profileBtn");
    const profileDropdown = document.getElementById("profileDropdown");

    if (!profileBtn || !profileDropdown) return;

    profileBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        profileDropdown.classList.toggle("show");
        profileBtn.classList.toggle("active");

    });

    document.addEventListener("click", (e) => {

        if (
            !profileBtn.contains(e.target) &&
            !profileDropdown.contains(e.target)
        ) {

            profileDropdown.classList.remove("show");
            profileBtn.classList.remove("active");

        }

    });

}