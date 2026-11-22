#!/bin/env node
import fs from "fs";
import Path from "path";
import zlib from "zlib";

const baseDir = Path.resolve(Path.dirname(import.meta.dirname));
const pageData = zlib.deflateRawSync(fs.readFileSync(Path.join(baseDir, "/config/pages.html")), {
	level: 9,
	memLevel: 9,
	chunkSize: 65536
}).toString("base64");

fs.writeFileSync(Path.join(baseDir, "/src/pages.ts"), `
import { inflateSync } from "fflate";
import { UTF_8, Base64 } from "./ctx";

export default UTF_8.decode(inflateSync(Base64.decode(
"${pageData}"
)));`, {
	mode: 0o600,
	flush: true,
	encoding: "utf-8"
});
