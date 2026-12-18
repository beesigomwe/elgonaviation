// All site copy lives here so it can be edited in one place.
// Source: Elgon Aviation Services Limited company profile (v2).

import fleet from '../assets/images/fleet.jpg'
import hangar from '../assets/images/hangar.jpg'
import engineOpen from '../assets/images/engine-open.jpg'
import cockpit from '../assets/images/cockpit.jpg'
import spareParts from '../assets/images/spare-parts.jpg'
import recovery from '../assets/images/recovery.jpg'
import machining from '../assets/images/machining.jpg'
import machineShop from '../assets/images/machine-shop.jpg'
import lab from '../assets/images/lab.jpg'
import chemLab from '../assets/images/chem-lab.jpg'
import electroplating from '../assets/images/electroplating.jpg'
import caravanGround from '../assets/images/caravan-ground.jpg'
import caravanFlight from '../assets/images/caravan-flight.jpg'
import beyond from '../assets/images/beyond.jpg'

export const images = {
  fleet,
  hangar,
  engineOpen,
  cockpit,
  spareParts,
  recovery,
  machining,
  machineShop,
  lab,
  chemLab,
  electroplating,
  caravanGround,
  caravanFlight,
  beyond,
}

export const company = {
  name: 'Elgon Aviation Services Limited',
  shortName: 'Elgon Aviation',
  tagline: 'Precision aviation support engineered for the modern sky.',
  phone: '+256 776 318720',
  phoneHref: 'tel:+256776318720',
  email: 'info@elgonaviation.com',
  addressLines: ['Eagle Air Hangar, Old Airport', 'Entebbe, Uganda'],
  mapQuery: 'Old Airport Entebbe Uganda',
}

export const about = {
  intro:
    'Elgon Aviation Services keeps its clients in the aviation industry moving safely, efficiently, and with uncompromising reliability. Founded on a commitment to operational excellence, we serve as a single-source strategic partner for commercial airlines, private operators, and defense sector clients.',
  body: [
    'Our core expertise lies in comprehensive aircraft maintenance, repair, and overhaul (MRO) services, delivered by certified engineers who adhere to the strictest international safety standards. To ensure minimal downtime and keep your fleet airborne, we maintain an extensive, agile supply chain network delivering factory-grade, certified aircraft parts on demand.',
    'Beyond hands-on maintenance, our specialized aviation consultancy team brings decades of regulatory, operational, and financial insight to help operators optimize fleet management, ensure compliance, and streamline capital investments. Paired with our fleet monitoring systems, we provide real-time diagnostic tracking and predictive maintenance analytics to catch potential issues long before they impact your schedule.',
    "At Elgon Aviation, we don't just service aircraft — we optimize operations, mitigate risk, and elevate your profitability. Partner with us to elevate your fleet's potential and experience precision aviation support engineered for the modern sky.",
  ],
  vision:
    'To set the global benchmark for airworthiness and technical excellence, keeping fleets flying safely and seamlessly.',
  mission:
    'To deliver uncompromising aircraft maintenance and aviation support through precision engineering, rigorous safety standards, and relentless technical innovation, empowering our partners through superior fleet serviceability.',
}

export const values = [
  {
    title: 'Uncompromising Safety',
    text: 'We place safety at the absolute center of every decision, procedure, and action, ensuring strict adherence to regulatory standards and zero tolerance for defects.',
  },
  {
    title: 'Precision Engineering',
    text: 'We perform every maintenance task with meticulous attention to detail and expert craftsmanship, holding ourselves to the highest standards of technical accuracy and airworthiness.',
  },
  {
    title: 'Relentless Innovation',
    text: 'We actively adopt modern diagnostic tools, advanced servicing methodologies, and proactive solutions to continuously elevate our capabilities and lead the MRO industry forward.',
  },
  {
    title: 'Operational Reliability',
    text: 'We respect the critical nature of flight schedules, delivering efficient, high-quality turnarounds to maximize fleet readiness and eliminate unnecessary downtime.',
  },
  {
    title: 'Integrity & Accountability',
    text: 'We operate with complete transparency and personal responsibility in every inspection and repair, earning the total trust and confidence of our aviation partners.',
  },
]

