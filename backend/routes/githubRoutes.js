
const express = require("express");
const router = express.Router();

const {
    fetchGitHubProfile,
    fetchGitHubRepositories,
    saveGitHubDeveloper,
    getLanguageAnalytics,
    getRepositoryStats,
    getRepositoryActivity,
    getRepositoryHealth,
    getRepositoryRecommendations
} = require("../controllers/githubController");

// Import authentication middleware
const { protect } = require("../middleware/authMiddleware");

// GET - Fetch GitHub profile
router.get("/:username", fetchGitHubProfile);

// GET - Fetch GitHub repositories
router.get("/:username/repos", fetchGitHubRepositories);

// POST - Save GitHub developer (Protected)
router.post("/:username/save", protect, saveGitHubDeveloper);

// GET - Programming language analytics
router.get("/:username/analytics/languages", getLanguageAnalytics);

router.get("/:username/analytics/repositories", getRepositoryStats);

router.get("/:username/analytics/activity", getRepositoryActivity);

router.get("/:username/analytics/health", getRepositoryHealth);

router.get("/:username/analytics/recommendations", getRepositoryRecommendations);

module.exports = router;
