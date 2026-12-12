// js/filter.js
// Pure function: no DOM, no fetch, no localStorage, so it is easy to test.
export function filterUsers(
  users,
  { search = "", favOnly = false, favs = [], sort = "name" } = {},
) {
  const key = sort === "city" ? "city" : "name";
  return users
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))
    .filter((u) => !favOnly || favs.includes(u.id))
    .sort((a, b) => a[key].localeCompare(b[key]));
}