export const services = [
  {
    id: 'maintenance',
    icon: 'wrench',
    title: 'Aircraft Maintenance',
    summary:
      'Line, base and unscheduled maintenance with specialist expertise on the Cessna Caravan 208 series and PT6 series engines.',
    image: hangar,
    intro:
      'We deliver comprehensive airworthiness management and technical support designed to maximize fleet reliability, preserve asset value, and guarantee full regulatory compliance, with particular expertise on the Cessna Caravan 208 series and PT6 series engines.',
    points: [
      {
        title: 'Line Maintenance',
        text: 'Rapid-response on-field services, routine pre-flight inspections, minor repairs, and turnaround troubleshooting executed directly on the apron to minimize ground time and prevent operational delays.',
      },
      {
        title: 'Base Maintenance',
        text: 'Heavy structural checks, complex system overhauls, and structural modifications performed within high-capacity hangar facilities by our certified technicians.',
      },
      {
        title: 'Unscheduled Maintenance Management',
        text: '24/7 AOG (Aircraft on Ground) support and rapid mobilization teams ready to resolve unexpected mechanical failures, bird strike damage, and pilot-reported defects immediately.',
      },
      {
        title: 'Engine & Propeller Inspection Program',
        text: 'Advanced non-destructive testing (NDT), specialized borescope evaluations, and precision dynamic balancing to protect critical propulsion components from stress and wear.',
      },
    ],
  },
  {
    id: 'tracking',
    icon: 'radar',
    title: 'Aircraft Maintenance Tracking Systems',
    summary:
      'Digital airworthiness control of flight hours, cycles and life-limited parts, keeping you audit-ready.',
    image: cockpit,
    intro:
      'Fully integrated digital monitoring utilizing industry-leading tracking platforms to manage flight hours, operational cycles, and Life-Limited Parts (LLPs), ensuring complete regulatory audit readiness.',
    points: [
      {
        title: 'Flight hours & cycles',
        text: 'Continuous tracking of utilization so inspections and component changes are planned, not reactive.',
      },
      {
        title: 'Life-Limited Parts (LLPs)',
        text: 'Accurate records of every life-limited component to protect airworthiness and asset value.',
      },
      {
        title: 'Predictive maintenance analytics',
        text: 'Real-time diagnostic tracking that catches potential issues long before they impact your schedule.',
      },
    ],
  },
  {
    id: 'consultancy',
    icon: 'shield',
    title: 'Consultancy (Quality & Safety)',
    summary:
      'Quality, safety and maintenance documentation aligned with national CAA regulations and ICAO standards.',
    image: engineOpen,
    intro:
      'We provide specialized aviation consultancy focused on elevating operational integrity, regulatory compliance, and high safety standards. Our core expertise lies in designing robust operational frameworks and tailored technical documentation that align with national civil aviation authority regulations and ICAO standards.',
    points: [
      {
        title: 'Quality & safety manuals',
        text: 'Comprehensive Quality Management Manuals, Safety Management Manuals (SMM), and Maintenance Organisation Procedures Manuals (MOPM).',
      },
      {
        title: 'Operations documentation',
        text: 'Clear, fully compliant Operations Manuals (OM Parts A to D) and workshop standard operating procedures that streamline audit readiness and build a proactive safety culture.',
      },
      {
        title: 'Aircraft Maintenance Programs (AMP)',
        text: 'Customized, data-driven programs tailored to specific fleet types, OEM recommendations, and operational utilization rates.',
      },
    ],
  },
  {
    id: 'brokerage',
    icon: 'handshake',
    title: 'Aviation Brokerage & Liaison',
    summary:
      'Aircraft acquisitions, sales and wet/dry leasing, plus liaison with CAAs, airports and MROs.',
    image: caravanGround,
    intro:
      'We serve as trusted advisors in aviation brokerage and strategic liaison, bridging the gap between aircraft owners, operators, regulatory bodies, and industry partners. By combining deep operational insight with an established global network, we streamline high-value transactions and simplify complex regulatory landscapes.',
    points: [
      {
        title: 'Acquisitions, sales & leasing',
        text: 'End-to-end management of aircraft acquisitions, sales, and charter leasing (wet/dry) tailored to your financial and operational mandates.',
      },
      {
        title: 'Regulatory liaison',
        text: 'We interface directly with Civil Aviation Authorities, airport operators, and MRO facilities to secure permits, airworthiness approvals, and operational clearances.',
      },
      {
        title: 'Deal execution',
        text: 'Market analysis, contract negotiation, and stakeholder management that safeguard your assets and deliver maximum value across every asset lifecycle.',
      },
    ],
  },
  {
    id: 'spares',
    icon: 'box',
    title: 'Spare Parts Supply',
    summary:
      'Certified parts and rotables with full OEM traceability and FAA 8130-3 / EASA Form 1 release.',
    image: spareParts,
    intro:
      'We deliver factory-direct, fully certified aircraft parts and rotables engineered to eliminate operational downtime for commercial fleets, defense operators, and general aviation worldwide.',
    points: [
      {
        title: 'Full traceability',
        text: 'Full OEM traceability and dual-release certifications (FAA Form 8130-3 / EASA Form 1).',
      },
      {
        title: 'Extensive inventory',
        text: 'Avionics, flight controls, powerplant accessories, structural airframe hardware, and everyday consumables.',
      },
      {
        title: 'Flexible supply',
        text: 'Outright purchases, exchange programs, or immediate dispatch through our 24/7/365 global AOG emergency hotline.',
      },
    ],
  },
  {
    id: 'recovery',
    icon: 'crane',
    title: 'Aircraft Recovery',
    summary:
      'Rapid recovery of crashed, stranded or abandoned aircraft, with logistics and legal compliance handled.',
    image: recovery,
    intro:
      'When an aircraft is compromised, every hour counts. Our expert team and specialized equipment handle the full spectrum of recovery scenarios, minimizing downtime, mitigating further damage, and protecting your high-value assets.',
    points: [
      {
        title: 'Accident & crash site clearance',
        text: 'Clearing complex crash sites and salvaging wrecked airframe assets safely and efficiently.',
      },
      {
        title: 'Technically grounded aircraft',
        text: 'Safe extraction of aircraft stranded by critical mechanical failures.',
      },
      {
        title: 'Abandoned airframes',
        text: 'Complete removal, logistics, and legal compliance for long-term abandoned airframes, turning ongoing liabilities into resolutions.',
      },
    ],
  },
]

