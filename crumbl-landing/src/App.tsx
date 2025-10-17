import { useState } from 'react'
import './App.css'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle, Gift, Clock, Star } from 'lucide-react'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="py-6 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-pink-500 tracking-tight">Crumbl</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-block bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              LIMITED TIME OFFER
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Get a <span className="text-pink-500">$100</span> Crumbl Gift Card
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-4">
              Complete a quick survey and a few easy offers
            </p>
            <p className="text-lg text-gray-500 mb-8">
              Enjoy unlimited Crumbl cookies with your reward!
            </p>
          </div>

          {/* CTA Form */}
          {!submitted ? (
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto mb-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-left">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter your email to get started
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full text-base"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-6 text-lg rounded-xl"
                >
                  Claim My $100 Gift Card
                </Button>
              </form>
              <p className="text-xs text-gray-500 mt-4">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto mb-8">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">You're In!</h3>
                <p className="text-gray-600 mb-6">
                  Check your email for next steps to claim your $100 Crumbl gift card.
                </p>
              </div>
            </div>
          )}

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-2 text-yellow-500 mb-2">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
          </div>
          <p className="text-sm text-gray-600">
            <strong>12,847</strong> people claimed their gift card this week
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-500">1</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Sign Up</h4>
              <p className="text-gray-600">
                Enter your email address to create your free account
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-500">2</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Complete Offers</h4>
              <p className="text-gray-600">
                Answer a quick survey and complete a few simple offers
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-500">3</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Get Rewarded</h4>
              <p className="text-gray-600">
                Receive your $100 Crumbl gift card via email
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-pink-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose This Offer?
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Gift className="w-10 h-10 text-pink-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">$100 Value</h4>
              <p className="text-gray-600">
                That's enough for dozens of fresh, delicious Crumbl cookies
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Clock className="w-10 h-10 text-pink-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">Quick & Easy</h4>
              <p className="text-gray-600">
                Complete the requirements in just 10-15 minutes
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <CheckCircle className="w-10 h-10 text-pink-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">No Hidden Fees</h4>
              <p className="text-gray-600">
                100% free to participate - no credit card required
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Star className="w-10 h-10 text-pink-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">Trusted Platform</h4>
              <p className="text-gray-600">
                Thousands of satisfied users have claimed their rewards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready for Your Free Cookies?
          </h3>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands who have already claimed their $100 Crumbl gift card
          </p>
          {!submitted && (
            <Button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-6 px-12 text-lg rounded-xl"
            >
              Get Started Now
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-gray-400 mb-4">
            This is an independent promotional offer and is not affiliated with or endorsed by Crumbl LLC.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            © 2025 All rights reserved
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
