

const categoryNames = {
  Travel: "旅行",
  Food: "食べ物",
  Gaming: "ゲーム",
  Technology: "IT・技術",
  React: "React",
  JavaScript: "JavaScript",
  "CSS/Design": "デザイン"
};

const defaultPosts = [
  {
    id: 1,
    title: "おいしいラーメン屋",
    category: "Food",
    image: "https://plus.unsplash.com/premium_photo-1694547924505-caf71944b4df?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    date: "2026/10/24",
    excerpt: "東京でおいしいラーメンを食べました。おすすめのお店を紹介します。",
    content: `東京にはたくさんのラーメン屋があります。

私はラーメンが大好きです。新宿でおいしいラーメンを食べました。

スープはとてもおいしくて、めんもよかったです。

みなさんも東京へ来たら、ぜひラーメンを食べてみてください。`,
    tags: ["東京", "ラーメン", "食べ物"],
    likes: 24,
    pinned: true,
    comments: [
      { author: "Kenji", date: "2026/10/25", text: "とてもおいしそうですね！" }
    ]
  },
  {
    id: 2,
    title: "富士山と河口湖へ旅行",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    date: "2026/10/20",
    excerpt: "富士山の近くへ行きました。きれいな景色と旅行の思い出を紹介します。",
    content: `日本にはきれいな場所がたくさんあります。

河口湖から富士山を見ることができます。

秋は木の葉が赤や黄色になります。

自転車に乗ったり、写真を撮ったりして、楽しい時間を過ごせます。`,
    tags: ["旅行", "富士山", "自然"],
    likes: 19,
    pinned: false,
    comments: []
  },
  {
    id: 3,
    title: "私のゲーム用パソコン",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    date: "2026/10/15",
    excerpt: "ゲームを楽しむために、パソコンや机の使い方を紹介します。",
    content: `私はゲームとパソコンが好きです。

大きいモニターと使いやすいキーボードがあると便利です。

机の上をきれいにすると、勉強もゲームもしやすくなります。`,
    tags: ["ゲーム", "パソコン"],
    likes: 31,
    pinned: false,
    comments: []
  },
  {
    id: 4,
    title: "AIとウェブ開発について",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    date: "2026/10/12",
    excerpt: "AIを使うと、プログラミングの勉強や仕事が便利になります。",
    content: `今、AIはとても便利な技術です。

AIを使ってコードを考えたり、問題を見つけたりできます。

でも、自分でプログラミングを理解することも大切です。

私はAIとウェブ開発について、もっと勉強したいです。`,
    tags: ["AI", "IT", "プログラミング"],
    likes: 22,
    pinned: false,
    comments: []
  },
  {
    id: 5,
    title: "React Hooksを勉強しました",
    category: "React",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    date: "2026/10/10",
    excerpt: "React Hooksの基本と使い方について、簡単に説明します。",
    content: `Reactはウェブサイトを作るための便利な技術です。

useStateを使うと、画面のデータを変えることができます。

useEffectは、データが変わったときなどに処理を行うために使います。

毎日少しずつ練習しています。`,
    tags: ["React", "JavaScript", "勉強"],
    likes: 14,
    pinned: false,
    comments: []
  }
];

const POSTS_KEY = "graduation_blog_posts_v2";
const SAVED_KEY = "graduation_blog_saved";

let posts = readStorage(POSTS_KEY, defaultPosts);
let bookmarks = readStorage(SAVED_KEY, []);
let savedOnly = false;
let currentArticleId = null;

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function savePosts() {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

function saveBookmarks() {
  localStorage.setItem(SAVED_KEY, JSON.stringify(bookmarks));
}

function escapeHTML(value) {
  const characters = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value ?? "").replace(/[&<>"']/g, character => characters[character]);
}

function notify(message) {
  const notice = document.getElementById("notice");
  notice.textContent = message;
  notice.style.display = "block";

  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => {
    notice.style.display = "none";
  }, 2500);
}

function showPage(name) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === name);
  });

  document.querySelectorAll(".menu [data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === name);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function changeTheme() {
  const dark = document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent =
    dark ? "☀️ 昼モード" : "🌙 夜モード";
}