export const industrial = [
  {
    id: 'workshop',
    title: 'Mechanical Workshop & Machine Shop',
    image: machineShop,
    intro:
      'End-to-end manufacturing for the aerospace and aviation sectors, specializing in custom aircraft jigs, ground support equipment (GSE), and engineered rubber components. Built for strict dimensional accuracy and durability, we support both prototype development and full-scale production runs.',
    groups: [
      {
        title: 'Precision machining & tooling',
        items: [
          'CNC and NC machines handling complex geometries, tight tolerances and aerospace-grade alloys',
          'Multi-axis milling, turning, boring and fabrication',
          'Aircraft jigs & fixtures to align, support and secure airframe structures',
          'Ground support equipment: maintenance stands, handling fixtures, tow bars and service hardware',
        ],
      },
      {
        title: 'Heat treatment & rubber manufacturing',
        items: [
          'Controlled in-house heat treatment of metals for hardness, tensile strength and stress relief',
          'Custom molded and extruded elastomer parts resistant to extreme temperatures, fuels and weathering',
          'O-rings, gaskets, seals, vibration mounts, bumpers and protective boots',
        ],
      },
    ],
    note: 'By uniting machining, tooling, GSE fabrication, heat treatment and rubber manufacturing under one roof, we reduce lead times and enforce strict quality control from raw materials to finished assemblies.',
  },
  {
    id: 'metrology',
    title: 'Metrology Laboratory',
    image: lab,
    intro:
      'Accredited, traceable calibration services that keep your instruments accurate, your operations compliant, and your production running. Our laboratory supports quality assurance across manufacturing, aerospace, automotive, energy, and healthcare.',
    groups: [
      {
        title: 'Calibration capabilities',
        items: [
          'Torque & force: torque wrenches, screwdrivers, transducers, load cells, force gauges and testing machines',
          'Mass & weight: analytical balances, industrial scales and test weights (OIML / ASTM classes)',
          'Electrical: multimeters, clamp meters, oscilloscopes, power supplies, process calibrators and insulation testers',
          'Pressure: digital and analog gauges, transmitters, transducers, manometers and relief valves',
          'Dimensional: calipers, micrometers, height gauges, gauge blocks, pin/thread gauges and surface plates',
          'Hardness: Rockwell, Brinell, Vickers and Shore durometer testers and reference blocks',
        ],
      },
    ],
  },
  {
    id: 'laboratory',
    title: 'Chemical & Physical Laboratory',
    image: chemLab,
    intro:
      'Our laboratory tests aviation petroleum products (fuels and oils), performs water and inorganic analysis, and tests rubber and metal products.',
    groups: [
      {
        title: 'Fuel tests',
        items: ['Density', 'Flash point', 'Freezing point', 'Water content', 'Cleanliness class (particulate contamination)'],
      },
      {
        title: 'Oil tests',
        items: [
          'Density',
          'Flash point',
          'Cleanliness class (particulate contamination)',
          'Pour point',
          'Viscosity index',
          'Kinematic viscosity',
          'Dynamic viscosity',
        ],
      },
      {
        title: 'Rubber tests',
        items: [
          'Shore A hardness',
          'Ash content',
          'Compression set at high and low temperature',
          'Tensile strength and elongation (max 50 N/m²)',
        ],
      },
      {
        title: 'Metal tests',
        items: ['HRC and HRB hardness'],
      },
    ],
  },
  {
    id: 'electroplating',
    title: 'Electroplating',
    image: electroplating,
    intro:
      'Our electroplating plant offers a comprehensive range of surface treatment and plating processes to enhance durability and corrosion resistance, tailored for military and aviation applications.',
    groups: [
      {
        title: 'Processes',
        items: [
          'Cadmium ammonium chloride plating for high-strength and spring steel parts',
          'Cadmium cyanide plating for parts used in seawater, tropical climates and up to 250 °C',
          'Zinc plating for steel components in fuel and atmospheric conditions',
          'Oxide phosphating for high-strength aviation steels',
          'Hard chrome plating for wear resistance and restoring repair dimensions',
          'Stainless steel passivation for martensitic and martensitic-ferritic steels',
          'Copper plating for conductive layers and anti-stick; tin plating for soldering',
          'Anodizing with chromating for aluminum and titanium alloys; chemical oxidation of aluminum',
        ],
      },
    ],
    note: 'Maximum workpiece size 1400 × 400 × 700 mm (500 × 400 × 600 mm for copper and tin plating). Applicable to steels, cast irons, copper alloys and aluminum alloys.',
  },
]
