import express from 'express';
import noteRouter from './routes/notes.js';
import mongoose from 'mongoose';

const app = express();

app.use(express.json());
app.use('/notes', noteRouter);

app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Enter the World</title>
    <style>
      :root {
        --bg-main: #08183e;
        --bg-deep: #040f2e;
        --text-cream: #f2f0df;
        --gold: #d6b14e;
        --gold-soft: #b88f2d;
      }

      * {
        box-sizing: border-box;
      }

      html,
      body {
        margin: 0;
        min-height: 100%;
      }

      body {
        display: grid;
        place-items: center;
        background:
          radial-gradient(circle at -8% -10%, rgba(255, 255, 255, 0.05) 0, rgba(255, 255, 255, 0.05) 20rem, transparent 20.1rem),
          radial-gradient(circle at 110% 115%, rgba(255, 255, 255, 0.05) 0, rgba(255, 255, 255, 0.05) 19rem, transparent 19.1rem),
          linear-gradient(180deg, var(--bg-main), var(--bg-deep));
        color: var(--text-cream);
        font-family: Georgia, 'Times New Roman', serif;
      }

      .hero {
        width: min(1200px, 92vw);
        text-align: center;
        padding: 4rem 1rem;
        animation: rise 800ms ease-out both;
      }

      .title {
        margin: 0;
        line-height: 1.2;
        font-weight: 500;
        letter-spacing: 0.02em;
        font-size: clamp(2rem, 6vw, 5.2rem);
      }

      .title + .title {
        margin-top: 0.35em;
      }

      .accent {
        color: var(--gold);
        text-shadow: 0 0 12px rgba(214, 177, 78, 0.22);
      }

      .cta {
        margin-top: 2.4rem;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        gap: 0.9rem;
        border: 2px solid var(--gold);
        border-radius: 999px;
        color: var(--gold);
        text-decoration: none;
        font-size: clamp(1rem, 2vw, 1.6rem);
        padding: 0.8rem 2.2rem;
        position: relative;
        transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
      }

      .btn::before {
        content: '';
        position: absolute;
        inset: 4px;
        border: 1px solid var(--gold-soft);
        border-radius: inherit;
      }

      .btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.25);
        background: rgba(214, 177, 78, 0.06);
      }

      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media (max-width: 640px) {
        .hero {
          padding-top: 2.5rem;
        }
      }
    </style>
  </head>
  <body>
    <main class="hero">
      <h1 class="title">This is not just my <span class="accent">WORD</span>.</h1>
      <h1 class="title">I am sharing my <span class="accent">WORLD</span> with you.</h1>
      <div class="cta">
        <a href="/messages" class="btn">Enter the World <span aria-hidden="true">&rarr;</span></a>
      </div>
    </main>
  </body>
