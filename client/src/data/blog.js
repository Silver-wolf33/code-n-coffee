// Only posts with published: true are shown. date, readingTime and cover are optional.
// Example:
// { slug: 'my-first-post', published: true, category: 'Learning', title: 'Title',
//   excerpt: 'Short summary.', date: '', readingTime: '', cover: '', body: ['Paragraph one.'] }
export const categories = ['All', 'Programming', 'Software Engineering', 'AI / ML', 'Research', 'Learning Journey'];

export const posts = [];

export const publishedPosts = posts.filter((post) => post.published);
