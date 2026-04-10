# 🚀 Memora AI

> ⚡ Currently in active development — continuously improving features and performance.

## 🧠 Overview

Memora AI is an AI-powered knowledge platform that converts long-form content into concise, structured summaries and organizes them into a persistent, searchable feed. It also supports audio playback, enabling users to consume information efficiently on the go.

The system is designed with a focus on **performance, usability, and cost-efficiency**, leveraging local transformer models instead of external APIs.

---

## 💡 Key Features

* 🧾 **AI-Powered Summarization**
  Generates concise summaries using **DistilBART (Hugging Face)** for low-latency, cost-free inference.

* 🎧 **Text-to-Speech Integration**
  Converts summaries into audio for hands-free learning.

* 📜 **Persistent Feed System**
  Stores generated summaries in a structured feed for easy revisit and management.

* 🔍 **Optimized Search & Retrieval**

  * Trie-based autocomplete for fast suggestions
  * Inverted index for efficient keyword search
  * LRU caching to optimize repeated access

* ⚡ **Performance-Oriented Design**
  Focused on minimizing latency and improving responsiveness through efficient data handling.

---

## 🏗️ System Architecture

```text
User Input (Text/File)
        ↓
Summarization (DistilBART Model)
        ↓
Storage (MongoDB)
        ↓
Search Layer (Trie + Inverted Index)
        ↓
Feed UI (React)
        ↓
Audio Layer (Text-to-Speech)
```

---

## ⚙️ Tech Stack

**Frontend**

* React.js
* Tailwind CSS
* Framer Motion

**Backend**

* Flask (Python)

**Database**

* MongoDB

**AI/NLP**

* Hugging Face Transformers (DistilBART)

**Other**

* REST APIs
* Text-to-Speech

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Maa8nya/Memora-AI.git
cd memora-ai
```

### 2. Setup Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

---

## 💡 Design Decisions

* Used **DistilBART** instead of API-based models to:

  * Reduce cost (no API usage)
  * Improve latency
  * Enable offline capability

* Implemented **Trie & Inverted Index** to:

  * Improve search efficiency
  * Handle scalable content retrieval

* Used **LRU Cache** to:

  * Optimize repeated summary access
  * Reduce unnecessary recomputation

---

## 🔮 Future Improvements

* User authentication & personalized feeds
* Cloud deployment (AWS/GCP)
* Advanced summarization customization
* Mobile app version

---

## 💬 Inspiration

Built to solve the problem of **information overload**, making knowledge easier to consume, revisit, and retain.

---

## 🧑‍💻 Author

**Maanya S Aithal**

* Portfolio: [https://maanya-portfolio.vercel.app](https://maanya-portfolio.vercel.app)
* GitHub: [https://github.com/Maa8nya](https://github.com/Maa8nya)

---



