function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav links
    const links = document.querySelectorAll('.site-nav a');
    links.forEach(link => {
        link.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Add active class to clicked link
    const activeLink = document.querySelector(`.site-nav a[onclick="showSection('${sectionId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Update banner title based on section
    const bannerTitle = document.getElementById('banner-title');
    const titles = {
        'perfil': "PERFIL PROFESSIONAL",
        'autoconeixement': "ÀREA D'AUTOCONEIXEMENT",
        'projeccio': "PROJECCIÓ PROFESSIONAL",
        'itinerari': "ITINERARI PERSONAL I ESPECIALITZACIÓ"
    };
    
    if (titles[sectionId]) {
        bannerTitle.textContent = titles[sectionId];
    }
}