function toggleForm() {
  const formBox = document.getElementById("postFormBox");
  formBox.hidden = !formBox.hidden;
}

function updateStats() {
  document.getElementById("totalPosts").textContent = posts.length;
  document.getElementById("totalSaved").textContent = bookmarks.length;
  document.getElementById("totalLikes").textContent =
    posts.reduce((total, post) => total + (post.likes || 0), 0);
}

function postCard(post) {
  const id = Number(post.id);
  const saved = bookmarks.includes(post.id);
  const category = categoryNames[post.category] || post.category;
  const tags = (post.tags || []).map(tag =>
    `<span class="tag">#${escapeHTML(tag)}</span>`
  ).join("");

  return `
    <article class="post">
      <img src="${escapeHTML(post.image)}"
        alt="${escapeHTML(post.title)}"
        onclick="openArticle(${id})">

      <div class="post-content">
        ${post.pinned ? '<span class="badge">📌 おすすめ</span>' : ""}
        <span class="badge">${escapeHTML(category)}</span>
        <small>${escapeHTML(post.date)}</small>
        <h3 onclick="openArticle(${id})">${escapeHTML(post.title)}</h3>
        <p>${escapeHTML(post.excerpt)}</p>
        <div>${tags}</div>

        <div class="post-actions">
          <button class="btn" onclick="openArticle(${id})">読む</button>
          <button class="btn" onclick="toggleBookmark(${id})">
            ${saved ? "🔖 保存中" : "🔖 保存"}
          </button>
          <span>❤️ ${escapeHTML(post.likes || 0)}</span>
          ${id > 5 ? `<button class="btn danger" onclick="deletePost(${id})">削除</button>` : ""}
        </div>
      </div>
    </article>`;
}

function render() {
  updateStats();
  

  const recentPosts = [...posts]
    .sort((first, second) => second.id - first.id)
    .slice(0, 2);

  document.getElementById("recentPosts").innerHTML =
    recentPosts.map(postCard).join("");

  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortSelect").value;

  const filteredPosts = posts.filter(post => {
    const matchesCategory = category === "All" || post.category === category;
    const matchesBookmark = !savedOnly || bookmarks.includes(post.id);
    const searchableText = [post.title, post.excerpt, ...(post.tags || [])]
      .join(" ")
      .toLowerCase();

    return matchesCategory && matchesBookmark && searchableText.includes(search);
  });

  filteredPosts.sort((first, second) => {
    const pinnedOrder = Number(Boolean(second.pinned)) - Number(Boolean(first.pinned));

    if (pinnedOrder) return pinnedOrder;
    if (sort === "oldest") return first.id - second.id;
    if (sort === "likes") return (second.likes || 0) - (first.likes || 0);

    return second.id - first.id;
  });

  document.getElementById("blogPosts").innerHTML = filteredPosts.length
    ? filteredPosts.map(postCard).join("")
    : "<p>記事が見つかりませんでした。</p>";
}

function toggleSaved() {
  savedOnly = !savedOnly;
  document.getElementById("savedBtn").textContent =
    savedOnly ? "🔖 すべての記事を見る" : "🔖 保存した記事だけ";
  render();
}

function toggleBookmark(id) {
  if (bookmarks.includes(id)) {
    bookmarks = bookmarks.filter(bookmark => bookmark !== id);
    notify("保存をやめました。");
  } else {
    bookmarks.push(id);
    notify("記事を保存しました！");
  }

  saveBookmarks();
  render();
}

function deletePost(id) {
  if (!window.confirm("この記事を削除しますか？")) return;

  posts = posts.filter(post => post.id !== id);
  bookmarks = bookmarks.filter(bookmark => bookmark !== id);

  savePosts();
  saveBookmarks();
  render();
  notify("記事を削除しました。");
}

