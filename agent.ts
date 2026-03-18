import Anthropic from "@anthropic-ai/sdk";

interface ReviewResult {
  file: string;
  line: number;
  severity: "info" | "warning" | "error";
  message: string;
  suggestion?: string;
}

export async function reviewPullRequest(
  owner: string,
  repo: string,
  prNumber: number
): Promise<ReviewResult[]> {
  const client = new Anthropic();

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: `You are an expert code reviewer. Analyze the provided PR diff and return a JSON array of review findings.`,
    messages: [
      {
        role: "user",
        content: `Review PR #${prNumber} in ${owner}/${repo}`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No response from reviewer");
  }

  return JSON.parse(textBlock.text) as ReviewResult[];
}
