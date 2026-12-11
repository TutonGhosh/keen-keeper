# KeenKeeper 🌿

> Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.

🔗 **Live Demo:** [https://keen-keeper-11-12-2026.vercel.app/](https://keen-keeper-11-12-2026.vercel.app/)

KeenKeeper is a friendship-tracking web app built with **Next.js**. It helps you see which friends you are staying in touch with, which ones need attention, and lets you log calls, texts, and video chats, then review them on a timeline and in an analytics chart.

---

## ✨ Features

- **Home dashboard**: a banner with summary cards (Total Friends, On Track, Need Attention, Interactions This Month) followed by a grid of all your friends.
- **Friend cards**: photo, name, days since last contact, tags, and a colour-coded status badge:
  - 🟢 `On-Track`
  - 🟠 `Almost-Due`
  - 🔴 `Overdue`
- **Friend details page** (`/friends/[friendId]`): bio, tags, status, days since contact, contact goal, next due date, and relationship goal.
- **Quick Check-In**: log a **Call**, **Text**, or **Video** interaction with one click.
- **Timeline** (`/timeline`): a chronological list of every logged interaction with its date and time.
- **Stats** (`/stats`): a pie chart showing the breakdown of Calls, Texts, and Videos.
- **Responsive layout** with a mobile dropdown menu, active-link highlighting in the navbar, and a shared footer.

---

## 🛠️ Tech Stack

| Purpose | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| UI library | [React](https://react.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) + [daisyUI](https://daisyui.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) |
| Font | [Inter](https://fonts.google.com/specimen/Inter) via `next/font/google` |
| State management | React Context API |
| Data | Static JSON file (`public/FriendsData.json`) |

---

## 📁 Project Structure

```
keen-keeper/
├── public/
│   └── FriendsData.json          # Friends data source
├── src/
│   ├── app/
│   │   ├── layout.js             # Root layout (Navbar, Footer, Context provider)
│   │   ├── page.js               # Landing route, renders the Home page
│   │   ├── globals.css           # Tailwind + daisyUI imports
│   │   ├── favicon.ico
│   │   ├── home/
│   │   │   └── page.jsx          # Banner + Friends list
│   │   ├── friends/
│   │   │   └── [friendId]/
│   │   │       └── page.jsx      # Single friend details
│   │   ├── timeline/
│   │   │   └── page.jsx
│   │   └── stats/
│   │       └── page.jsx
│   └── components/
│       ├── banner/Banner.jsx
│       ├── context/FriendsLogContext.jsx
│       ├── footer/Footer.jsx
│       ├── friends/
│       │   ├── Friends.jsx
│       │   ├── FriendCard.jsx
│       │   └── FriendDetails.jsx
│       ├── navbar/Navbar.jsx
│       ├── stats/Stats.jsx
│       └── timeline/Timeline.jsx
├── .gitignore
├── AGENTS.md
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

> The `@/` import alias is used throughout the project (for example `@/components/...`). Make sure it is configured in your `jsconfig.json`.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later (20+ recommended)
- npm, yarn, pnpm, or bun

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <your-project-folder>

# 2. Install dependencies
npm install
```

If any package is missing, install the ones this project uses:

```bash
npm install next react react-dom recharts react-icons
npm install -D tailwindcss @tailwindcss/postcss daisyui
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## 🗂️ Data Format

Friends are loaded from `public/FriendsData.json`. Each entry should look like this:

```json
{
  "id": 1,
  "name": "Friend Name",
  "picture": "/images/friend-1.jpg",
  "days_since_contact": 12,
  "next_due_date": "Jan 15, 2027",
  "tags": ["family", "close"],
  "status": "On-Track",
  "bio": "A short description of this friend.",
  "goal": 30
}
```

| Field | Description |
| --- | --- |
| `id` | Unique number, used in the `/friends/[friendId]` route |
| `name` | Friend's display name |
| `picture` | Image path or URL, rendered with `next/image` |
| `days_since_contact` | Days since you last connected |
| `next_due_date` | When you should reach out next |
| `tags` | At least two tags (the first two are displayed) |
| `status` | One of `On-Track`, `Almost-Due`, `Overdue` |
| `bio` | Short bio shown on the details page |
| `goal` | Contact goal in days |

> **Note:** If `picture` points to an external URL, add that hostname to `images.remotePatterns` in `next.config.mjs`, otherwise `next/image` will refuse to load it.

---

## 🧠 How It Works

1. `FriendsLogContext` wraps the whole app in `layout.js` and keeps a `timelineData` array in React state.
2. On a friend's details page, clicking **Call**, **Text**, or **Video** runs `addTimelineEntry(type, friend)`, which stores the interaction with a timestamp.
3. The **Timeline** page lists the entries, and the **Stats** page counts them by type to draw the pie chart.

### Current limitations

- Timeline and stats data live **in memory only**, so they reset when the page is refreshed.
- The summary numbers in the home banner are currently hard-coded.
- The **Add a Friend**, **Edit**, **Snooze**, **Archive**, and **Delete** buttons are UI placeholders without functionality yet.

---

## 🗺️ Roadmap Ideas

- [ ] Persist interactions with `localStorage` or a database
- [ ] Calculate banner statistics from the real data
- [ ] Make "Add a Friend", "Edit Goal", "Snooze", "Archive", and "Delete" functional
- [ ] Filter and search friends by status or tag
- [ ] Update `days_since_contact` automatically after a check-in

---

## ☁️ Deployment

The easiest way to deploy is with [Vercel](https://vercel.com/new):

1. Push the project to GitHub.
2. Import the repository on Vercel.
3. Click **Deploy**. No environment variables are required.

See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for other options.

---

## 📄 License

This project is for learning and personal use. Add a license of your choice (for example MIT) if you plan to share it publicly.