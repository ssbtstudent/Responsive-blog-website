let posts = JSON.parse(localStorage.getItem("posts")) || [];
let editIndex = -1;

function renderPosts() {
  const postsContainer = document.getElementById("posts");
  postsContainer.innerHTML = "";
  posts.forEach((post, index) => {
    postsContainer.innerHTML += `
      <div class="post">
        <h3>${post.title} <small>(${post.category})</small></h3>
        <p>${post.content}</p>
        ${post.image ? `<img src="${post.image}" alt="Blog Image" />` : ""}
        <button class="edit" onclick="editPost(${index})">✏️ Edit</button>
        <button class="delete" onclick="deletePost(${index})">🗑️ Delete</button>
      </div>
    `;
  });
}

function addPost() {
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const category = document.getElementById("category").value;
  const imageFile = document.getElementById("imageUpload").files[0];

  if (title && content) {
    if (imageFile) {
      const reader = new FileReader();
      reader.onload = function(e) {
        savePost(title, content, category, e.target.result);
      };
      reader.readAsDataURL(imageFile);
    } else {
      const existingImage = editIndex >= 0 && posts[editIndex] ? posts[editIndex].image : null;
      savePost(title, content, category, existingImage);
    }
  }
}

function savePost(title, content, category, image) {
  if (editIndex === -1) {
    posts.push({ title, content, category, image });
  } else {
    posts[editIndex] = { title, content, category, image };
    editIndex = -1;
    document.getElementById("publishBtn").innerText = "➕ Publish";
  }
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("category").value = "General";
  document.getElementById("imageUpload").value = "";
}

function deletePost(index) {
  posts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

function editPost(index) {
  const post = posts[index];
  document.getElementById("title").value = post.title;
  document.getElementById("content").value = post.content;
  document.getElementById("category").value = post.category;
  document.getElementById("publishBtn").innerText = "✏️ Update";
  editIndex = index;
}

function searchPosts() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = posts.filter(
    post =>
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
  );
  const postsContainer = document.getElementById("posts");
  postsContainer.innerHTML = "";
  filtered.forEach((post, index) => {
    postsContainer.innerHTML += `
      <div class="post">
        <h3>${post.title} <small>(${post.category})</small></h3>
        <p>${post.content}</p>
        ${post.image ? `<img src="${post.image}" alt="Blog Image" />` : ""}
        <button class="edit" onclick="editPost(${index})">✏️ Edit</button>
        <button class="delete" onclick="deletePost(${index})">🗑️ Delete</button>
      </div>
    `;
  });
}

renderPosts();
