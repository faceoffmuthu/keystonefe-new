import { Mail, MapPin, Phone } from 'lucide-react';
import { mechanical1, mechanical2,cablemanagement1, cablemanagement2,controlpanel1,controlpanel2,electricalcomponents1,electricalcomponents2,enclosurecabinet1,enclosurecabinet2,oemcustom1,oemcustom2,powersupply1,powersupply2,sensorsfield1,sensorsfield2 } from '../assets/images';

export const getServicePath = (slug) => `/service/${slug}`

export const services = [
  'Industrial Automation',
  'Control Panel Design & Assembly',
  'Cable Management & Accessories',
  'Sensors & Field Devices Integration',
  'Power Supply & Energy Management',
  'Enclosure & Cabinet Solutions',
  'Electrical Components Supply',
  'OEM & Custom Engineering Solutions',
];

export const sliderImages = [
  { src: mechanical1, alt: 'Mechanical works machinery in operation' },
  { src: mechanical2, alt: 'Industrial mechanical service equipment' },
];

export const brochures = [
  { label: 'Brochure.doc', size: '1.25M' },
  { label: 'Brochure.pdf', size: '3.81M' },
];

export const contactDetails = [
  { icon: Phone, text: '+07 554 332 322' },
  { icon: Mail, text: 'Contact@example.com' },
  { icon: MapPin, text: '2390 NW 2nd Ave, Miami FL 33127' },
];

export const commonServiceData = {
  ourServicesTitle: 'Our Services',
  brochure: {
    title: 'Company Brochure',
    description:
      'Download our brochure to explore our industrial automation capabilities, solutions, and engineering expertise.',
  },
  contact: {
    title: "Let's Automate Your Industry",
    description:
      'Get in touch with our automation experts to discuss your project requirements. We will respond within 1–2 business days.',
    buttonText: 'Contact Us Now!',
  },
};

// Service details data

