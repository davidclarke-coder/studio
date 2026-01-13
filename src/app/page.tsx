import {
  Bot,
  TrendingUp,
  CalendarCheck,
  Award,
  Rocket,
  ShieldCheck,
  Layers,
  Target,
  CheckCircle2,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Chatbots',
    description: 'Resolve 80% of inquiries instantly with intelligent WhatsApp & webchat agents, converting leads 24/7.',
    image: PlaceHolderImages[1],
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Predictive Analytics',
    description: 'Anticipate guest needs and optimize pricing with demand-aware algorithms to maximize your revenue.',
    image: PlaceHolderImages[2],
  },
  {
    icon: <CalendarCheck className="h-8 w-8 text-primary" />,
    title: 'Direct Booking Boost',
    description: 'Turn visitors into lifelong customers with AI-powered personalization, increasing direct bookings by up to 32%.',
    image: PlaceHolderImages[3],
  },
];

const whyChooseUsItems = [
  {
    icon: <Award className="h-10 w-10 text-accent" />,
    title: 'Niche-Focused Expertise',
    description: 'Custom solutions for high-growth sectors like Hospitality, FinTech, and Healthcare.',
  },
  {
    icon: <Rocket className="h-10 w-10 text-accent" />,
    title: 'Rapid Deployment',
    description: 'From prototype to product launch, we accelerate your time-to-market to keep you ahead.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: 'Local Strategy & Compliance',
    description: 'AI frameworks aligned with the Kenya AI Strategy and local data protection laws.',
  },
  {
    icon: <Layers className="h-10 w-10 text-accent" />,
    title: 'Integrated Ecosystems',
    description: 'We unify your PMS, CRM, and POS into a seamless data layer for a golden customer profile.',
  },
  {
    icon: <Target className="h-10 w-10 text-accent" />,
    title: 'Quantifiable ROI',
    description: 'Strategies benchmarked to deliver up to a 73% increase in revenue per recipient.',
  },
];

const pricingTiers = [
  {
    name: 'Pilot Tier',
    price: '$15,000 - $25,000',
    focus: 'Low-cost AI Pilots',
    features: [
      'Branded WhatsApp AI Chatbot',
      '24/7 Bookings & FAQ Handling',
      'Basic PMS/Payment Integration',
      'Monthly Performance Report',
    ],
    cta: 'Start with a Pilot',
  },
  {
    name: 'Growth Tier',
    price: '$50,000 - $80,000',
    focus: 'Integrated Digital Suite',
    features: [
      'Everything in Pilot, plus:',
      'Full CRM/PMS/POS Integration',
      'Automated Service Recovery',
      'Demand-Aware Pricing Algorithms',
      'Sentiment Analysis Dashboard',
    ],
    cta: 'Accelerate Growth',
    popular: true,
  },
  {
    name: 'Enterprise Tier',
    price: '$100,000+',
    focus: 'Full Digital Transformation',
    features: [
      'Everything in Growth, plus:',
      'Custom AI Agent Development',
      'Multi-Property Cloud Management',
      'Full Kenya AI Strategy Compliance',
      'Dedicated Technical Account Manager',
    ],
    cta: 'Request a Demo',
  },
];


export default function Home() {
  const heroImage = PlaceHolderImages[0];
  return (
    <div className="flex flex-col">
      <section className="relative w-full pt-20 pb-24 lg:pt-32 lg:pb-40 bg-secondary/50 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        </div>
        <div className="container relative z-10 px-4 mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight scroll-m-20 lg:text-6xl text-primary">
              Scale Your Impact with AI-Driven Digital Innovation
            </h1>
            <p className="mt-6 text-lg text-foreground/80 sm:text-xl">
              We bridge the gap between traditional excellence and next-gen automation to boost your revenue and guest loyalty.
            </p>
            <div className="mt-8 flex gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
             <Card className="bg-card/80 backdrop-blur-sm border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                        <CalendarCheck className="w-6 h-6 text-accent" /> Boost Direct Bookings by 32%
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Leverage AI-powered personalization to turn one-off visitors into lifelong customers.</p>
                </CardContent>
             </Card>
             <Card className="bg-card/80 backdrop-blur-sm border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                        <Bot className="w-6 h-6 text-accent" /> 24/7 Automated Engagement
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Resolve 80% of customer inquiries instantly via intelligent WhatsApp and webchat agents.</p>
                </CardContent>
             </Card>
             <Card className="bg-card/80 backdrop-blur-sm border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                        <TrendingUp className="w-6 h-6 text-accent" /> Data-Driven Revenue Growth
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Maximize your RevPAR by up to 17% using predictive analytics and dynamic pricing.</p>
                </CardContent>
             </Card>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-32">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Next-Generation Solutions for Modern Business
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              We deliver tangible results by combining deep industry knowledge with cutting-edge AI technology.
            </p>
          </div>
          <div className="grid gap-8 mt-16 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {service.icon}
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-lg text-primary">
              <Link href="/services">Explore All Services &rarr;</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="why-us" className="py-20 lg:py-32 bg-secondary/50">
        <div className="container px-4 mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Why AI-Powered Marketing is Best for Your Business
              </h2>
              <p className="mt-4 text-lg text-foreground/70">
                In today's digital landscape, our agency leverages Generative AI to bridge the gap between "digital invisibility" and market leadership. We transition your business from reactive service to proactive growth.
              </p>
              <div className="mt-8 space-y-6">
                {whyChooseUsItems.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                <Image
                    src={PlaceHolderImages[7].imageUrl}
                    alt={PlaceHolderImages[7].description}
                    fill
                    className="object-cover"
                    data-ai-hint={PlaceHolderImages[7].imageHint}
                />
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 lg:py-32">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Investment Tiers for Every Business Stage
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              A tiered investment structure to align with your business maturity and goals.
            </p>
          </div>
          <div className="grid max-w-5xl gap-8 mx-auto mt-16 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className={`flex flex-col ${tier.popular ? 'border-primary shadow-2xl' : ''}`}>
                <CardHeader className="pb-4">
                  {tier.popular && <div className="text-sm font-bold text-center text-accent">MOST POPULAR</div>}
                  <CardTitle className="text-center text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-center">
                    <span className="text-3xl font-bold text-primary">{tier.price}</span>
                    <p className="text-sm font-medium">{tier.focus}</p>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <ul className="flex-grow space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-1 text-green-500 shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full mt-8" variant={tier.popular ? 'default' : 'outline'}>
                    <Link href="/contact">{tier.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-bold">Ready to Scale Your Impact?</h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-primary-foreground/80">
                Let's discuss how AI-driven innovation can transform your business. Schedule a free consultation with our experts today.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
                <Link href="/contact">Let's Build Together</Link>
            </Button>
        </div>
      </section>

    </div>
  );
}
