/* --------------------------------------------------
   NAVIGATION AND HEADER BEHAVIOUR
   -------------------------------------------------- */

const siteHeader = document.querySelector("#site-header");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const navigationLinks = document.querySelectorAll(".navigation-link");

function closeMobileNavigation() {
    if (!menuToggle || !primaryNavigation) {
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNavigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
}

function getCurrentPageName() {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";

    if (currentFile === "" || currentFile === "index.html") {
        return "index.html";
    }

    return currentFile;
}

function markCurrentPage() {
    const currentPageName = getCurrentPageName();

    navigationLinks.forEach((link) => {
        const linkPageName = link.getAttribute("href").split("/").pop().split("#")[0];
        const isCurrentPage = linkPageName === currentPageName;

        link.classList.toggle("active", isCurrentPage);

        if (isCurrentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        const nextExpandedState = !isExpanded;

        menuToggle.setAttribute("aria-expanded", String(nextExpandedState));
        menuToggle.setAttribute(
            "aria-label",
            nextExpandedState ? "Close navigation" : "Open navigation"
        );

        primaryNavigation.classList.toggle("is-open", nextExpandedState);
        document.body.classList.toggle("menu-open", nextExpandedState);
    });

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeMobileNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileNavigation();
        }
    });

    document.addEventListener("click", (event) => {
        const clickedInsideMenu = primaryNavigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);
        const menuIsOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (menuIsOpen && !clickedInsideMenu && !clickedToggle) {
            closeMobileNavigation();
        }
    });
}

function updateHeaderAppearance() {
    if (!siteHeader) {
        return;
    }

    siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

markCurrentPage();
window.addEventListener("scroll", updateHeaderAppearance, { passive: true });
updateHeaderAppearance();

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMobileNavigation();
    }
});