</html>`);
});

app.get('/messages', (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Message Board</title>
    <style>
      :root {
        --bg: #0b1537;
        --panel: #111f48;
        --panel-soft: #172958;
        --text: #f5f4e6;
        --muted: #bfc5da;
        --gold: #d9b04a;
        --danger: #dc5b58;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        font-family: Georgia, 'Times New Roman', serif;
        color: var(--text);
        background:
          radial-gradient(circle at 0% 0%, rgba(255, 255, 255, 0.06) 0, transparent 26%),
          radial-gradient(circle at 100% 100%, rgba(255, 255, 255, 0.06) 0, transparent 24%),
          linear-gradient(180deg, #091330, #060f2a 65%);
        padding: 2rem 1rem 4rem;
      }

      .container {
        width: min(860px, 100%);
        margin: 0 auto;
      }

      h1 {
        margin: 0 0 1rem;
        font-size: clamp(1.9rem, 3.8vw, 3.2rem);
      }

      .panel {
        background: linear-gradient(180deg, var(--panel), var(--panel-soft));
        border: 1px solid rgba(217, 176, 74, 0.25);
        border-radius: 20px;
        padding: 1rem;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.25);
      }

      form {
        display: grid;
        gap: 0.75rem;
      }

      input,
      textarea {
        width: 100%;
        border: 1px solid rgba(245, 244, 230, 0.22);
        border-radius: 12px;
        background: rgba(10, 18, 43, 0.6);
        color: var(--text);
        padding: 0.72rem 0.85rem;
        font: inherit;
      }

      textarea {
        min-height: 110px;
        resize: vertical;
      }

      .action-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }

      .submit {
        border: 1px solid var(--gold);
        background: transparent;
        color: var(--gold);
        border-radius: 999px;
        padding: 0.5rem 1rem;
        font: inherit;
        cursor: pointer;
      }

      .hint {
        color: var(--muted);
        font-size: 0.95rem;
      }

      .list {
        margin-top: 1.2rem;
        display: grid;
        gap: 0.8rem;
      }

      .message {
        background: rgba(7, 15, 35, 0.8);
        border: 1px solid rgba(245, 244, 230, 0.15);
        border-radius: 14px;
        padding: 0.9rem;
        padding-bottom: 2.1rem;
        position: relative;
        animation: pop 260ms ease-out;
      }

      .message-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
      }

      .author {
        color: var(--gold);
      }

      .message h3 {
        margin: 0.35rem 0;
      }

      .message p {
        margin: 0;
        color: #e6e8f1;
      }

      .message-time {
        position: absolute;
        right: 0.9rem;
        bottom: 0.7rem;
        color: var(--muted);
        font-size: 0.86rem;
      }

      .delete {
        border: 1px solid rgba(220, 91, 88, 0.65);
        background: transparent;
        color: var(--danger);
        border-radius: 10px;
        padding: 0.3rem 0.62rem;
        cursor: pointer;
      }

      @keyframes pop {
        from {
          opacity: 0;
          transform: translateY(6px) scale(0.985);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
    </style>
  </head>
  <body>
    <main class="container">
      <h1>Message Board</h1>
      <section class="panel">
        <form id="post-form">
          <input id="author" name="author" placeholder="Author" required />
          <input id="title" name="title" placeholder="Title" required />
          <textarea id="content" name="content" placeholder="Content" required></textarea>
          <div class="action-row">
            <button type="submit" class="submit">Post Message</button>
            <span class="hint">New messages appear below</span>
          </div>
        </form>
      </section>

      <section id="list" class="list" aria-live="polite"></section>
    </main>

    <script>
      const form = document.getElementById('post-form');
      const list = document.getElementById('list');

      const escapeHtml = (value) =>
        String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');

      const formatTimestamp = (value) => {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return 'Unknown time';

        const pad = (n) => String(n).padStart(2, '0');
        return (
          date.getFullYear() +
          ',' +
          pad(date.getMonth() + 1) +
          ',' +
          pad(date.getDate()) +
          ', ' +
          pad(date.getHours()) +
          ':' +
          pad(date.getMinutes()) +
          ':' +
          pad(date.getSeconds())
        );
      };

      async function loadMessages() {
        const response = await fetch('/notes');
        if (!response.ok) {
          list.innerHTML = '<div class="message">Failed to load messages.</div>';
          return;
        }

        const messages = await response.json();

        if (messages.length === 0) {
          list.innerHTML = '<div class="message">No messages yet.</div>';
          return;
        }

        list.innerHTML = messages
          .map(
            (msg) =>
              '<article class="message" data-id="' +
              msg._id +
              '">' +
              '<div class="message-head">' +
              '<strong class="author">' +
              escapeHtml(msg.author) +
              '</strong>' +
              '<button class="delete" data-id="' +
              msg._id +
              '">Delete</button>' +
              '</div>' +
              '<h3>' +
              escapeHtml(msg.title) +
              '</h3>' +
              '<p>' +
              escapeHtml(msg.content) +
              '</p>' +
              '<small class="message-time">' +
              escapeHtml(formatTimestamp(msg.createdAt)) +
              '</small>' +
              '</article>'
          )
          .join('');
      }

      form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const payload = {
          author: form.author.value.trim(),
          title: form.title.value.trim(),
          content: form.content.value.trim(),
        };

        if (!payload.author || !payload.title || !payload.content) {
          return;
        }

        const response = await fetch('/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          alert('Failed to post message.');
          return;
        }

        form.reset();
        await loadMessages();
      });

      list.addEventListener('click', async (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains('delete')) return;

        const { id } = target.dataset;
        if (!id) return;

        const response = await fetch('/notes/' + id, { method: 'DELETE' });
        if (!response.ok) {
          alert('Failed to delete message.');
          return;
        }

        await loadMessages();
      });

      loadMessages();
    </script>
  </body>
</html>`);
});

app.get('/say/:greeting', (req, res) => {
  const { greeting } = req.params;
  res.send(greeting);
});

app.use((err, req, res, next) => {
  res.status(500).json({
    result: 'fail',
    error: err.message,
  });
});

const uri =
  process.env.MONGODB_URI ||
  'mongodb://bogy:A350-800xwb@' +
    'ac-qnyazq1-shard-00-00.a0kd7ga.mongodb.net:27017,' +
    'ac-qnyazq1-shard-00-01.a0kd7ga.mongodb.net:27017,' +
    'ac-qnyazq1-shard-00-02.a0kd7ga.mongodb.net:27017' +
    '/?tls=true&authSource=admin&replicaSet=atlas-r3p3bo-shard-0&retryWrites=true&w=majority&appName=Cluster0';

mongoose
  .connect(uri)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB connection failed:', err));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
