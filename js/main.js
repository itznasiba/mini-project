// js/main.js
import { getUsers } from "./api.js";
import { filterUsers } from "./filter.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  sort: "name",
  openPosts: {}, // userId -> posts shown under that user
};

const render = () => renderUsers(filterUsers(state.users, state), state.favs, state.openPosts);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

// Cache-first: one localStorage key per user
async function loadPosts(userId) {
  const cached = loadCache(KEYS.posts(userId));
  if (cached) return cached;
  const posts = await getPosts(userId);
  saveCache(KEYS.posts(userId), posts);
  return posts;
}

document.getElementById("list").addEventListener("click", async (e) => {
  const id = Number(e.target.closest("li")?.dataset.id);

  if (e.target.matches(".fav")) {
    state.favs = state.favs.includes(id) ? state.favs.filter((f) => f !== id) : [...state.favs, id];
    save(KEYS.favs, state.favs);
    render();
  } else if (e.target.matches(".name")) {
    if (state.openPosts[id]) {
      delete state.openPosts[id]; // click again hides the posts
      render();
      return;
    }
    try {
      state.openPosts[id] = await loadPosts(id);
      render();
    } catch (err) {
      showMessage(err.message, true);
    }
  }
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }
  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));
loadUsers();

// Reflection: Why should ui.js not call fetch or localStorage directly?
// ui.js has one job: build and update the DOM from the data it receives.
// If it also fetched data or used localStorage, it would mix three jobs, so
// a change to the server or to the storage format would force edits in the
// UI code, and the UI could not be reused or tested without a network or
// browser storage. When main.js passes data in as parameters, each module
// can change on its own and bugs are easier to find.
