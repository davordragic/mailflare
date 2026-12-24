import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import test from "node:test";
import { isOpenMessageRoute } from "../src/components/compose/compose-button-utils.ts";

const dashboard = "src/app/(dashboard)";

test("every route that opens a message hides the phone Compose button, and its list keeps it", () => {
	const routes = readdirSync(dashboard)
		// A draft route opens the composer over the list, so it has no reply bar.
		.filter((name) => name !== "drafts")
		.flatMap((name) => ["", "/[folderId]", "/[labelId]"].map((parent) => `/${name}${parent}`))
		.filter((route) => existsSync(`${dashboard}${route}/[messageId]/page.tsx`));
	assert.ok(routes.length >= 11);
	for (const route of routes) {
		const list = route.replace(/\[\w+\]/, "fld_1");
		assert.equal(isOpenMessageRoute(`${list}/msg_1`), true, list);
		assert.equal(isOpenMessageRoute(list), false, list);
	}
});

test("other pages keep the button", () => {
	for (const path of ["/", "/drafts", "/drafts/msg_1", "/contacts/c_1", "/rules"]) assert.equal(isOpenMessageRoute(path), false, path);
});
