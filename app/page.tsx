import BlogSection from '../components/BlogSection'; // Import the new BlogSection component
import LiteratureSection from '../components/LiteratureSection'; // Import the new LiteratureSection component
export default function Home() {
  return (
    <div>
      <main> 
        {/* Content below the Navbar usually goes inside a <main> tag for semantic structure */}
        <section className="container px-4 py-10 mx-auto lg:h-128 lg:space-x-8 lg:flex lg:items-center">
        <div className="w-full text-center lg:text-left lg:w-1/2 lg:-mt-8">
          <h1 className="text-3xl leading-snug text-gray-800 dark:text-gray-200 md:text-4xl">XYZ
            
          </h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            Open source Tailwind UI components and templates to <br className="hidden lg:block" /> bootstrap your new apps, projects or landing sites!
          </p>
          <div className="mt-6 bg-transparent border rounded-lg dark:border-gray-700 lg:w-2/3 focus-within:border-primary focus-within:ring focus-within:ring-primary dark:focus-within:border-primary focus-within:ring-opacity-20">
            <form action="https://www.creative-tim.com/twcomponents/search" className="flex flex-wrap justify-between md:flex-row">
             
            </form>
          </div>
        </div>
        <div className="w-full mt-4 lg:mt-0 lg:w-1/2">
          <img src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg" alt="tailwind css components" className="w-full h-full max-w-md mx-auto" />
        </div>
      </section>
        <LiteratureSection /> {/* This is your new literature section */}
        <BlogSection /> {/* This is your responsive blog section */}
      </main>
      {/* Footer component */}
      <footer className="w-full bg-gray-800 text-white p-4 text-center mt-8">
        <div className="container mx-auto">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} My App. All rights reserved.
          </p>
          <p className="text-xs mt-1">
            Built with <span className="text-red-500">&hearts;</span> using Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
