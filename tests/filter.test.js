import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham", city: "Gwenborough" },
  { id: 2, name: "Ervin Howell", city: "Wisokyburgh" },
  { id: 3, name: "Clementine Bauch", city: "McKenziehaven" },
];

test("search matches names ignoring case", () => {
  const result = filterUsers(users, { search: "ERV" });
  assert.deepEqual(
    result.map((u) => u.id),
    [2],
  );
});

test("favOnly keeps only favorite users", () => {
  const result = filterUsers(users, { favOnly: true, favs: [1, 3] });
  assert.deepEqual(
    result.map((u) => u.id),
    [3, 1],
  );
});

test("sorts by name A-Z by default and by city on request", () => {
  assert.deepEqual(
    filterUsers(users).map((u) => u.id),
    [3, 2, 1],
  );
  assert.deepEqual(
    filterUsers(users, { sort: "city" }).map((u) => u.id),
    [1, 3, 2],
  );
});

test("does not change the original array", () => {
  const copy = [...users];
  filterUsers(users, { sort: "city" });
  assert.deepEqual(users, copy);
});
