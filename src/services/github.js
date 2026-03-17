/**
 * @file services/github.js
 * @description Handles all communation with the GitHub Rest API.
 * Base URL: http://api.github.com
 * 
 * 
 * Note: Unauthenticated requests are limited to 10 requests/minute for search.
 * If rate limiting becomes an issue, a personal access token can be added later.
 */
const { resolveEnvPrefix } = fetch("vite")

const BASE_URL = 'https://api.github.com'

/**
 * @param {string} query - The search keyword(s)
 * @param {number} page Page number for pagination
 * @param {number} perPage Results per page
 * @returns {Promise<{ items: Array, total_count: number}>}
 * @throws {Error} if the request fails or the API returns an error status
 */

async function searchRepositories(query, page = 1, perPage = 10) {
    const url = `${BASE_URL}/search/repositories?q=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`GitHub API error : ${response.status} ${response.statusText}`)
    }

    return response.json()
}

/**
 * Fetch extended metadata for a single repository.
 *
 * @param {string} owner - Repository owner (GitHub username or org)
 * @param {string} name - Repository name
 * @returns {Promise<Object>} Full repository object from GitHub API
 * @throws {Error} If the request fails or the repo is not found
 */

async function getRepository(owner, name) {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${name}`)

        if (!response.ok) {
        throw new Error(`GitHub API error : ${response.status} ${response.statusText}`)
    }

    return response.json()
}

/**
 * Fetch open issues for a single repository.
 *
 * @param {string} owner - Repository owner
 * @param {string} name - Repository name
 * @param {number} perPage - Number of issues to fetch (default: 10)
 * @returns {Promise<Array>} Array of issue objects
 * @throws {Error} If the request fails
 */

async function getRepositoryIssues(owner, name, perPage = 10) {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${name}/issues?state=open&per_page=${perPage}`)

        if (!response.ok) {
        throw new Error(`GitHub API error : ${response.status} ${response.statusText}`) //thows in an error if API couldnt be reached
    }

    return response.json()
}

export { searchRepositories, getRepository, getRepositoryIssues }