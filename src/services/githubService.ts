import type { ProfileAnalysis, ApiError } from '../types/github';
import { getMockAnalysis } from '../data/mockData';

// Simulated API delay
const SIMULATED_DELAY_MS = 2200;

// Special usernames that trigger error states for testing

function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetches a GitHub profile analysis.
 *
 * Currently returns mock data. Replace the implementation body
 * with a real API call to `GET /api/github/:username` when the
 * backend is ready.
 */
export async function analyzeProfile(
  username: string
): Promise<{ data?: ProfileAnalysis; error?: ApiError }> {
  await simulateDelay(SIMULATED_DELAY_MS);

  const trimmed = username.trim().toLowerCase();

  if (!trimmed) {
    return {
      error: {
        type: 'not_found',
        message: 'Please enter a GitHub username.',
        details: 'The username field cannot be empty.',
      },
    };
  }

  // Simulate error states
  if (trimmed === 'notfound') {
    return {
      error: {
        type: 'not_found',
        message: 'GitHub profile not found',
        details:
          "We couldn't find a GitHub profile with that username. Check the username and try again.",
      },
    };
  }

  if (trimmed === 'ratelimit') {
    return {
      error: {
        type: 'rate_limit',
        message: 'API rate limit exceeded',
        details:
          'GitHub API rate limit has been reached. Please wait a few minutes and try again.',
      },
    };
  }

  if (trimmed === 'error') {
    return {
      error: {
        type: 'server_error',
        message: 'Something went wrong',
        details:
          'An unexpected error occurred while analyzing the profile. Please try again later.',
      },
    };
  }

  if (trimmed === 'empty') {
    return {
      error: {
        type: 'empty_profile',
        message: 'Empty GitHub profile',
        details:
          'This GitHub profile has no public repositories or activity to analyze.',
      },
    };
  }

  const data = getMockAnalysis(trimmed);

  if (!data) {
    return {
      error: {
        type: 'not_found',
        message: 'GitHub profile not found',
        details:
          "We couldn't find a GitHub profile with that username. Check the username and try again.",
      },
    };
  }

  return { data };
}
