import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-8 h-8 text-neon-red fill-current" />
              <span className="font-display text-4xl uppercase tracking-widest text-white">SURGE</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              The ultimate energy fuel for those who refuse to stop. Zero sugar, maximum focus, pure power.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholders */}
              {['IG', 'TW', 'TT', 'YT'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-sm font-bold hover:bg-neon-red hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-white">Shop</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-neon-red transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Merch</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Subscriptions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-white">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-neon-red transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-neon-red transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Surge Energy. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
