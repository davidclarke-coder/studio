import Link from 'next/link';
import { Instagram, Phone } from 'lucide-react';
import { Logo } from '@/components/logo';
import { TikTokIcon } from '@/components/icons';

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="col-span-12 md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground">
              Scale Your Impact with AI-Driven Digital Innovation.
            </p>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h3 className="font-semibold tracking-wider uppercase text-primary">Navigate</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-3">
             <h3 className="font-semibold tracking-wider uppercase text-primary">Contact Us</h3>
            <ul className="mt-4 space-y-2">
                <li className="text-sm text-muted-foreground">info@aihospitality.co.ke</li>
                <li className="text-sm text-muted-foreground">+254 712 345 678</li>
            </ul>
          </div>
           <div className="col-span-12 md:col-span-3">
            <h3 className="font-semibold tracking-wider uppercase text-primary">Follow Us</h3>
            <div className="flex mt-4 space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="w-6 h-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><TikTokIcon className="w-6 h-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Phone className="w-6 h-6" /></Link>
            </div>
          </div>
        </div>
        <div className="pt-8 mt-8 border-t">
          <p className="text-sm text-center text-muted-foreground">
            © {new Date().getFullYear()} AI Hospitality Innovators. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
