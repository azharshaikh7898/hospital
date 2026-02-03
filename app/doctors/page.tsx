import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Doctors | Medicare Hospital",
  description: "Meet our team of experienced and qualified medical professionals",
};

export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Raj Kumar",
      specialty: "General Physician",
      qualification: "MBBS, MD",
      experience: "15 years",
      image: "👨‍⚕️",
      availability: "Mon-Sat",
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      qualification: "MBBS, DM Cardiology",
      experience: "12 years",
      image: "👩‍⚕️",
      availability: "Tue-Sat",
    },
    {
      name: "Dr. Amit Patel",
      specialty: "Orthopedics",
      qualification: "MBBS, MS Orthopedics",
      experience: "18 years",
      image: "👨‍⚕️",
      availability: "Mon, Wed, Fri",
    },
    {
      name: "Dr. Priya Singh",
      specialty: "Pediatrics",
      qualification: "MBBS, MD Pediatrics",
      experience: "10 years",
      image: "👩‍⚕️",
      availability: "Mon-Sat",
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Surgery",
      qualification: "MBBS, MS Surgery",
      experience: "20 years",
      image: "👨‍⚕️",
      availability: "Tue, Thu, Sat",
    },
    {
      name: "Dr. Emma Williams",
      specialty: "Gynecology",
      qualification: "MBBS, DGO",
      experience: "14 years",
      image: "👩‍⚕️",
      availability: "Mon-Fri",
    },
    {
      name: "Dr. Vikram Sharma",
      specialty: "Dentistry",
      qualification: "BDS, MDS",
      experience: "11 years",
      image: "👨‍⚕️",
      availability: "Mon, Wed, Fri, Sat",
    },
    {
      name: "Dr. Lisa Anderson",
      specialty: "Emergency Medicine",
      qualification: "MBBS, DEM",
      experience: "16 years",
      image: "👩‍⚕️",
      availability: "24/7",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-4">Our Expert Doctors</h1>
          <p className="text-lg">
            Highly qualified and experienced medical professionals dedicated to your health
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-r from-blue-400 to-blue-600 p-6 text-center">
                  <div className="text-6xl mb-2">{doctor.image}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-2">
                    {doctor.specialty}
                  </p>
                  <div className="space-y-1 text-sm text-gray-600 mb-4">
                    <p>📜 {doctor.qualification}</p>
                    <p>⏱️ {doctor.experience}</p>
                    <p>📅 {doctor.availability}</p>
                  </div>
                  <button className="w-full btn-secondary">Book Consultation</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Doctors */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Why Choose Our Doctors?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Highly Qualified",
                description: "All doctors are board-certified with advanced qualifications",
              },
              {
                title: "Experienced",
                description: "Average 14 years of experience in their respective fields",
              },
              {
                title: "Patient-Centric",
                description:
                  "Dedicated to providing compassionate and personalized care",
              },
            ].map((item, idx) => (
              <div key={idx} className="card text-center">
                <h3 className="text-xl font-bold mb-2 text-blue-600">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
