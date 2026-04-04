import { Home, MapPin, Phone, Mail, Search } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Home className="h-8 w-8 text-[var(--primary)]" />
            <span className="text-xl font-bold text-[var(--foreground)]">
              Palesa Lookout
            </span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#properties" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              Properties
            </a>
            <a href="#about" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              About
            </a>
            <a href="#contact" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              Contact
            </a>
          </nav>
          <button className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity">
            List Property
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-[var(--primary)] px-4 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-[var(--primary-foreground)] md:text-5xl lg:text-6xl text-balance">
            Find Your Dream Home
          </h1>
          <p className="mt-4 text-lg text-[var(--primary-foreground)]/80">
            Discover premium properties with Palesa Lookout. Your trusted partner in real estate.
          </p>
          
          {/* Search Bar */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="text"
                placeholder="Search by location, property type..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] py-3 pl-12 pr-4 text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
            <button className="rounded-lg bg-[var(--accent)] px-6 py-3 font-medium text-[var(--accent-foreground)] hover:opacity-90 transition-opacity">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-[var(--foreground)]">Featured Properties</h2>
          <p className="mt-2 text-[var(--muted-foreground)]">Explore our handpicked selection of premium homes</p>
          
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[var(--secondary)] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-[var(--foreground)]">Why Choose Palesa Lookout?</h2>
              <p className="mt-4 text-[var(--muted-foreground)]">
                With years of experience in the real estate market, we help you find the perfect property that matches your lifestyle and budget.
              </p>
              <ul className="mt-6 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
                      <span className="text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-[var(--foreground)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-[var(--card)] p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-[var(--primary)]">500+</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Properties Sold</p>
              </div>
              <div className="rounded-lg bg-[var(--card)] p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-[var(--primary)]">98%</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Happy Clients</p>
              </div>
              <div className="rounded-lg bg-[var(--card)] p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-[var(--primary)]">15+</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Years Experience</p>
              </div>
              <div className="rounded-lg bg-[var(--card)] p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-[var(--primary)]">50+</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Expert Agents</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-[var(--primary)] p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold text-[var(--primary-foreground)]">Get In Touch</h2>
                <p className="mt-4 text-[var(--primary-foreground)]/80">
                  Ready to find your dream home? Contact us today and let our experts guide you through the process.
                </p>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-[var(--primary-foreground)]">
                    <MapPin className="h-5 w-5" />
                    <span>123 Real Estate Ave, Johannesburg</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--primary-foreground)]">
                    <Phone className="h-5 w-5" />
                    <span>+27 11 123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--primary-foreground)]">
                    <Mail className="h-5 w-5" />
                    <span>info@palesalookout.co.za</span>
                  </div>
                </div>
              </div>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[var(--accent)] py-3 font-medium text-[var(--accent-foreground)] hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="flex items-center justify-center gap-2">
            <Home className="h-6 w-6 text-[var(--primary)]" />
            <span className="font-bold text-[var(--foreground)]">Palesa Lookout</span>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">
            &copy; {new Date().getFullYear()} Palesa Lookout. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function PropertyCard({
  title,
  location,
  price,
  beds,
  baths,
  sqm,
}: {
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqm: number;
}) {
  return (
    <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-[4/3] bg-[var(--muted)]">
        <div className="flex h-full items-center justify-center">
          <Home className="h-16 w-16 text-[var(--muted-foreground)]" />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
          {title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-[var(--muted-foreground)]">
          <MapPin className="h-4 w-4" />
          {location}
        </p>
        <p className="mt-3 text-xl font-bold text-[var(--primary)]">{price}</p>
        <div className="mt-3 flex items-center gap-4 text-sm text-[var(--muted-foreground)]">
          <span>{beds} Beds</span>
          <span>{baths} Baths</span>
          <span>{sqm} m&sup2;</span>
        </div>
      </div>
    </div>
  );
}

const properties = [
  {
    id: 1,
    title: "Modern Family Home",
    location: "Sandton, Johannesburg",
    price: "R 3,500,000",
    beds: 4,
    baths: 3,
    sqm: 280,
  },
  {
    id: 2,
    title: "Cozy Apartment",
    location: "Rosebank, Johannesburg",
    price: "R 1,800,000",
    beds: 2,
    baths: 2,
    sqm: 95,
  },
  {
    id: 3,
    title: "Luxury Villa",
    location: "Hyde Park, Johannesburg",
    price: "R 8,200,000",
    beds: 5,
    baths: 4,
    sqm: 450,
  },
];

const features = [
  "Expert local market knowledge",
  "Personalized property matching",
  "Transparent pricing with no hidden fees",
  "End-to-end support from viewing to signing",
];
