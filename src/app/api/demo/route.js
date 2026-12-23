import { appendFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { segments } from "@/components/landing/content";

export const runtime = "nodejs";

const directory = join(
  tmpdir(),
  `coachfyx-next-${process.getuid?.() ?? "local"}`,
);
const maxBytes = 4096;
const reply = (message, status) =>
  Response.json(
    { message },
    { status, headers: { "Cache-Control": "no-store" } },
  );

export async function POST(request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return reply("Please submit from the Coachfyx website.", 403);
  }
  const type = request.headers.get("content-type")?.split(";")[0];
  if (type !== "application/x-www-form-urlencoded")
    return reply("Unsupported form format.", 415);
  if (Number(request.headers.get("content-length")) > maxBytes)
    return reply("The form is too large.", 413);

  let values;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let text = "",
      bytes = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        void reader.cancel().catch(() => {});
        return reply("The form is too large.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    values = new URLSearchParams(text + decoder.decode());
  } catch {
    return reply("Please check your form details.", 400);
  }
  const [name, email, business, segment] = [
    "name",
    "email",
    "business",
    "segment",
  ].map((field) => values.get(field)?.trim() ?? "");
  if (
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !business ||
    business.length > 150 ||
    !segments.includes(segment)
  ) {
    return reply("Please complete all fields and enter a valid email.", 400);
  }
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await appendFile(
      join(directory, "demo-requests.jsonl"),
      JSON.stringify({
        created: new Date().toISOString(),
        name,
        email,
        business,
        segment,
      }) + "\n",
      { mode: 0o600 },
    );
  } catch {
    return reply(
      "The request could not be saved. Please try again later.",
      503,
    );
  }
  return reply(
    "Thanks! Your demo request was saved in this preview. No email was sent.",
    201,
  );
}
