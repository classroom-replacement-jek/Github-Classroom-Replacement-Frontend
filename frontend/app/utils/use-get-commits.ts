interface GitHubCommitCount {
    success: true;
    repository: string;
    totalCommits: number;
}

interface GitHubCommitCountError {
    success: false;
    error: string;
}

type GitHubCommitCountResult = GitHubCommitCount | GitHubCommitCountError;

interface GitHubCommit {
    sha: string;
}

const GITHUB_REQUEST_INTERVAL_MS = 1_000;
let requestQueue: Promise<void> = Promise.resolve();
let lastRequestAt = 0;

function queueGitHubRequest<T>(request: () => Promise<T>): Promise<T> {
    const queuedRequest = requestQueue.then(async () => {
        const waitMs = Math.max(
            0,
            GITHUB_REQUEST_INTERVAL_MS - (Date.now() - lastRequestAt),
        );

        if (waitMs > 0) {
            await new Promise((resolve) => setTimeout(resolve, waitMs));
        }

        lastRequestAt = Date.now();
        return request();
    });

    requestQueue = queuedRequest.then(
        () => undefined,
        () => undefined,
    );

    return queuedRequest;
}

export async function getRepositoryCommits(
    repoUrl: string,
): Promise<GitHubCommitCountResult> {
    try {
        const parsedUrl = new URL(repoUrl);
        const parts = parsedUrl.pathname.split("/").filter(Boolean);

        if (
            parsedUrl.protocol !== "https:" ||
            parsedUrl.hostname !== "github.com" ||
            parts.length !== 2
        ) {
            throw new Error(
                "Expected a GitHub repository URL: https://github.com/owner/repository",
            );
        }

        const owner = parts[0];
        const repository = parts[1]?.replace(/\.git$/, "");
        if (!owner || !repository) {
            throw new Error(
                "Expected a GitHub repository URL: https://github.com/owner/repository",
            );
        }

        const apiUrl = new URL(
            `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/commits`,
        );
        apiUrl.searchParams.set("per_page", "1");

        const response = await queueGitHubRequest(() =>
            fetch(apiUrl, {
                headers: {
                    Accept: "application/vnd.github+json",
                    "X-GitHub-Api-Version": "2022-11-28",
                },
            }),
        );

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}.`);
        }

        const commits: GitHubCommit[] = await response.json();
        const lastPage = response.headers
            .get("Link")
            ?.match(/<[^>]*[?&]page=(\d+)[^>]*>;\s*rel="last"/)?.[1];

        return {
            success: true,
            repository: `${owner}/${repository}`,
            totalCommits: lastPage ? Number(lastPage) : commits.length,
        };
    } catch (error) {
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "Unable to load repository commits.",
        };
    }
}
