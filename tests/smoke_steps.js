/* globals gauge */
"use strict";

const assert = require("assert");

step("Verify sum of <a> and <b> is <expected>", async (a, b, expected) => {
  assert.strictEqual(Number(a) + Number(b), Number(expected));
});

step("Login as <user>", async (user) => {
  assert.ok(typeof user === "string" && user.length > 0);
});

step("Verify demo environment label is <label>", async (label) => {
  const env = process.env.gauge_environment || "default";
  assert.strictEqual(env, label);
});
