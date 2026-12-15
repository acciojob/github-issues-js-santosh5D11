
let currentPage = 1;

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

// Next button
document.getElementById("load_next").addEventListener("click", function() {
    currentPage++;
    fetchIssues();
});

// Previous button
document.getElementById("load_prev").addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage--;
        fetchIssues();
    }
});

// Initial page load
fetchIssues();
