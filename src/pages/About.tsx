import { motion } from "motion/react";
import { Target, Heart, Shield } from "lucide-react";
import churchBuilding from "../assets/images/church-building.jpg";
import aboutHero from "../assets/images/about-hero.jpeg";
import prophetJude from "../assets/images/prophet-jude.jpg";
import worshipDirector from "../assets/images/worship-director.jpg";
import youthPastor from "../assets/images/youth-pastor.jpg";
import childrenMinistry from "../assets/images/children-ministry.jpeg";

const staff = [
  {
    name: 'PROPHET JUDE NKATA',
    role: 'Lead Prophet',
    image: prophetJude,
  },
  {
    name: 'Sarah Jenkins',
    role: 'Worship Director',
    image: worshipDirector,
  },
  {
    name: 'Michael Chen',
    role: 'Youth Pastor',
    image: youthPastor,
  },
  {
    name: 'Emily Rodriguez',
    role: "Children's Ministry",
    image: childrenMinistry,
  },
];

export default function About() {
  return (
    <div className="pt-20">
      
      {/* HERO SECTION */}
      <section
        className="relative min-h-[70vh] flex items-center justify-center text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutHero})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              A community of faith growing together since 1995.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* WHO WE ARE */}
          <div className="flex flex-col md:flex-row gap-16 items-center mb-32">
            
            {/* Image */}
            <div className="w-full md:w-1/2">
              <div className="relative h-[500px] w-full">
                <img
                  src={churchBuilding}
                  alt="Church Building"
                  className="rounded-[3rem] shadow-2xl w-full h-full object-cover"
                />
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-church-red rounded-full flex items-center justify-center text-church-blue font-serif font-bold text-center p-4 shadow-xl">
                  Est. 1995
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl font-serif font-bold mb-6">
                Who We Are
              </h2>
              <p className="text-church-blue/70 text-lg mb-6 leading-relaxed">
                THE TRIUMPHANT MINISTRY began with a vision given to PROPHET JUDE NKATA 
                for a ministry deeply rooted in the prophetic word and passionately 
                engaged with transforming lives in Uganda.
              </p>
              <p className="text-church-blue/70 text-lg mb-6 leading-relaxed">
                Over the years, we've grown into a diverse community of believers 
                from all walks of life, united by our love for Jesus and our desire 
                to see His kingdom come in our nation.
              </p>
              <p className="text-church-blue/70 text-lg leading-relaxed">
                Whether you're a lifelong follower of Christ or just beginning 
                to explore faith, there's a place for you here.
              </p>
            </div>
          </div>

          {/* MISSION / VALUES / VISION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
            
            <div className="text-center">
              <div className="w-20 h-20 bg-church-white text-church-red rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Target size={40} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">
                Our Mission
              </h3>
              <p className="text-church-blue/60 leading-relaxed">
                To make disciples of Jesus Christ who love God, love people,
                and serve the world.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-church-white text-church-red rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Shield size={40} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">
                Our Values
              </h3>
              <p className="text-church-blue/60 leading-relaxed">
                Biblical Authority, Authentic Community, Sacrificial Generosity,
                and Intentional Outreach.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-church-white text-church-red rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Heart size={40} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">
                Our Vision
              </h3>
              <p className="text-church-blue/60 leading-relaxed">
                To see our city transformed by the gospel of Jesus Christ,
                one life at a time.
              </p>
            </div>
          </div>

          {/* LEADERSHIP */}
          <div>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">
              Meet Our Leadership
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {staff.map((person) => (
                <div key={person.name} className="group">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-4 shadow-lg">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="text-xl font-serif font-bold">
                    {person.name}
                  </h4>
                  <p className="text-church-red font-medium">
                    {person.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}