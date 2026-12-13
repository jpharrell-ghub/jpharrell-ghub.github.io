
   /* js for Passwords.html
   Feature: lets the visitor switch the password manager cards between
   a grid view and a list view. */

(function () {
    // Finds the elements. If any are missing, stop quietly so nothing else on the page breaks.
    const cardArea = document.querySelector(".manager-grid");
    const gridButton = document.getElementById("grid-btn");
    const listButton = document.getElementById("list-btn");
//Safety feature, to not break the site if all cards are not on page - it does not show
    if (!cardArea || !gridButton || !listButton) {
        return;
    }

    // Switch the layout by adding or removing the "list-view" class.
    function setView(view) {
        const showList = (view === "list");
    //When clicked, it toggles the change to list-view
        cardArea.classList.toggle("list-view", showList);

        // aria-pressed tells screen readers which button is currently on
        gridButton.setAttribute("aria-pressed", String(!showList));
        listButton.setAttribute("aria-pressed", String(showList));
    }

    // Respond to the user's click on either button
    gridButton.addEventListener("click", function () {
        setView("grid");
    });

    listButton.addEventListener("click", function () {
        setView("list");
    });
})();