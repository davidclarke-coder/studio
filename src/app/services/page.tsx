import Image from 'next/image';
import { Bot, TrendingUp, CalendarCheck, Layers, BrainCircuit, CheckCircle2 } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const services = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Chatbots & 24/7 Engagement',
    problem: 'High volumes of routine inquiries overwhelm your staff, and leads are lost after hours.',
    solution: 'Our intelligent WhatsApp and webchat agents provide instant, 24/7 responses, resolving up to 80% of routine questions. This frees up your team to focus on high-value interactions and ensures you never miss a potential booking, day or night.',
    image: PlaceHolderImages[1],
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Predictive Analytics & Dynamic Pricing',
    problem: 'You\'re struggling to optimize pricing and anticipate guest needs, leaving revenue on the table.',
    solution: 'Leverage predictive insights to forecast demand, understand guest behavior, and implement demand-aware dynamic pricing. Our models help you maximize RevPAR by up to 17% and transition from reactive service to proactive, personalized guest experiences.',
    image: PlaceHolderImages[2],
  },
  {
    icon: <CalendarCheck className="h-10 w-10 text-primary" />,
    title: 'Direct Booking Boost',
    problem: 'High dependency on costly third-party booking platforms is eating into your profit margins.',
    solution: 'We use AI-powered personalization and sentiment analysis to create offers that convert. By understanding what drives your customers, we help you increase direct bookings by up to 32%, fostering guest loyalty and turning one-off visitors into lifelong patrons.',
    image: PlaceHolderImages[3],
  },
  {
    icon: <Layers className="h-10 w-10 text-primary" />,
    title: 'Integrated Data Ecosystems',
    problem: 'Your customer data is fragmented across different systems (PMS, CRM, POS), making a unified view impossible.',
    solution: 'We break down data silos by connecting your critical systems into a single, seamless data layer. This creates a "golden" customer profile, enabling true personalization at scale and providing a 360-degree view of your operations for smarter decision-making.',
    image: PlaceHolderImages[4],
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Custom AI Agent Development',
    problem: 'Off-the-shelf AI solutions don\'t fit your unique enterprise needs or local compliance requirements.',
    solution: 'For our enterprise clients, we design and build bespoke AI agents tailored to specific business challenges. These solutions offer capabilities like multi-property management and are developed in full compliance with the Kenya AI Strategy, ensuring ethical and effective deployment.',
    image: PlaceHolderImages[5],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <section className="pt-24 pb-16 text-center bg-secondary/50">
        <div className="container px-4 mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-primary">Our Services</h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-foreground/80">
            Driving digital transformation with intelligent, data-driven solutions tailored for growth.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={service.title} className="grid items-center gap-12 lg:grid-cols-2">
                <div className={`relative h-80 rounded-lg overflow-hidden shadow-xl ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                  <Image
                    src={service.image.imageUrl}
                    alt={service.image.description}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    data-ai-hint={service.image.imageHint}
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">{service.icon}
                  <h2 className="text-3xl font-bold tracking-tight">{service.title}</h2>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">The Problem:</h3>
                    <p className="mt-1 text-muted-foreground">{service.problem}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Our Solution:</h3>
                    <p className="mt-1 text-muted-foreground">{service.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-bold">Ready to Elevate Your Business?</h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-primary-foreground/80">
                Our solutions are designed to deliver measurable results and a significant return on investment. Let's find the perfect fit for you.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
                <Link href="/contact">Schedule a Consultation</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
