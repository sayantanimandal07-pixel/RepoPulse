const axios = require("axios");

// GitHub API configuration
const githubAPI = axios.create({
    baseURL: "https://api.github.com",
    headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28"
    }
});

// Fetch GitHub user details
const getGitHubUser = async (username) => {
    try {
        const response = await githubAPI.get(
            `/users/${encodeURIComponent(username)}`
        );

        return response.data;

    } catch (error) {
        console.log(
            "GitHub API Error:",
            error.response?.data || error.message
        );
        throw error;
    }
};

// Fetch GitHub repositories
const getGitHubRepos = async (username) => {
    try {
        const response = await githubAPI.get(
            `/users/${encodeURIComponent(username)}/repos`,
            {
                params: {
                    per_page: 100,
                    sort: "updated"
                }
            }
        );

        const repos = response.data;

        console.log(
            "GitHub Repository Dates:",
            repos.map(repo => ({
                name: repo.name,
                created_at: repo.created_at,
                updated_at: repo.updated_at,
                pushed_at: repo.pushed_at
            }))
        );

        return repos;

    } catch (error) {
        console.log(
            "GitHub Repositories API Error:",
            error.response?.data || error.message
        );
        throw error;
    }
};

module.exports = {
    getGitHubUser,
    getGitHubRepos
};
