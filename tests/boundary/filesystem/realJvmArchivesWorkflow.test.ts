import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";
import { parse } from "yaml";
import { z } from "zod";

it("runs real JVM archive checks only on workflow_dispatch", async () => {
  const source = await readFile(
    new URL(
      "../../../.github/workflows/real-jvm-archives.yml",
      import.meta.url,
    ),
    "utf8",
  );
  const workflow = z
    .object({
      on: z.object({ workflow_dispatch: z.unknown() }).strict(),
    })
    .parse(parse(source));
  expect(Object.keys(workflow.on)).toEqual(["workflow_dispatch"]);
});
