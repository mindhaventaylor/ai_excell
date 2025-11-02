import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-24 text-center relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-white to-text-gray bg-clip-text text-transparent">
            Generate Excel Formulas<br />with AI in Seconds
          </h1>
          <p className="text-xl text-text-gray mb-8 max-w-2xl mx-auto">
            Transform your Excel workflow with AI-powered formula generation, VBA automation, and intelligent task assistance.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 text-lg rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium"
            >
              Start Free Trial
            </Link>
            <a
              href="#demo"
              className="px-8 py-3 text-lg rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition font-medium"
            >
              See Demo
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Powerful AI Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card-bg border border-border-gray rounded-xl p-8 hover:border-primary-blue transition">
              <div className="w-16 h-16 mb-6 mx-auto">
                <img 
                  src="/images/formula-icon.png" 
                  alt="Formula Generator" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Formula Generator</h3>
              <p className="text-text-gray text-center">
                Describe what you need in plain English and get the perfect Excel formula instantly. Supports all Excel functions.
              </p>
            </div>
            <div className="bg-card-bg border border-border-gray rounded-xl p-8 hover:border-primary-blue transition">
              <div className="w-16 h-16 mb-6 mx-auto">
                <img 
                  src="/images/vba-icon.jpg" 
                  alt="VBA Code Generator" 
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">VBA Code Generator</h3>
              <p className="text-text-gray text-center">
                Generate VBA macros and scripts automatically. Automate repetitive tasks without writing code.
              </p>
            </div>
            <div className="bg-card-bg border border-border-gray rounded-xl p-8 hover:border-primary-blue transition">
              <div className="w-16 h-16 mb-6 mx-auto">
                <img 
                  src="/images/ai-assistant-icon.png" 
                  alt="Task AI Assistant" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Task AI Assistant</h3>
              <p className="text-text-gray text-center">
                Get intelligent suggestions for optimizing your spreadsheets and automating complex workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-16 bg-card-bg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">See It In Action</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-dark-bg border border-border-gray rounded-xl p-8">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">What do you want to calculate?</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-card-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none"
                    placeholder="e.g., Calculate the sum of column A if column B is greater than 100"
                  />
                </div>
                <button className="w-full md:w-auto px-8 py-3 bg-primary-blue hover:bg-blue-600 rounded-lg transition font-medium">
                  Generate Formula
                </button>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="/images/demo-illustration.jpg" 
                alt="Data Analytics Demo" 
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/automation-illustration.jpg" 
                alt="Automation Workflow" 
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="space-y-8">
              {[1, 2, 3].map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-blue rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {['Describe Your Need', 'AI Generates Solution', 'Copy & Use'][index]}
                    </h3>
                    <p className="text-text-gray">
                      {[
                        'Simply type what you want to accomplish in plain English.',
                        'Our AI instantly creates the perfect formula or code for you.',
                        'Copy the result and paste it directly into your Excel spreadsheet.'
                      ][index]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-card-bg relative">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: "url('/images/pattern-bg.jpg')" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-dark-bg border border-border-gray rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-4">Free</h3>
              <div className="text-4xl font-bold mb-4">
                $0<span className="text-base text-text-gray font-normal">/month</span>
              </div>
              <ul className="space-y-2 mb-8">
                <li className="text-text-gray">✓ 10 formulas per month</li>
                <li className="text-text-gray">✓ Basic support</li>
                <li className="text-text-gray">✓ Formula history</li>
              </ul>
              <Link
                href="/signup"
                className="block w-full text-center px-6 py-3 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-dark-bg border-2 border-primary-blue rounded-xl p-8 relative">
              <div className="absolute -top-3 right-4 bg-primary-blue px-4 py-1 rounded-full text-sm">
                Popular
              </div>
              <h3 className="text-2xl font-semibold mb-4">Pro</h3>
              <div className="text-4xl font-bold mb-4">
                $9<span className="text-base text-text-gray font-normal">/month</span>
              </div>
              <ul className="space-y-2 mb-8">
                <li className="text-text-gray">✓ Unlimited formulas</li>
                <li className="text-text-gray">✓ VBA code generator</li>
                <li className="text-text-gray">✓ Task AI assistant</li>
                <li className="text-text-gray">✓ Priority support</li>
              </ul>
              <Link
                href="/signup"
                className="block w-full text-center px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition"
              >
                Start Free Trial
              </Link>
            </div>

            <div className="bg-dark-bg border border-border-gray rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-4">Enterprise</h3>
              <div className="text-4xl font-bold mb-4">Custom</div>
              <ul className="space-y-2 mb-8">
                <li className="text-text-gray">✓ Everything in Pro</li>
                <li className="text-text-gray">✓ Team collaboration</li>
                <li className="text-text-gray">✓ API access</li>
                <li className="text-text-gray">✓ Dedicated support</li>
              </ul>
              <a
                href="mailto:contact@aiexcelbot.com"
                className="block w-full text-center px-6 py-3 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card-bg border-t border-border-gray py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">AI Excel Bot</h3>
              <p className="text-text-gray text-sm">
                Making Excel easier with AI-powered automation and formula generation.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="/formulas" className="text-text-gray hover:text-primary-blue text-sm">Formula Generator</Link></li>
                <li><Link href="/dashboard" className="text-text-gray hover:text-primary-blue text-sm">Dashboard</Link></li>
                <li><a href="#pricing" className="text-text-gray hover:text-primary-blue text-sm">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="/privacy-policy" className="text-text-gray hover:text-primary-blue text-sm">Privacy Policy</Link></li>
                <li><Link href="/terms-of-use" className="text-text-gray hover:text-primary-blue text-sm">Terms of Use</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="mailto:support@aiexcelbot.com" className="text-text-gray hover:text-primary-blue text-sm">Contact Support</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-border-gray text-text-gray text-sm">
            &copy; 2025 AI Excel Bot. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}
