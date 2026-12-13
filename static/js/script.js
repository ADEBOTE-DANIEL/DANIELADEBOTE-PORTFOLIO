(() => {

    const menuButton = document.getElementById('menu-toggle');
    const navigation = document.getElementById('navigation');
    const year = document.getElementById('year');


    // Automatically update the copyright year.
    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // Mobile navigation.
    if (menuButton && navigation) {

        const closeMenu = () => {

            navigation.classList.remove('is-open');

            menuButton.setAttribute('aria-expanded', 'false');

            menuButton.setAttribute(
                'aria-label',
                'Open navigation'
            );

        };


        menuButton.addEventListener('click', () => {

            const isOpen = navigation.classList.toggle('is-open');

            menuButton.setAttribute(
                'aria-expanded',
                String(isOpen)
            );

            menuButton.setAttribute(
                'aria-label',
                isOpen ? 'Close navigation' : 'Open navigation'
            );

        });


        // Close the menu after selecting a navigation link.
        navigation.querySelectorAll('a[href^="#"]').forEach((link) => {

            link.addEventListener('click', closeMenu);

        });


        // Close the menu when Escape is pressed.
        document.addEventListener('keydown', (event) => {

            if (event.key === 'Escape') {
                closeMenu();
            }

        });


        // Reset the mobile menu when returning to desktop width.
        window.addEventListener('resize', () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }


    // Highlight the navigation item for the visible section.
    const sectionLinks = document.querySelectorAll(
        '.site-nav a[href^="#"]'
    );

    const sections = [...sectionLinks]
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);


    if ('IntersectionObserver' in window && sections.length) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                sectionLinks.forEach((link) => {

                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === `#${entry.target.id}`
                    );

                });

            });

        }, {
            rootMargin: '-30% 0px -60% 0px'
        });


        sections.forEach((section) => {
            observer.observe(section);
        });

    }

})();