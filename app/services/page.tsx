import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Medicare Hospital",
  description: "Comprehensive healthcare services including general consultation, surgery, pediatrics and more",
};

export default function Services() {
  const services = [
    {
      title: "General Consultation",
      icon: "👨‍⚕️",
      description:
        "Professional consultation with our experienced general physicians for all health concerns.",
      features: [
        "Health checkups",
        "Medical advice",
        "Prescription services",
        "Health monitoring",
      ],
    },
    {
      title: "Emergency Services",
      icon: "🚑",
      description:
        "24/7 emergency medical services with rapid response team and trauma care.",
      features: [
        "24/7 availability",
        "Trauma care",
        "Ambulance services",
        "ICU facilities",
      ],
    },
    {
      title: "Surgery & Trauma",
      icon: "🏥",
      description: "Advanced surgical procedures with state-of-the-art operating theaters.",
      features: [
        "General surgery",
        "Trauma surgery",
        "Laparoscopic surgery",
        "Emergency operations",
      ],
    },
    {
      title: "Pediatrics",
      icon: "👶",
      description: "Specialized healthcare for infants, children, and adolescents.",
      features: [
        "Child health checkups",
        "Vaccination",
        "Development monitoring",
        "Pediatric care",
      ],
    },
    {
      title: "Cardiology",
      icon: "❤️",
      description: "Heart and cardiovascular disease diagnosis and treatment.",
      features: [
        "ECG & Echocardiography",
        "Stress testing",
        "Cardiac procedures",
        "Heart failure management",
      ],
    },
    {
      title: "Orthopedics",
      icon: "🦴",
      description: "Bone and joint disorders treatment and orthopedic surgery.",
      features: [
        "Fracture treatment",
        "Joint replacement",
        "Sports medicine",
        "Arthroscopic surgery",
      ],
    },
    {
      title: "Maternity & Gynecology",
      icon: "🤰",
      description: "Comprehensive maternity care and gynecological services.",
      features: [
        "Prenatal care",
        "Delivery services",
        "Gynecological surgery",
        "Family planning",
      ],
    },
    {
      title: "Dental Care",
      icon: "😁",
      description: "Comprehensive dental services for oral health.",
      features: [
        "Cleaning & scaling",
        "Root canal",
        "Tooth extraction",
        "Cosmetic dentistry",
      ],
    },
    {
      title: "Laboratory Tests",
      icon: "🔬",
      description: "Advanced diagnostic laboratory services with quick results.",
      features: [
        "Blood tests",
        "Biochemistry",
        "Microbiology",
        "Home sample collection",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg">
            Comprehensive healthcare services tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="card">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-2 text-blue-600">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-12">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Quality Healthcare?</h2>
          <button className="btn-primary">Book Appointment Today</button>
        </div>
      </section>
    </>
  );
}
