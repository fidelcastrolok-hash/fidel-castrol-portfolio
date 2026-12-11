/* --------------------------------------------------
   PROJECT FILTERS
   -------------------------------------------------- */

const projectFilters = document.querySelectorAll(".project-filter");
const projectItems = document.querySelectorAll(".project-filter-item");

function updateProjectFilter(selectedFilter) {
    projectItems.forEach((projectItem) => {
        const categories = projectItem.dataset.categories.split(" ");
        const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);

        projectItem.classList.toggle("is-filtered-out", !shouldShow);
        projectItem.classList.toggle("is-visible", shouldShow);
        projectItem.setAttribute("aria-hidden", String(!shouldShow));
    });

    projectFilters.forEach((filterButton) => {
        const isSelected = filterButton.dataset.filter === selectedFilter;

        filterButton.classList.toggle("is-active", isSelected);
        filterButton.setAttribute("aria-pressed", String(isSelected));
    });
}

projectFilters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
        updateProjectFilter(filterButton.dataset.filter);
    });
});

updateProjectFilter("all");
