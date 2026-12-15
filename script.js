let currentPage = 1;

// Create HTML elements using JavaScript
document.body.innerHTML = `
    <h2 id="page_number">Page number 1</h2>
    <ol id="issues"></ol>
    <button id="load_prev">Previous</button>
    <button id="load_next">Next</button>
`;

async function fetchIssues() {
    try {
        const response = await fetch(
            `https://api.github.com/repositories/1296269/issues?page=${currentPage}&per_page=5`
        );

        const data = await response.json();

        const issuesList = document.getElementById("issues");
        const pageHeading = document.getElementById("page_number");

        issuesList.innerHTML = "";

        data.forEach(issue => {
            const li = document.createElement("li");
            li.textContent = issue.title;
            issuesList.appendChild(li);
        });

        pageHeading.textContent = `Page number ${currentPage}`;

    } catch (error) {
        console.log(error);
    }
}

document.getElementById("load_next").addEventListener("click", function() {
    currentPage++;
    fetchIssues();
});

document.getElementById("load_prev").addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage--;
        fetchIssues();
    }
});

// Initial page load
fetchIssues();
