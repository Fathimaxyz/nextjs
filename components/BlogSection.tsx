import Link from 'next/link'; // Assuming you might use Next.js Link for navigation

// Define the props for the BlogpostCard component
interface BlogpostCardProps {
  title: string;
  excerpt: string;
  imageUrl: string;
  slug: string;
}

function BlogpostCard({ title, excerpt, imageUrl, slug }: BlogpostCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl
                transition-all duration-300 overflow-hidden
                border border-transparent hover:border-blue-400
                hover:scale-[1.02] hover:-translate-y-1
                cursor-pointer"> {/* Enhanced hover effects and cursor */}
      <img src={imageUrl} alt={title} className="w-full p-4 h-60 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">{excerpt}</p>
        <Link href={`/blog/${slug}`} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
          Read More &rarr;
        </Link>
      </div>
    </div>
  );
}


// This is the main blog section component to be added to app/page.tsx
export default function BlogSection() {
  // Example blog posts data
  const blogPosts = [
    {
      id: '1',
      title: 'The Future of Web Development',
      excerpt: 'Explore the latest trends and technologies shaping the web development landscape, from AI integration to new frameworks.',
      imageUrl: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      slug: 'future-of-web-development',
    },
    {
      id: '2',
      title: 'Mastering Tailwind CSS for Responsive Design',
      excerpt: 'Learn how to leverage Tailwind CSS to build beautiful, responsive, and maintainable user interfaces with ease.',
      imageUrl: 'https://tailwindcss.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcard.c1caaa0e.jpg&w=3840&q=75',
      slug: 'mastering-tailwind-css',
    },
    {
      id: '3',
      title: 'Optimizing Next.js Performance',
      excerpt: 'Tips and tricks to boost the performance of your Next.js applications, ensuring a fast and smooth user experience.',
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiBOaWO3Z12dHWBqV3jHxVgM90CkZ8y7F2CQ&s',
      slug: 'optimizing-nextjs-performance',
    },
    {
      id: '4',
      title: 'Introduction to Serverless Functions',
      excerpt: 'Understand the basics of serverless architecture and how to deploy your first serverless function.',
      imageUrl: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg',
      slug: 'introduction-to-serverless-functions',
    },
  ];

  return (
    <section id="blog" className="py-16 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
          Our Latest Blog Posts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {blogPosts.map((post) => (
            <BlogpostCard
              key={post.id}
              title={post.title}
              excerpt={post.excerpt}
              imageUrl={post.imageUrl}
              slug={post.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}