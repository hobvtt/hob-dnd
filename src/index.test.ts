import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";
import { SRD_ATTRIBUTION } from "./index.ts";

it("carries the same SRD attribution as the README", async () => {
	const readme = (await readFile(new URL("../README.md", import.meta.url), "utf8")).replace(/\s+/g, " ");
	const plain = readme.replace(/<(https:[^>]+)>/g, "$1");
	expect(plain).toContain(SRD_ATTRIBUTION);
});