function openArticle(id) {
  const post = posts.find(article => article.id === id);
  if (!post) return;

  currentArticleId = id;
  const category = categoryNames[post.category] || post.category;

  document.getElementById("articleDetails").innerHTML = `
    <h1>${escapeHTML(post.title)}</h1>
    <p>${escapeHTML(post.date)} ・ ${escapeHTML(category)}</p>
    <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}">
    <div class="article-body">${escapeHTML(post.content)}</div>`;

  document.getElementById("modalLikes").textContent = post.likes || 0;
  renderComments(post);
  document.getElementById("articleModal").classList.add("active");
}

function closeArticle() {
  document.getElementById("articleModal").classList.remove("active");
  currentArticleId = null;
}

function likeArticle() {
  const post = posts.find(article => article.id === currentArticleId);
  if (!post) return;

  post.likes = (post.likes || 0) + 1;
  savePosts();
  document.getElementById("modalLikes").textContent = post.likes;
  render();
  notify("いいね！ありがとうございます ❤️");
}

function renderComments(post) {
  const comments = post.comments || [];

  document.getElementById("commentsList").innerHTML = comments.length
    ? comments.map(comment => `
      <div class="comment">
        <strong>${escapeHTML(comment.author)}</strong>
        <small>${escapeHTML(comment.date)}</small>
        <div>${escapeHTML(comment.text)}</div>
      </div>`).join("")
    : "<p>まだコメントがありません。</p>";
}

async function shareArticle() {
  const post = posts.find(article => article.id === currentArticleId);
  if (!post) return;

  if (!navigator.clipboard || !window.isSecureContext) {
    notify("このブラウザではコピーできません。");
    return;
  }

  try {
    await navigator.clipboard.writeText(`${post.title} - ${location.href}`);
    notify("記事の情報をコピーしました！");
  } catch {
    notify("コピーできませんでした。");
  }
}

function backupData() {
  const data = JSON.stringify({ posts, bookmarks }, null, 2);
  const file = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(file);

  const link = document.createElement("a");
  link.href = url;
  link.download = "blog-backup.json";
  link.click();

  URL.revokeObjectURL(url);
  notify("データを保存しました！");
}

document.getElementById("postForm").addEventListener("submit", event => {
  event.preventDefault();

  const title = document.getElementById("postTitle").value.trim();
  const category = document.getElementById("postCategory").value;
  const image = document.getElementById("postImage").value.trim();
  const excerpt = document.getElementById("postExcerpt").value.trim();
  const content = document.getElementById("postContent").value.trim();
  const tags = document.getElementById("postTags").value
    .split(",")
    .map(tag => tag.trim())
    .filter(Boolean);

  if (!title || !excerpt || !content) return;

  posts.unshift({
    id: Date.now(),
    title,
    category,
    image: image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
    date: new Date().toLocaleDateString("ja-JP"),
    excerpt,
    content,
    tags,
    likes: 0,
    pinned: document.getElementById("postPinned").checked,
    comments: []
  });

  savePosts();
  event.currentTarget.reset();
  document.getElementById("wordCounter").textContent = "0文字";
  toggleForm();
  render();
  notify("新しい記事を公開しました！");
});

document.getElementById("commentForm").addEventListener("submit", event => {
  event.preventDefault();

  const post = posts.find(article => article.id === currentArticleId);
  if (!post) return;

  const author = document.getElementById("commentName").value.trim();
  const text = document.getElementById("commentText").value.trim();
  if (!author || !text) return;

  post.comments = post.comments || [];
  post.comments.push({
    author,
    text,
    date: new Date().toLocaleDateString("ja-JP")
  });

  savePosts();
  renderComments(post);
  event.currentTarget.reset();
  notify("コメントを送りました！");
});

document.getElementById("postContent").addEventListener("input", event => {
  document.getElementById("wordCounter").textContent =
    `${event.currentTarget.value.length}文字`;
});

document.getElementById("searchInput").addEventListener("input", render);
document.getElementById("categoryFilter").addEventListener("change", render);
document.getElementById("sortSelect").addEventListener("change", render);

document.getElementById("articleModal").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeArticle();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeArticle();
});

render();