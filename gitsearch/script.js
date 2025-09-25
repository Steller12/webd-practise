const input = document.getElementById("input");
const button = document.getElementById("search-btn");
const content = document.getElementById("content");

async function getData(input) {
    try {
        const response = await fetch(
            `https://api.github.com/users/${input.value}`
        );
        if (!response.ok) {
            throw new Error("User not found");
        }
        return await response.json();
    } catch (error) {
        return { error: error.message };
    }
}

button.addEventListener("click", async () => {
    const result = await getData(input);
    if (result.error) {
        content.innerHTML = `<p style="color:red;">Error: ${result.error}</p>`;
        return;
    }
    content.innerHTML = `
        <img src=${result.avatar_url} alt="" style="border-radius: 50%;width: 20%;height: 20%;">
        <h1>${result.name || result.login}</h1>
        <p>
            ${result.bio || "No bio available."}<br>
            ${result.followers} Followers&emsp;${result.following} Following <br>
            <a href=${result.html_url}>Link to the profile</a>
        </p>
    `;
});