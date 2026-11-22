import NettleWeb from "@nettleweb/core";
import { floor, now } from "@nettleweb/core/intrinsics";

// cached variables for better minification

export const {
	window: win,
	history: his,
	location: loc,
	document: doc
} = self;

export const {
	Hex,
	AES,
	Null,
	NTON,
	UTF_8,
	Base32,
	Base64
} = NettleWeb;

// util functions

export function $<T extends HTMLElement>(id: string): T {
	const e = doc.getElementById(id);
	if (e != null)
		return e as T;

	throw new Error("Cannot access element: " + id);
}

export function q<T extends HTMLElement>(q: string): T {
	const e = doc.querySelector<T>(q);
	if (e != null)
		return e;

	throw new Error("Cannot access element selector: " + q);
}

export function formatDate(date: number): string {
	const seconds = floor((now() - date) / 1000);
	if (seconds < 60)
		return "just now";

	const minutes = floor(seconds / 60);
	if (minutes < 60)
		return `${minutes}m ago`;

	const hours = floor(minutes / 60);
	if (hours < 24)
		return `${hours}h ago`;

	const days = floor(hours / 24);
	if (days < 7)
		return `${days}d ago`;

	const weeks = floor(days / 7);
	if (weeks < 4)
		return `${weeks}w ago`;

	const months = floor(days / 30);
	if (months < 12)
		return `${months}mo ago`;

	const years = floor(days / 365);
	return `${years}y ago`;
}

export function escapeHTML(text: string): string {
	return text.replace(/[&<"']/g, (ch) => {
		switch (ch) {
			case "&":
				return "&amp;";
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case "\"":
				return "&quot;";
			default:
				return "";
		}
	});
}

export const {
	log: consoleLog
} = console;
