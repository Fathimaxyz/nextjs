// components/LiteratureSection.tsx
import { Button } from "@/components/ui/button"; // Ensure this path is correct for your shadcn Button component

export default function LiteratureSection() {
  return (
    <section className="container mx-auto px-4 py-16 flex flex-col lg:flex-row items-center lg:justify-between gap-12 bg-white dark:bg-gray-950 rounded-lg shadow-xl my-8">
      {/* Text and Button Section */}
      <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Immerse Yourself In The Fascinating World Of Literature
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mx-auto lg:mx-0">
          Discover captivating stories and valuable knowledge in our book catalog. Choose from a variety of genres and authors for inspiration!
        </p>
        <div className="flex justify-center lg:justify-start">
          <Button className="px-6 py-3 text-lg group">
            <span className="gspb-buttonbox-text">Explore Collection</span>
            <span className="gspb-buttonbox-icon ml-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 transition-transform duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1"
                viewBox="0 0 15 15"
                fill="currentColor"
              >
                <path d="M1 15a1 1 0 0 1-.707-1.707L11.586 2H1.52a1 1 0 0 1 0-2h12.483q.202.002.379.075a1 1 0 0 1 .542.543 1 1 0 0 1 .076.38V13.48a1 1 0 1 1-2 0V3.414L1.707 14.707A1 1 0 0 1 1 15"></path>
              </svg>
            </span>
          </Button>
        </div>
      </div>

       
      {/* <div className="w-full lg:w-1/2 mt-12 lg:mt-0 flex justify-center lg:justify-end gap-6 relative">
        <img
          decoding="async"
          src="https://startersites.io/blocksy/book-store/wp-content/uploads/2025/12/book-image-11.webp"
          alt="Book Image 1"
          loading="lazy"
          className="w-full `max-w-37.5` h-auto object-contain shadow-lg rounded-lg -rotate-6 transform hover:rotate-0 hover:scale-105 transition-all duration-300 ease-in-out"
        />
        <img
          decoding="async"
          src="https://startersites.io/blocksy/book-store/wp-content/uploads/2025/12/book-image-31.webp"
          alt="Book Image 2"
          loading="lazy"
          className="w-full max-w-37.5 h-auto object-contain shadow-lg rounded-lg rotate-3 transform hover:rotate-0 hover:scale-105 transition-all duration-300 ease-in-out"
        />
      </div>  */}
    </section>
  );
}