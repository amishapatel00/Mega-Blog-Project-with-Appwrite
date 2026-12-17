# Mega Blog – Blogging Platform

A modern blogging application built with **React.js and Appwrite**, where users can create, publish, edit, and manage their blog posts.

## 🌐 Live Demo

[View Mega Blog]
(https://mega-blog-project-with-appwrite-01.vercel.app/)

## ✨ Features

- **User Authentication:** Sign up and log in securely using Appwrite.
- **Create Posts:** Write and publish blog posts.
- **Edit Posts:** Update existing blog content.
- **Delete Posts:** Remove posts when no longer needed.
- **Image Upload:** Upload and display featured images using Appwrite Storage.
- **View Published Posts:** Browse available blog posts.
- **Protected Routes:** Restrict access to authenticated users.
- **Responsive UI:** Clean interface built with Tailwind CSS.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Appwrite | Authentication, Database & Storage |
| Redux Toolkit | State management |
| React Router DOM | Routing and navigation |
| React Hook Form | Form handling |
| Tailwind CSS | Styling |
| Vercel | Deployment |

## 📸 Project Screenshots

Add your project screenshots here.

```text
public/
└── screenshots/
    ├── home.png
    ├── login.png
    └── post-detail.png
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd Mega-Blog
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
VITE_APPWRITE_URL=your_appwrite_endpoint
VITE_APPWRITE_PEOJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

Replace the values with your Appwrite project credentials. Keep the variable names consistent with your configuration file.

**5. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## ☁️ Deployment

The application is deployed using **Vercel**.

- Push your project to GitHub.
- Import the repository into Vercel.
- Add the required environment variables.
- Deploy the application.
- Add your deployed hostname to Appwrite's Apps section.

## 🎯 Learning Outcomes

Through this project, I gained practical experience with:

- Building reusable React components.
- Managing application state using Redux Toolkit.
- Integrating Appwrite backend services.
- Implementing authentication and protected routes.
- Handling forms and file uploads.
- Deploying a React application using Vercel.

## 👩‍💻 Author

**Amisha Patel**

GitHub: [Your GitHub Profile](https://github.com/)

---

*Built with React.js and Appwrite.*
