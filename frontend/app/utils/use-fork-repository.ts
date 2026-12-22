
export interface GitHubForkResponse {
    success: boolean;
    repository?: string;
    url?: string;
    fullName?: string;
    error?: string;
}

export async function forkRepository(
    repoUrl: string,
    accessToken: string,
    newName?: string
): Promise<GitHubForkResponse> {

    try {
        // Parse repository URL
        const url = new URL(repoUrl);

        if (url.hostname !== "github.com") {
            throw new Error("Invalid GitHub repository URL.");
        }

        const parts = url.pathname.split("/").filter(Boolean);

        if (parts.length !== 2) {
            throw new Error("Expected a GitHub repository URL.");
        }

        const owner = parts[0];
        const repo = parts[1]?.replace(/\.git$/, "");

        // Send fork request
        const response = await fetch(
            `https://api.github.com/repos/${owner}/${repo}/forks`,
            {
                method: "POST",

                headers: {
                    Accept: "application/vnd.github+json",
                    Authorization: `Bearer ${accessToken}`,
                    "X-GitHub-Api-Version": "2022-11-28",
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: newName,
                    default_branch_only: false
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || `GitHub API error: ${response.status}`
            );
        }

        return {
            success: true,
            repository: data.full_name,
            url: data.html_url,
            fullName: data.full_name
        };

    } catch (error) {
        return {
            success: false,
            error: error instanceof Error
                ? error.message
                : "Unknown error"
        };
    }
}
