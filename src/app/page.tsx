import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-sm border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">Mee</div>
            <div className="hidden md:flex space-x-8 text-sm">
              <a href="#about" className="hover:text-gray-300 transition-colors">About</a>
              <a href="#product" className="hover:text-gray-300 transition-colors">Product</a>
              <a href="#team" className="hover:text-gray-300 transition-colors">Team</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Design, create, and manage
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              multiple AI influencers
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            A one-stop platform for content creators to build, generate, and manage realistic, 
            personalized AI avatars that remain visually consistent over time.
          </p>
          <div className="flex justify-center">
            <a 
              href="https://makemees.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors inline-block"
            >
              Try it out
            </a>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-lg bg-white/5 border border-white/10">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-2xl font-semibold mb-4">Design</h3>
              <p className="text-gray-300">
                Build your avatar using our intuitive design interface. Our proprietary AI algorithms 
                train and store LoRA files for visually consistent avatars.
              </p>
            </div>
            <div className="text-center p-8 rounded-lg bg-white/5 border border-white/10">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="text-2xl font-semibold mb-4">Create</h3>
              <p className="text-gray-300">
                Generate high-fidelity visuals with your avatar using state-of-the-art AI models. 
                Our open-source API connects to leading AI platforms.
              </p>
            </div>
            <div className="text-center p-8 rounded-lg bg-white/5 border border-white/10">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-2xl font-semibold mb-4">Manage</h3>
              <p className="text-gray-300">
                Track performance analytics, manage content calendars, and seamlessly iterate 
                between design and creation modes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Solving Real Problems</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">The Creator Economy Challenge</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">•</span>
                  <span>95% of content creators experience digital harassment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">•</span>
                  <span>36% encounter harassment regularly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">•</span>
                  <span>Physical appearance limitations impact audience reach</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">•</span>
                  <span>Technical complexity of AI avatar creation</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/5 p-8 rounded-lg border border-white/10">
              <h4 className="text-xl font-semibold mb-4">Our Solution</h4>
              <ul className="space-y-3 text-gray-300">
                <li>• Identity protection through AI avatars</li>
                <li>• Multiple online personas</li>
                <li>• Consistent visual identity</li>
                <li>• Simplified technical workflow</li>
                <li>• Seamless iteration and optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Story</h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              We met as students in an entrepreneurship program in Budapest, united by our fascination 
              with the creator economy. Through our own experiences and conversations with content creators, 
              we identified the barriers that prevent many from fully participating in this growing space.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="text-center p-6 rounded-lg bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold mb-2">Ákos</h3>
                <p className="text-gray-300 text-sm">
                  Computer scientist and AI engineer with expertise in photo enhancement algorithms. 
                  Passionate about using AI for identity protection and creative expression.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold mb-2">Jonny</h3>
                <p className="text-gray-300 text-sm">
                  Full-stack developer with experience at Goldman Sachs. Deep understanding of 
                  creator economy challenges and technical implementation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Transform Your Content Creation?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Join the future of AI-powered content creation. Build your digital identity, 
            protect your privacy, and scale your influence.
          </p>
          <a 
            href="https://makemees.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-12 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all inline-block"
          >
            Start Building Your AI Avatar
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">Mee</div>
          <p className="text-gray-400 text-sm">
            Empowering creators with AI-powered identity solutions
          </p>
          <div className="mt-8 text-sm text-gray-500">
            © 2024 Mee. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
