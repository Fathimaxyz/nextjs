// app/about/page.tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      {/* Hero section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">About Our Blog</h1>
        <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          We're passionate about sharing knowledge and insights about web development, design, and technology.
        </p>
      </div>

      {/* Mission section */}
      <Card className="mb-16">
        <CardHeader>
          <CardTitle className="text-3xl">Our Mission</CardTitle>
          <CardDescription>What drives us to create content</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed mb-6">
            Our mission is to make web development knowledge accessible to everyone, 
            regardless of their background or experience level. We believe that 
            through clear explanations, practical examples, and a focus on modern 
            technologies, we can help developers build better websites and applications.
          </p>
          <p className="text-lg leading-relaxed">
            We cover everything from frontend frameworks like React and Next.js to 
            backend technologies, design principles, and developer productivity tools.
          </p>
        </CardContent>
      </Card>

      
      {/* Author/Team section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Team member 1 */}
          <Card className="hover:shadow-lg transition-all duration-300 hover:border-primary border border-transparent">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarImage src="https://github.com/shadcn.png" alt="Author 1" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <CardTitle>Jane Doe</CardTitle>
              <CardDescription>Founder & Lead Writer</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">
                Frontend developer with 8+ years of experience specializing in React and Next.js.
              </p>
              <div className="flex justify-center gap-2 mt-4 flex-wrap">
                <Badge variant="outline">React</Badge>
                <Badge variant="outline">Next.js</Badge>
                <Badge variant="outline">UI/UX</Badge>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center gap-4">
              <Link href="https://twitter.com/janedoe" target="_blank" className="text-blue-500 hover:text-blue-700">
                Twitter
              </Link>
              <Link href="https://github.com/janedoe" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white">
                GitHub
              </Link>
            </CardFooter>
          </Card>

          {/* Team member 2 */}
          <Card className="hover:shadow-lg transition-all duration-300 hover:border-primary border border-transparent">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarImage src="https://github.com/shadcn.png" alt="Author 2" />
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <CardTitle>John Smith</CardTitle>
              <CardDescription>Senior Developer & Writer</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">
                Full-stack developer passionate about serverless architecture and performance optimization.
              </p>
              <div className="flex justify-center gap-2 mt-4 flex-wrap">
                <Badge variant="outline">Node.js</Badge>
                <Badge variant="outline">AWS</Badge>
                <Badge variant="outline">Performance</Badge>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center gap-4">
              <Link href="https://twitter.com/johnsmith" target="_blank" className="text-blue-500 hover:text-blue-700">
                Twitter
              </Link>
              <Link href="https://github.com/johnsmith" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white">
                GitHub
              </Link>
            </CardFooter>
          </Card>

          {/* Team member 3 */}
          <Card className="hover:shadow-lg transition-all duration-300 hover:border-primary border border-transparent">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarImage src="https://github.com/shadcn.png" alt="Author 3" />
                <AvatarFallback>AP</AvatarFallback>
              </Avatar>
              <CardTitle>Alice Parker</CardTitle>
              <CardDescription>UX Designer & Content Creator</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">
                UX designer with a focus on accessibility and creating delightful user experiences.
              </p>
              <div className="flex justify-center gap-2 mt-4 flex-wrap">
                <Badge variant="outline">Design Systems</Badge>
                <Badge variant="outline">Accessibility</Badge>
                <Badge variant="outline">Figma</Badge>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center gap-4">
              <Link href="https://twitter.com/aliceparker" target="_blank" className="text-blue-500 hover:text-blue-700">
                Twitter
              </Link>
              <Link href="https://github.com/aliceparker" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white">
                GitHub
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Stats/Achievements section */}
      <Card className="mb-16">
        <CardHeader>
          <CardTitle className="text-3xl text-center">Our Impact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4 hover:scale-105 transition-transform duration-300">
              <p className="text-4xl font-bold text-primary">200+</p>
              <p className="text-xl mt-2">Articles Published</p>
            </div>
            <div className="p-4 hover:scale-105 transition-transform duration-300">
              <p className="text-4xl font-bold text-primary">50k+</p>
              <p className="text-xl mt-2">Monthly Readers</p>
            </div>
            <div className="p-4 hover:scale-105 transition-transform duration-300">
              <p className="text-4xl font-bold text-primary">15+</p>
              <p className="text-xl mt-2">Countries Reached</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact/Connect section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl text-center">Connect With Us</CardTitle>
          <CardDescription className="text-center">Have questions or feedback? We'd love to hear from you!</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/contact" className="px-6 py-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300">
              Contact Us
            </Link>
            <Link href="https://twitter.com/ourblog" target="_blank" className="px-6 py-3 rounded-md bg-[#1DA1F2] text-white hover:bg-[#1a91da] transition-colors duration-300">
              Twitter
            </Link>
            <Link href="https://github.com/ourblog" target="_blank" className="px-6 py-3 rounded-md bg-gray-800 text-white hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300">
              GitHub
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}