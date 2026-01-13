import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages[6];
  return (
    <div className="bg-background">
      <section className="pt-24 pb-16 text-center bg-secondary/50">
        <div className="container px-4 mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-primary">
            About AI Hospitality Innovators
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-foreground/80">
            We are a team of strategists, engineers, and innovators passionate about using AI to solve real-world business challenges.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-primary">Our Mission</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our mission is to empower businesses in hospitality and beyond to achieve market leadership by bridging the gap between traditional excellence and next-generation AI automation. We believe in transitioning businesses from a state of "digital invisibility" to one of proactive growth and unparalleled guest loyalty.
              </p>
              <h2 className="mt-8 text-3xl font-bold tracking-tight text-primary">Our Vision</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We envision a future where technology and human-centric service coexist seamlessly. By leveraging Generative AI, we aim to create intelligent, responsive, and efficient ecosystems that not only boost revenue but also enhance the human experience for customers and employees alike.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/50 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Our Core Values</h2>
            <p className="mt-4 text-lg text-foreground/70">
              The principles that guide our work and partnerships.
            </p>
          </div>
          <div className="grid max-w-4xl gap-8 mx-auto mt-16 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 text-center bg-card rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-primary">Innovation with Purpose</h3>
              <p className="mt-2 text-sm text-muted-foreground">We build solutions that solve real problems and deliver measurable value.</p>
            </div>
            <div className="p-6 text-center bg-card rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-primary">Strategic Partnership</h3>
              <p className="mt-2 text-sm text-muted-foreground">Your success is our success. We work as an extension of your team.</p>
            </div>
            <div className="p-6 text-center bg-card rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-primary">Ethical & Local Compliance</h3>
              <p className="mt-2 text-sm text-muted-foreground">We are committed to responsible AI and adherence to local regulations like the Kenya AI Strategy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-bold">Join Us on the Forefront of Innovation</h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-primary-foreground/80">
              Let's build the future of your business together.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
                <Link href="/contact">Contact Our Team</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