export const IndustrialAutomationData = {
  benefits: [
    'Improves production efficiency through intelligent automation.',
    'Reduces manual intervention, operational errors, and downtime.',
    'Provides real-time monitoring and centralized process control.',
    'Scalable automation solutions tailored for future industrial expansion.',
  ],

  solutionTabs: [
    {
      label: 'PLC & HMI',
      content:
        'We develop reliable PLC logic and user-friendly HMI interfaces using Siemens, Omron, and Phoenix platforms, ensuring seamless machine operation, process automation, and operator control.',
    },
    {
      label: 'SCADA Systems',
      content:
        'Our SCADA solutions provide real-time monitoring, alarm management, historical data logging, and remote process supervision, enabling industries to optimize production and improve decision-making.',
    },
    {
      label: 'Industrial Networking',
      content:
        'We design and implement industrial communication networks using PROFINET, Modbus, CANopen, and Industrial Ethernet for reliable connectivity between PLCs, sensors, drives, and field devices.',
    },
  ],

  includedItems: [
    {
      question: 'Which PLC platforms do you support?',
      answer:
        'We work with Siemens, Omron, Phoenix Contact, and other leading PLC platforms to deliver reliable and scalable automation systems.',
    },
    {
      question: 'Do you provide SCADA integration?',
      answer:
        'Yes. We design and integrate SCADA systems for real-time monitoring, process visualization, alarm management, and production reporting.',
    },
    {
      question: 'Can you integrate existing industrial equipment?',
      answer:
        'Yes. We integrate existing machines, sensors, drives, IO modules, and industrial devices with modern PLC and SCADA systems while minimizing production downtime.',
    },
    {
      question: 'Which industrial communication protocols are supported?',
      answer:
        'Our automation solutions support PROFINET, Modbus RTU/TCP, CANopen, Industrial Ethernet, and other commonly used industrial communication protocols.',
    },
    {
      question: 'Do you provide commissioning and technical support?',
      answer:
        'Yes. Our services include system testing, commissioning, troubleshooting, operator training, and post-installation technical support for smooth plant operation.',
    },
  ],

  content: {
    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete industrial automation solutions, including PLC programming, HMI development, SCADA integration, industrial networking, and field device connectivity. Our systems are designed to improve operational efficiency, process reliability, and production quality.',
        'From concept and system design to commissioning and after-sales support, our engineering team delivers customized automation solutions for manufacturing, OEMs, pharmaceuticals, food processing, packaging, and other industrial sectors.'
      ]
    },

    stats: {
      title: 'Automation Expertise',
      description:
        'Our expertise spans PLC programming, SCADA systems, industrial communication, motion control, and machine integration. We build scalable automation systems that improve productivity, reduce downtime, and ensure reliable plant operations.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver end-to-end industrial automation solutions that combine advanced PLC control, intelligent SCADA monitoring, reliable industrial communication, and precision motion control to help industries achieve higher productivity, improved safety, and long-term operational efficiency.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const ControlPanelData = {
  benefits: [
    'Custom-built control panels designed to match specific industrial applications.',
    'Ensures safe, reliable, and efficient electrical system operation.',
    'Optimized panel layouts for easy maintenance and future expansion.',
    'Comprehensive testing and documentation before installation.',
  ],

  solutionTabs: [
    {
      label: 'Panel Design',
      content:
        'We design electrical control panels with optimized component placement, 3D layouts, enclosure planning, and compliance with industry standards to ensure safety, accessibility, and long-term reliability.',
    },
    {
      label: 'Assembly & Wiring',
      content:
        'Our engineers perform professional panel assembly with organized DIN rail mounting, cable routing, terminal labeling, ferrule crimping, and high-quality wiring practices for dependable performance.',
    },
    {
      label: 'Testing & Commissioning',
      content:
        'Every control panel undergoes rigorous quality checks, including continuity testing, insulation resistance testing, functional verification, and pre-dispatch inspection to ensure flawless operation at the installation site.',
    },
  ],

  includedItems: [
    {
      question: 'What types of control panels do you manufacture?',
      answer:
        'We manufacture MCC panels, PCC panels, PLC control panels, automation panels, VFD panels, and customized electrical control panels for industrial applications.',
    },
    {
      question: 'Can panels be customized for specific applications?',
      answer:
        'Yes. Every panel is designed according to your project requirements, equipment specifications, enclosure type, and site conditions.',
    },
    {
      question: 'Which component brands do you use?',
      answer:
        'We use trusted brands including Siemens, Rittal, Trinity Touch, Phoenix Contact, and other globally recognized electrical component manufacturers.',
    },
    {
      question: 'Do you provide installation and site support?',
      answer:
        'Yes. We provide installation assistance, site commissioning, functional testing, and technical support to ensure successful project completion.',
    },
    {
      question: 'What quality checks are performed before delivery?',
      answer:
        'Each panel undergoes continuity testing, insulation resistance testing, wiring verification, component inspection, labeling checks, and complete functional testing before dispatch.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Control Panel Services',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to learn more about our custom control panel design, assembly, and engineering capabilities.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete control panel design and assembly services for industrial automation, machine control, process systems, and OEM applications. Every panel is engineered with safety, functionality, and ease of maintenance in mind.',
        'From electrical design and component selection to panel assembly, wiring, testing, installation, and commissioning, our experienced engineers deliver ready-to-install solutions that meet the highest quality standards.'
      ]
    },

    contact: {
      title: "Let's Build Your Control Panel",
      description:
        'Contact our engineering team to discuss your project requirements. We will get back to you within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Engineering Excellence',
      description:
        'Our expertise includes MCC, PCC, PLC, and automation control panels with precision wiring, organized layouts, high-quality components, and comprehensive testing to ensure reliable industrial performance.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We design and manufacture custom electrical control panels that integrate PLCs, HMIs, sensors, drives, and power distribution systems into a reliable, efficient, and scalable solution for modern industrial automation.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const cableManagementData = {
  benefits: [
    'Ensures organized, safe, and reliable cable routing for industrial applications.',
    'Reduces maintenance time through clear cable identification and structured layouts.',
    'Protects cables against dust, moisture, vibration, and mechanical damage.',
    'Improves panel aesthetics while meeting industrial safety standards.',
  ],

  solutionTabs: [
    {
      label: 'Cable Routing',
      content:
        'We provide complete cable routing solutions using wiring ducts, conduits, trunking, and cable support systems to ensure neat installation, easy maintenance, and long-term reliability.',
    },
    {
      label: 'Cable Protection',
      content:
        'Our cable management products include IP-rated cable glands, conduit fittings, gland plates, and sealing accessories that protect cables from environmental and mechanical hazards.',
    },
    {
      label: 'Identification & Accessories',
      content:
        'We offer professional cable labeling, ferruling, markers, and identification systems that simplify installation, troubleshooting, and future maintenance of electrical systems.',
    },
  ],

  includedItems: [
    {
      question: 'What cable management products do you provide?',
      answer:
        'We supply cable glands, conduits, wiring ducts, trunking, cable markers, ferrules, gland plates, cable ties, and related accessories for industrial electrical installations.',
    },
    {
      question: 'Which brands do you support?',
      answer:
        'We work with trusted brands including Trinity Touch, LAPP, Rittal, and other globally recognized manufacturers of cable management products.',
    },
    {
      question: 'Are your products suitable for industrial environments?',
      answer:
        'Yes. Our products include flame-retardant, halogen-free, IP-rated, UL-certified, and CE-certified solutions suitable for demanding industrial applications.',
    },
    {
      question: 'Do you provide customized cable management solutions?',
      answer:
        'Yes. We offer customized gland plates, routing systems, labeling solutions, and preconfigured cable management kits for OEMs and panel builders.',
    },
    {
      question: 'Can you support complete panel wiring projects?',
      answer:
        'Yes. We provide complete cable management solutions, from cable routing and protection to identification and installation accessories for electrical panels and machine wiring.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Cable Management Services',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to explore our cable management products, accessories, and industrial wiring solutions.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete cable management solutions for electrical panels, machinery, automation systems, and industrial installations. Our products ensure organized wiring, enhanced safety, and simplified maintenance.',
        'From cable glands and conduits to wiring ducts, labeling systems, gland plates, and accessories, we help OEMs, system integrators, and industries build reliable and professional electrical installations.'
      ]
    },

    contact: {
      title: "Let's Organize Your Wiring",
      description:
        'Contact our experts to find the right cable management solution for your project. We will respond within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Reliable Cable Management',
      description:
        'Our cable management solutions combine high-quality components, organized routing systems, protective accessories, and clear identification methods to improve safety, reduce downtime, and simplify maintenance.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver complete cable management systems that include routing, protection, sealing, and identification solutions, ensuring clean installations, long service life, and dependable performance in industrial environments.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const sensorsFieldDevicesData = {
  benefits: [
    'Accurate real-time monitoring for improved process control.',
    'Reliable sensor integration for enhanced machine performance.',
    'Reduced downtime through precise diagnostics and signal monitoring.',
    'Scalable solutions compatible with modern industrial automation systems.',
  ],

  solutionTabs: [
    {
      label: 'Sensor Integration',
      content:
        'We integrate a wide range of industrial sensors including proximity, photoelectric, capacitive, inductive, temperature, pressure, and level sensors to provide accurate machine feedback and process control.',
    },
    {
      label: 'Signal Processing',
      content:
        'Our solutions include analog and digital signal conditioning, shielded wiring, isolation modules, and diagnostics to ensure stable, interference-free communication between field devices and control systems.',
    },
    {
      label: 'Installation & Commissioning',
      content:
        'We provide complete sensor installation, mounting, calibration, wiring, testing, and documentation to ensure reliable performance and seamless integration with PLC and SCADA systems.',
    },
  ],

  includedItems: [
    {
      question: 'Which types of sensors do you integrate?',
      answer:
        'We integrate proximity, photoelectric, capacitive, inductive, temperature, pressure, level, flow, and other industrial sensors for a wide range of automation applications.',
    },
    {
      question: 'Which sensor brands do you support?',
      answer:
        'We work with leading manufacturers including Omron, Baumer, Autonics, and other trusted industrial sensor brands.',
    },
    {
      question: 'Do you provide sensor installation and wiring?',
      answer:
        'Yes. We offer complete installation, mounting, shielded wiring, signal conditioning, testing, and commissioning services for all supported field devices.',
    },
    {
      question: 'Can sensors be integrated with existing PLC systems?',
      answer:
        'Yes. Our engineers integrate sensors with existing PLCs, HMIs, SCADA systems, and industrial communication networks while minimizing production downtime.',
    },
    {
      question: 'Do you provide documentation and diagnostics?',
      answer:
        'Yes. We deliver complete sensor mapping, wiring documentation, signal verification, diagnostics, and commissioning reports for every project.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Sensor Integration Services',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to explore our industrial sensor integration, field device solutions, and engineering expertise.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete integration services for industrial sensors and field devices, ensuring accurate data acquisition, reliable machine feedback, and efficient automation performance across manufacturing and process industries.',
        'From sensor selection and mounting to wiring, calibration, PLC integration, and commissioning, our engineers deliver dependable solutions tailored to your operational requirements.'
      ]
    },

    contact: {
      title: "Let's Connect Your Field Devices",
      description:
        'Contact our automation specialists to discuss your sensor integration requirements. We will respond within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Precision Field Integration',
      description:
        'Our expertise covers industrial sensors, signal conditioning, field device integration, diagnostics, and PLC connectivity to deliver accurate monitoring, reliable control, and improved production efficiency.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver end-to-end sensor integration solutions that combine advanced sensing technologies, reliable signal processing, and seamless automation connectivity to improve operational accuracy, equipment reliability, and overall process performance.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const powerSupplyEnergyManagementData = {
  benefits: [
    'Ensures stable and reliable power for industrial automation systems.',
    'Protects electrical equipment from surges, overloads, and voltage fluctuations.',
    'Optimizes energy consumption through intelligent monitoring solutions.',
    'Improves system efficiency while reducing maintenance and downtime.',
  ],

  solutionTabs: [
    {
      label: 'Power Distribution',
      content:
        'We provide industrial-grade SMPS, DIN-rail power supplies, and power distribution solutions that deliver stable voltage and reliable performance for automation panels, PLCs, HMIs, and field devices.',
    },
    {
      label: 'Power Protection',
      content:
        'Our surge protection devices (SPDs), braking resistors, and protection components safeguard sensitive equipment against voltage spikes, regenerative energy, and electrical disturbances.',
    },
    {
      label: 'Energy Monitoring',
      content:
        'We integrate digital energy meters and monitoring systems that provide real-time power consumption data, helping industries optimize energy usage, improve efficiency, and reduce operating costs.',
    },
  ],

  includedItems: [
    {
      question: 'What power supply solutions do you offer?',
      answer:
        'We provide industrial SMPS, DIN-rail power supplies, power distribution components, and reliable voltage regulation solutions for industrial automation systems.',
    },
    {
      question: 'Do you supply surge protection devices?',
      answer:
        'Yes. We supply certified surge protection devices (SPDs) for power lines, communication networks, and sensitive industrial equipment.',
    },
    {
      question: 'What are braking resistors used for?',
      answer:
        'Braking resistors safely dissipate regenerative energy generated by VFDs and servo drives, protecting motors and improving drive performance.',
    },
    {
      question: 'Can you integrate energy monitoring systems?',
      answer:
        'Yes. We provide digital energy meters, power monitoring devices, and energy management solutions that integrate seamlessly with PLC and SCADA systems.',
    },
    {
      question: 'Do you provide installation and commissioning support?',
      answer:
        'Yes. Our services include component selection, installation, wiring, testing, commissioning, and ongoing technical support for power supply and energy management systems.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Power & Energy Solutions',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to explore our industrial power supply, protection, and energy management solutions.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete power supply and energy management solutions for industrial automation, control panels, OEM machinery, and electrical systems. Our products ensure reliable power distribution, equipment protection, and efficient energy utilization.',
        'From SMPS and surge protection devices to braking resistors and digital energy meters, our engineering team delivers dependable solutions that improve system reliability, safety, and operational efficiency.'
      ]
    },

    contact: {
      title: "Let's Power Your Operations",
      description:
        'Contact our experts to discuss your power supply and energy management requirements. We will get back to you within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Reliable Power Solutions',
      description:
        'Our expertise includes industrial power supplies, surge protection, braking resistors, and energy monitoring systems that deliver stable performance, equipment protection, and optimized energy consumption across industrial applications.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver comprehensive power supply and energy management solutions that combine reliable power distribution, intelligent monitoring, advanced protection, and energy optimization to improve productivity, safety, and long-term operational performance.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const enclosureCabinetSolutionsData = {
  benefits: [
    'Provides reliable protection for electrical and automation equipment.',
    'Designed to withstand harsh industrial environments with IP-rated protection.',
    'Supports flexible panel layouts with modular and customizable designs.',
    'Enhances equipment safety, accessibility, and long-term durability.',
  ],

  solutionTabs: [
    {
      label: 'Industrial Enclosures',
      content:
        'We supply wall-mounted, floor-standing, and compact industrial enclosures designed to protect electrical and automation systems from dust, moisture, vibration, and harsh operating conditions.',
    },
    {
      label: 'Custom Cabinet Solutions',
      content:
        'Our cabinet solutions include customized cutouts, mounting plates, DIN rails, cable entry systems, and ventilation options to meet the specific requirements of OEMs and industrial applications.',
    },
    {
      label: 'Accessories & Integration',
      content:
        'We provide a complete range of enclosure accessories including gland plates, locks, cooling fans, filters, lighting, and cable management components for a fully integrated solution.',
    },
  ],

  includedItems: [
    {
      question: 'What types of enclosures do you provide?',
      answer:
        'We offer wall-mounted, floor-standing, modular, compact, stainless steel, mild steel, and polycarbonate enclosures for industrial and automation applications.',
    },
    {
      question: 'Can enclosures be customized?',
      answer:
        'Yes. We provide customized cutouts, mounting plates, cable entry systems, ventilation options, and enclosure modifications based on your project requirements.',
    },
    {
      question: 'Which enclosure brands do you support?',
      answer:
        'We work with trusted manufacturers including Rittal, Trinity Touch, and other leading industrial enclosure brands.',
    },
    {
      question: 'Are your enclosures suitable for harsh environments?',
      answer:
        'Yes. Our IP-rated and EMC-protected enclosures are designed to operate reliably in demanding industrial, outdoor, and cleanroom environments.',
    },
    {
      question: 'Do you provide installation accessories?',
      answer:
        'Yes. We supply gland plates, mounting kits, DIN rails, locks, cooling fans, filters, cable entry systems, and other accessories for complete enclosure solutions.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Enclosure & Cabinet Solutions',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to explore our industrial enclosure systems, cabinet solutions, and accessories.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide complete enclosure and cabinet solutions for industrial automation, electrical control panels, instrumentation systems, and OEM equipment. Our products offer dependable protection while ensuring easy installation and maintenance.',
        'From wall-mounted enclosures and modular floor-standing cabinets to customized accessories and cable entry systems, our engineering team delivers solutions that meet industry standards for safety, durability, and performance.'
      ]
    },

    contact: {
      title: "Let's Protect Your Equipment",
      description:
        'Contact our experts to discuss your enclosure and cabinet requirements. We will respond within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Industrial Protection Solutions',
      description:
        'Our enclosure solutions combine high-quality materials, modular construction, IP-rated protection, and precision engineering to safeguard electrical systems and automation equipment in challenging industrial environments.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver complete enclosure and cabinet solutions that combine robust protection, flexible configurations, intelligent cable management, and high-quality accessories to improve equipment safety, reliability, and operational efficiency.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const electricalComponentsSupplyData = {
  benefits: [
    'Reliable supply of high-quality electrical and automation components.',
    'Fast product availability to minimize project delays and downtime.',
    'Components sourced from globally trusted industrial brands.',
    'Technical support for component selection and application compatibility.',
  ],

  solutionTabs: [
    {
      label: 'Control Components',
      content:
        'We supply essential control panel components including relays, timers, contactors, terminal blocks, and miniature circuit breakers that ensure reliable operation of industrial automation systems.',
    },
    {
      label: 'Automation Components',
      content:
        'Our product range includes industrial automation components from leading manufacturers, providing dependable performance, easy integration, and compatibility with modern control systems.',
    },
    {
      label: 'Procurement Support',
      content:
        'From component selection to timely delivery, we help OEMs, panel builders, and system integrators simplify procurement with quality-assured products and expert technical guidance.',
    },
  ],

  includedItems: [
    {
      question: 'Which electrical components do you supply?',
      answer:
        'We supply relays, timers, terminal blocks, contactors, circuit breakers, surge protection devices, wiring accessories, sockets, ferrules, and other industrial electrical components.',
    },
    {
      question: 'Which brands do you offer?',
      answer:
        'We work with globally recognized brands including Siemens, Degson, Omron, Trinity Touch, and other trusted manufacturers of industrial electrical components.',
    },
    {
      question: 'Can you help select the right components?',
      answer:
        'Yes. Our technical team assists in selecting compatible components based on your application, control panel design, and automation requirements.',
    },
    {
      question: 'Do you support OEMs and panel builders?',
      answer:
        'Yes. We provide complete component supply solutions for OEMs, panel builders, machine manufacturers, and automation integrators with fast delivery and technical assistance.',
    },
    {
      question: 'Do you provide wiring accessories?',
      answer:
        'Yes. We supply ferrules, cable markers, sockets, end clamps, terminal accessories, and other wiring products required for complete control panel assembly.',
    },
  ],

  content: {
    ourServicesTitle: 'Our Electrical Component Supply',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to explore our complete range of industrial electrical and automation components.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We provide reliable sourcing and supply of industrial electrical and automation components for control panels, machinery, OEM equipment, and automation systems. Our products are selected to deliver dependable performance and long service life.',
        'From relays, timers, and terminal blocks to circuit breakers, surge protection devices, and wiring accessories, our team ensures you receive the right components with expert technical support and timely delivery.'
      ]
    },

    contact: {
      title: "Let's Supply Your Project",
      description:
        'Contact our team to discuss your electrical component requirements. We will get back to you within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Trusted Component Solutions',
      description:
        'Our extensive portfolio of industrial electrical components supports reliable panel building, machine manufacturing, and automation projects with high-quality products, technical expertise, and dependable supply.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We provide comprehensive electrical component supply solutions that combine globally trusted brands, expert product selection, fast availability, and technical support to help industries build reliable, efficient, and future-ready electrical systems.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const oemCustomEngineeringSolutionsData = {
  benefits: [
    'Custom engineering solutions tailored to unique industrial requirements.',
    'Accelerates product development with expert design and prototyping support.',
    'Ensures seamless integration of multi-brand automation components.',
    'Reduces project risks through validation, testing, and technical expertise.',
  ],

  solutionTabs: [
    {
      label: 'Custom Engineering',
      content:
        'We provide end-to-end engineering support for OEMs, including concept development, electrical design, control system architecture, and customized automation solutions that meet application-specific requirements.',
    },
    {
      label: 'System Integration',
      content:
        'Our engineers integrate PLCs, HMIs, sensors, drives, electrical components, and control panels into a unified solution that delivers reliable performance and easy scalability.',
    },
    {
      label: 'Prototype & Production',
      content:
        'From rapid prototyping and build-to-print manufacturing to testing, documentation, and commissioning, we help OEMs transform concepts into production-ready solutions.',
    },
  ],

  includedItems: [
    {
      question: 'What custom engineering services do you provide?',
      answer:
        'We offer application engineering, electrical design, automation system development, control panel engineering, prototyping, product customization, and turnkey OEM solutions.',
    },
    {
      question: 'Can you support OEM product development?',
      answer:
        'Yes. We work closely with OEMs to develop customized products, control systems, and automation solutions from concept through production and commissioning.',
    },
    {
      question: 'Do you source industrial components?',
      answer:
        'Yes. We source high-quality components from globally recognized manufacturers while ensuring compatibility, performance, and timely delivery.',
    },
    {
      question: 'Do you provide prototype development?',
      answer:
        'Yes. We design and manufacture prototypes, pilot units, test assemblies, and build-to-print solutions to validate concepts before full-scale production.',
    },
    {
      question: 'Do you provide documentation and technical support?',
      answer:
        'Yes. We deliver complete engineering documentation, electrical drawings, validation reports, commissioning support, and ongoing technical assistance throughout the project lifecycle.',
    },
  ],

  content: {
    ourServicesTitle: 'Our OEM Engineering Services',

    brochure: {
      title: 'Company Brochure',
      description:
        'Download our brochure to learn more about our OEM engineering, product development, and custom automation solutions.',
    },

    help: {
      title: 'How can we help?',
      paragraphs: [
        'We partner with OEMs, machine builders, and system integrators to develop customized engineering solutions that combine electrical design, automation, control systems, and component integration into complete turnkey solutions.',
        'Whether you require product customization, rapid prototyping, build-to-print manufacturing, or complete automation system development, our experienced engineering team delivers reliable solutions tailored to your business objectives.'
      ]
    },

    contact: {
      title: "Let's Build Your Solution",
      description:
        'Contact our engineering specialists to discuss your OEM or custom engineering project. We will respond within 1–2 business days.',
      buttonText: 'Contact Us Now!'
    },

    stats: {
      title: 'Custom Engineering Expertise',
      description:
        'Our engineering capabilities cover product development, automation integration, control panel design, prototyping, and system validation, enabling OEMs to accelerate development while maintaining quality, reliability, and performance.'
    },

    solutions: {
      title: 'Our Solutions & Benefits',
      description:
        'We deliver comprehensive OEM and custom engineering solutions that combine innovative design, advanced automation, quality manufacturing, and technical expertise to create scalable, reliable, and production-ready industrial systems.'
    },

    included: {
      title: 'What is Included'
    }
  }
};

export const servicesList = [
  { slug: 'industrial-automation', title: 'Industrial Automation' },
  { slug: 'control-panel', title: 'Control Panel Design & Assembly' },
  { slug: 'cable-management', title: 'Cable Management & Accessories' },
  { slug: 'sensors-field-devices', title: 'Sensors & Field Devices Integration' },
  { slug: 'power-supply', title: 'Power Supply & Energy Management' },
  { slug: 'enclosure-cabinet', title: 'Enclosure & Cabinet Solutions' },
  { slug: 'electrical-components', title: 'Electrical Components Supply' },
  { slug: 'oem-custom', title: 'OEM & Custom Engineering Solutions' },
];

export const serviceDataMap = {
  'industrial-automation': {
    title: 'Industrial Automation',
    data: IndustrialAutomationData,
    images: [{ src: mechanical1, alt: 'Industrial Automation' }, { src: mechanical2, alt: 'Automation machinery' }]
  },
  'control-panel': {
    title: 'Control Panel Design & Assembly',
    data: ControlPanelData,
    images: [{ src: controlpanel1, alt: 'Control Panel' }, { src: controlpanel2, alt: 'Control Panel Internal' }]
  },
  'cable-management': {
    title: 'Cable Management & Accessories',
    data: cableManagementData,
    images: [{ src: cablemanagement1, alt: 'Cable Management' }, { src: cablemanagement2, alt: 'Cable Routing' }]
  },
  'sensors-field-devices': {
    title: 'Sensors & Field Devices Integration',
    data: sensorsFieldDevicesData,
    images: [{ src: sensorsfield1, alt: 'Sensors Integration' }, { src: sensorsfield2, alt: 'Field Devices' }]
  },
  'power-supply': {
    title: 'Power Supply & Energy Management',
    data: powerSupplyEnergyManagementData,
    images: [{ src: powersupply1, alt: 'Power Supply' }, { src: powersupply2, alt: 'Energy Management' }]
  },
  'enclosure-cabinet': {
    title: 'Enclosure & Cabinet Solutions',
    data: enclosureCabinetSolutionsData,
    images: [{ src: enclosurecabinet1, alt: 'Enclosure' }, { src: enclosurecabinet2, alt: 'Cabinet Solutions' }]
  },
  'electrical-components': {
    title: 'Electrical Components Supply',
    data: electricalComponentsSupplyData,
    images: [{ src: electricalcomponents1, alt: 'Electrical Components' }, { src: electricalcomponents2, alt: 'Electrical Supplies' }]
  },
  'oem-custom': {
    title: 'OEM & Custom Engineering Solutions',
    data: oemCustomEngineeringSolutionsData,
    images: [{ src: oemcustom1, alt: 'OEM Custom' }, { src: oemcustom2, alt: 'Custom Engineering' }]
  }
};