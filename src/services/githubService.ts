import type { GithubAnalysis, ApiError } from '../types/github';
import { getMockAnalysis } from '../data/mockData';

export async function getGithubProfile(
  username: string
): Promise<{ data?: GithubAnalysis; error?: ApiError }> {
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

  // Check if we should use mock data
  if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
    // Simulate delay for mock data
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Simulate error states with special usernames
    if (trimmed === 'notfound') {
      return {
        error: {
          type: 'not_found',
          message: 'GitHub profile not found',
          details: "We couldn't find a GitHub profile with that username. Check the username and try again.",
        }
      };
    }
    if (trimmed === 'ratelimit') {
      return {
        error: {
          type: 'rate_limit',
          message: 'GitHub API rate limit reached',
          details: 'Please try again later.',
        }
      };
    }
    if (trimmed === 'error') {
      return {
        error: {
          type: 'server_error',
          message: 'Something went wrong',
          details: "We couldn't analyze this profile right now. Please try again.",
        }
      };
    }
    
    const mockData = getMockAnalysis(trimmed);
    if (!mockData) {
      return {
        error: {
          type: 'not_found',
          message: 'GitHub profile not found',
          details: "We couldn't find a GitHub profile with that username.",
        }
      };
    }
    return { data: mockData };
  }

  // Real backend call
  try {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
    const response = await fetch(`${baseUrl}/api/github/${trimmed}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return {
          error: {
            type: 'not_found',
            message: 'GitHub profile not found',
            details: "We couldn't find a GitHub profile with that username.",
          }
        };
      }
      
      if (response.status === 403 || response.status === 429) {
        return {
          error: {
            type: 'rate_limit',
            message: 'GitHub API rate limit reached',
            details: 'Please try again later.',
          }
        };
      }

      return {
        error: {
          type: 'server_error',
          message: 'Something went wrong',
          details: "We couldn't analyze this profile right now. Please try again.",
        }
      };
    }

    const data: GithubAnalysis = await response.json();
    return { data };
  } catch (error) {
    return {
      error: {
        type: 'server_error',
        message: 'Unable to connect to the server',
        details: 'Please check your connection and try again.',
      }
    };
  }
}



