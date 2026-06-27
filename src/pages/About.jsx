import { Target, Eye, Factory } from "lucide-react";
import Seo from "../lib/seo";

export default function About() {
  return (
    <>
      <Seo
        title="About ECTROAUTOS — Emergency Vehicle Equipment Manufacturer"
        description="ECTROAUTOS Pvt. Ltd. (OPC) is a Vazhakulam, Kerala-based manufacturer of emergency vehicle lighting and sound systems, serving ambulance operators, police departments, fire services, and government agencies across India."
        path="/about"
      />

      <section className="bg-charcoal text-paper py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="eyebrow text-amber">About Us</span>
          <h1 className="font-display uppercase text-3xl sm:text-4xl mt-2 tracking-wide">
            Leading Emergency Vehicle Lighting &amp; Warning System Manufacturer in India
          </h1>
        </div>
      </section>

      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 space-y-5 text-charcoal/75 leading-relaxed">
        <p>
          ECTROAUTOS Pvt. Ltd. (OPC) is a professionally managed company based in Vazhakulam,
          Ernakulam, Kerala, specializing in manufacturing and supplying high-performance
          emergency vehicle lighting and sound systems. We provide innovative warning solutions
          designed to improve visibility, communication, and operational safety for emergency
          response vehicles.
        </p>
        <p>
          Our products are engineered using advanced technology and quality-tested components
          to ensure reliable performance in demanding environments. We serve ambulance
          operators, police departments, fire services, government agencies, fleet operators,
          hospitals, and emergency vehicle fabricators throughout India.
        </p>
        <p>
          With a strong commitment to quality, innovation, and customer satisfaction, ECTROAUTOS
          has become a trusted partner for emergency vehicle safety solutions.
        </p>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <Factory className="text-amber-dim" size={26} />
            <h2 className="font-display uppercase text-2xl tracking-wide">Manufacturing Excellence</h2>
          </div>
          <p className="text-charcoal/70 leading-relaxed">
            Every product undergoes rigorous quality testing to ensure dependable performance in
            real-world emergency situations. Our manufacturing processes focus on durability,
            efficiency, safety, and compliance with industry requirements — and we continuously
            invest in research and development to deliver innovative emergency vehicle
            technologies that enhance visibility, communication, and operational effectiveness.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 gap-6">
        <div className="p-8 rounded-lg bg-charcoal text-paper">
          <Target className="text-amber mb-4" size={28} />
          <span className="eyebrow text-amber">Mission</span>
          <p className="mt-3 text-paper/70 leading-relaxed">
            To provide reliable, innovative, and high-quality emergency vehicle lighting and
            sound systems that improve public safety and support emergency response teams
            across India.
          </p>
        </div>
        <div className="p-8 rounded-lg bg-charcoal text-paper">
          <Eye className="text-amber mb-4" size={28} />
          <span className="eyebrow text-amber">Vision</span>
          <p className="mt-3 text-paper/70 leading-relaxed">
            To become India's most trusted manufacturer and supplier of emergency vehicle
            warning and safety solutions through continuous innovation, quality excellence, and
            customer satisfaction.
          </p>
        </div>
      </section>
    </>
  );
}
