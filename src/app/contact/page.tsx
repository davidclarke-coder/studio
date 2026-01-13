import Image from 'next/image';
import { Mail, Phone as PhoneIcon, Instagram } from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TikTokIcon } from '@/components/icons';
import Link from 'next/link';

export default function ContactPage() {
  const contactImage = PlaceHolderImages[8];

  return (
    <div className="bg-background">
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            fill
            className="object-cover"
            data-ai-hint={contactImage.imageHint}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 px-4 mx-auto text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
            Let's Build Together
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-slate-200">
            Have a project in mind or want to learn more about how AI can transform your business? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="grid max-w-4xl gap-8 mx-auto md:grid-cols-2">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <Mail className="w-8 h-8 text-primary" />
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">For general inquiries, partnerships, or project discussions.</p>
                <a href="mailto:info@aihospitality.co.ke" className="mt-2 font-semibold text-primary hover:underline">
                  info@aihospitality.co.ke
                </a>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <PhoneIcon className="w-8 h-8 text-primary" />
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Speak directly with a member of our team during business hours.</p>
                <a href="tel:+254712345678" className="mt-2 font-semibold text-primary hover:underline">
                  +254 712 345 678
                </a>
              </CardContent>
            </Card>
          </div>
          <div className="max-w-4xl mx-auto mt-12 text-center">
            <h2 className="text-2xl font-bold text-primary">Follow Our Journey</h2>
            <p className="mt-2 text-muted-foreground">Stay updated with our latest projects, insights, and innovations.</p>
            <div className="flex justify-center mt-6 space-x-6">
              <Link href="#" className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-primary">
                <Instagram className="w-6 h-6" />
              </Link>
              <Link href="#" className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-primary">
                <TikTokIcon className="w-6 h-6" />
              </Link>
              <Link href="#" className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-primary">
                <PhoneIcon className="w-6 h-6" />
                <span className="sr-only">WhatsApp</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
