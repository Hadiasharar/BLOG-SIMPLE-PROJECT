export const posts = [
    {
        id: "1",
        title: "React Router Basics",
        description: "Learn the fundamentals of React Router and how to navigate between pages in a React application.",
        date: "Feb 10, 2026",
        author: "Admin",
        category: "React"
    },
    {
        id: "2",
        title: "URL Params in React Router",
        description: "Understand how to use URL parameters to pass data between routes and create dynamic pages.",
        date: "Feb 15, 2026",
        author: "Admin",
        category: "React Router"
    },
    {
        id: "3",
        title: "Protected Routes Concept",
        description: "Discover how to protect certain routes in your app so only authenticated users can access them.",
        date: "Feb 20, 2026",
        author: "Admin",
        category: "Security"
    },
];

export function getPost(id) {
    return posts.find((p) => p.id === id);
}