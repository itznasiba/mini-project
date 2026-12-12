// js/ui.js
const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

// postsById: { [userId]: [{ id, title }] } for users whose posts are open
export function renderUsers(users, favs, postsById = {}) {
  list.innerHTML = "";
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);

  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id;

    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = ` ${u.name}`;

    const info = document.createElement("span");
    info.textContent = ` - ${u.email} (${u.city})`;

    li.append(btn, name, info);

    const posts = postsById[u.id];
    if (posts) {
      const ul = document.createElement("ul");
      ul.className = "posts";
      for (const p of posts) {
        const item = document.createElement("li");
        item.textContent = p.title;
        ul.append(item);
      }
      li.append(ul);
    }
    list.append(li);
  }
}
