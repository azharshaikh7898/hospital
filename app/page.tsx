export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Medicare Hospital & Clinic</h1>
            <p className="text-xl mb-8">
              Providing quality healthcare services to the community
            </p>
            <div className="flex justify-center gap-4">
              <button className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
                Book Appointment
              </button>
              <button className="btn-primary bg-transparent border-2 border-white hover:bg-white hover:text-blue-600">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏥",
                title: "State-of-the-art Facilities",
                desc: "Modern medical equipment and comfortable patient rooms",
              },
              {
                icon: "👨‍⚕️",
                title: "Expert Doctors",
                desc: "Experienced specialists in various medical fields",
              },
              {
                icon: "24",
                title: "24/7 Emergency",
                desc: "Round-the-clock emergency services and support",
              },
            ].map((feature, idx) => (
              <div key={idx} className="card text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "General Consultation",
              "Emergency Services",
              "Surgery & Trauma",
              "Pediatrics",
              "Cardiology",
              "Orthopedics",
              "Maternity & Gynecology",
              "Dental Care",
              "Laboratory Tests",
            ].map((service, idx) => (
              <div key={idx} className="card">
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  {service}
                </h3>
                <p className="text-gray-600">
                  Professional and comprehensive {service.toLowerCase()} services
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book an Appointment?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Schedule your visit with our healthcare professionals today
          </p>
          <button className="btn-primary">Book Now</button>
        </div>
      </section>
    </>
  );
}
