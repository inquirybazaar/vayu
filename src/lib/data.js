// Add more products as new keys. The key is the URL slug.
export const products = {
  "fixed-speed-compressors": {
    type: "Fixed Speed",
    category: "Screw Air Compressor",
    name: "Fixed-Speed Screw Air Compressor",
    seo: {
      title: "VAYU Fixed-Speed Screw Air Compressors 5–45 kW | EutAir",
      description:
        "Explore VAYU fixed-speed screw air compressors from 5–45 kW with 7–12.5 bar pressure options. Compare SL models and request an EutAir quote for your factory.",
      canonical: "/fixed-speed-compressors",
      keywords: [
        "Fixed-Speed Screw Air Compressor",
        "VAYU SL Series",
        "fixed speed air compressor",
        "industrial screw air compressor",
        "rotary screw compressor",
        "5–45 kW compressor",
        "screw air compressor supplier Delhi NCR",
      ],
    },
    contact: {
      email: "sales@eutair.com",
      phone: "+91 97171 59766",
      tel: "+919717159766",
      whatsapp: "919582911766",
    },
    hero: {
      watermark: "VAYU",
      title: "VAYU Fixed-Speed Screw Air Compressors",
      text: "Get dependable compressed air for your workshop or manufacturing plant with VAYU fixed-speed screw air compressors. Designed for industrial applications that use air at a relatively constant rate, the SL Series offers nine models from 5 to 45 kW, with pressure options from 7 to 12.5 bar(g).",
      company:
        "EutAir Equipments LLP helps you select a compressor for new or existing production lines based on airflow, pressure and installation requirements.",
      image: "/machine%20(4).webp",
      alt: "VAYU SL Series fixed-speed screw air compressor with orange and black housing",
      cards: [
        {
          title: "5–45 kW power range",
          text: "Nine SL models, base or tank mounted.",
        },
        {
          title: "7–12.5 bar pressure range",
          text: "Choose 7, 8, 9.5 or 12.5 bar(g). SL 5 goes up to 9.5 bar(g).",
        },
      ],
    },
    highlights: {
      title: "Reliable compressed air for steady production",
      text: "A fixed-speed screw air compressor uses two intermeshing rotors to squeeze incoming air, driven by a motor that operates at constant speed while running. As demand drops, controls manage delivery, typically by loading and unloading or stopping when appropriate. Fixed-speed operation often suits factories where demand remains close to the selected unit's output.",
      power: "5–45",
      pressure: "7–12.5 bar",
      features: [
        [
          "Consistent output",
          "A suitable compressor can supply production equipment reliably when demand remains within its capacity.",
        ],
        [
          "Industrial-duty operation",
          "Designed for regular use in factories, fabrication units and workshops.",
        ],
        [
          "Simple controls",
          "Clear operating and monitoring functions help operators manage everyday use.",
        ],
        [
          "Practical maintenance",
          "Planned inspections and replacement of service items help keep the compressor in good working condition.",
        ],
        [
          "Flexible installation options",
          "Base-mounted or tank-mounted configurations can be discussed based on available space and system requirements.",
        ],
        [
          "Size by airflow",
          "Choose by airflow at the required pressure, not motor power alone. An SL 11 lists 68 CFM at 7 bar(g) and 43 CFM at 12.5 bar(g). A process needing the higher pressure must be sized on that figure.",
        ],
      ],
    },
    steps: [
      ["Air intake", "Outside air passes through a filter that traps dust."],
      [
        "Compression",
        "Two rotors turn together and squeeze the air into a smaller space.",
      ],
      [
        "Oil separation",
        "In oil-injected screw compressors, a separator removes oil from the air.",
      ],
      [
        "Cooling",
        "A cooler lowers the air temperature before it goes to your line.",
      ],
    ],
    pressures: [7, 8, 9.5, 12.5],
    groups: [
      ["5–11 kW", 0, 11],
      ["15–22 kW", 12, 22],
      ["30–45 kW", 23, 45],
    ],
    // cfm follows the order of `pressures`; null = not listed
    models: [
      {
        name: "SL 5",
        kw: 5,
        cfm: [23, 22, 20, null],
        noise: 65,
        weight: 200,
        outlet: "G ¾″",
        size: "875 × 650 × 760",
      },
      {
        name: "SL 7",
        kw: 7,
        cfm: [40, 38, 27, 24],
        noise: 65,
        weight: 240,
        outlet: "G ¾″",
        size: "875 × 650 × 760",
      },
      {
        name: "SL 11",
        kw: 11,
        cfm: [68, 64, 55, 43],
        noise: 74,
        weight: 365,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 15",
        kw: 15,
        cfm: [85, 80, 68, 58],
        noise: 74,
        weight: 385,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 18",
        kw: 18,
        cfm: [111, 104, 91, 65],
        noise: 76,
        weight: 395,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 22",
        kw: 22,
        cfm: [130, 127, 104, 83],
        noise: 76,
        weight: 415,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 30",
        kw: 30,
        cfm: [179, 163, 141, 125],
        noise: 76,
        weight: 590,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
      {
        name: "SL 37",
        kw: 37,
        cfm: [230, 222, 187, 154],
        noise: 76,
        weight: 665,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
      {
        name: "SL 45",
        kw: 45,
        cfm: [280, 265, 234, 185],
        noise: 76,
        weight: 830,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
    ],
    modelNote:
      "— = not listed for that pressure. Noise is ±3 dBA. Confirm the exact larger-model outlet designation with the current datasheet. Compare the 5–11, 15–22 and 30–45 kW groups as a starting point for smaller, medium and higher-volume requirements. Confirm dimensions (L × W × H) for the selected mounting configuration. Specifications may change.",
    sizingNote:
      "Start with the CFM required by machines that operate at the same time. Add realistic allowances for leakage, peak usage and planned growth. Check the pressure needed at each machine, allowing for losses through pipes, filters and dryers. Avoid selecting an oversized compressor solely for occasional demand peaks; appropriate storage may be a better part of the solution. Allow ventilation, suitable electrical connections and service access in accordance with the manufacturer's installation guidance.",
    uses: [
      [
        "Metal fabrication and engineering",
        "Operating pneumatic clamps, grinders, tools and equipment.",
      ],
      [
        "Automotive and component manufacturing",
        "Supporting assembly stations, air-powered tools and production machinery.",
      ],
      [
        "Textiles",
        "Supplying compressed air to suitable spinning, weaving and handling operations.",
      ],
      [
        "Packaging and plastics",
        "Powering pneumatic cylinders, actuators and processing machines.",
      ],
      [
        "Workshops",
        "Providing air for service tools, tyre inflation and spray equipment with suitable air treatment.",
      ],
    ],
    system:
      "Pair the compressor with a VAYU air receiver to provide storage and a VAYU refrigerated air dryer to reduce moisture. Downstream line filters can reduce particles and oil carryover according to the air quality required at the point of use. Each component must be sized for its actual operating conditions. If air use changes substantially between shifts or during machine idle periods, also explore our variable-speed screw air compressors. An air audit can help establish whether fixed-speed or VFD operation is more suitable for your plant.",
    compare: [
      ["Motor speed", "Constant", "Changes with demand"],
      ["Best for", "Steady air use", "Air use that rises and falls"],
      ["Purchase cost", "Usually lower", "Usually higher"],
      ["Part-load energy", "Less efficient", "More efficient"],
    ],
    faqs: [
      [
        "What is a fixed-speed screw air compressor?",
        "It is a rotary screw compressor with a motor that operates at a constant speed while running. It is often suitable for production facilities with reasonably stable compressed air consumption.",
      ],
      [
        "What pressure options are available in the VAYU SL Series?",
        "The range includes 7, 8, 9.5 and 12.5 bar(g) options. The SL 5 model is listed at 7, 8 and 9.5 bar(g) only.",
      ],
      [
        "What is the difference between fixed-speed and variable-speed compressors?",
        "A fixed-speed unit runs at constant motor speed; a variable-speed unit uses a drive to adjust speed within its operating range. The better choice depends on demand patterns and total operating cost.",
      ],
      [
        "Can I install an SL compressor without an air receiver?",
        "Installation requirements depend on the control method and application. Correctly sized air storage is useful in many systems to support temporary demand peaks and stable pressure.",
      ],
      [
        "How much does a VAYU fixed-speed screw air compressor cost?",
        "The quotation depends on the model, pressure option, mounting arrangement, accessories and installation scope. Share your requirements with our Delhi-based team for a suitable selection.",
      ],
    ],
    quote: {
      title: "Request Your VAYU Compressor Quote",
      text: "Send EutAir your required CFM, pressure and operating hours. Our Delhi-based team can discuss your compressor and supporting equipment.",
    },
  },

  "variable-speed-compressors": {
    type: "Variable Speed",
    category: "Screw Air Compressor",
    name: "Variable-Speed Screw Air Compressor",
    seo: {
      title: "VAYU Variable-Speed VFD Screw Air Compressors | EutAir",
      description:
        "Compare VAYU variable-speed screw air compressors, 5–45 kW, with VFD control for changing air demand. Ask EutAir for model selection and a tailored quote.",
      canonical: "/variable-speed-compressors",
      keywords: [
        "Variable-Speed Screw Air Compressor",
        "VAYU VFD compressor",
        "VFD screw air compressor",
        "SL-V Series",
        "variable frequency drive air compressor",
        "energy efficient air compressor",
        "industrial compressor Delhi NCR",
      ],
    },
    contact: {
      email: "sales@eutair.com",
      phone: "+91 97171 59766",
      tel: "+919717159766",
      whatsapp: "919582911766",
    },
    hero: {
      watermark: "VAYU",
      title: "VAYU Variable-Speed Screw Air Compressors (VFD)",
      text: "The VAYU SL-V Series uses a variable-frequency drive (VFD) to match motor speed to changing air demand. These variable-speed screw air compressors suit factories and workshops with fluctuating air consumption. Choose from nine models between 5 and 45 kW. Pressure options span 7 to 12.5 bar(g), depending on the model.",
      company:
        "At EutAir Equipments LLP, we help you evaluate air demand, operating pressure and production schedules before selecting a VFD screw air compressor.",
      image: "/machine%20(4).webp",
      alt: "VAYU variable-speed screw air compressor mounted on a horizontal air receiver",
      cards: [
        {
          title: "5–45 kW | 9 SL-V models",
          text: "Variable-frequency drive control for changing air demand.",
        },
        {
          title: "7–12.5 bar(g) pressure range",
          text: "Choose 7, 8, 9.5 or 12.5 bar(g). SL 5V listed up to 9.5 bar(g).",
        },
      ],
    },
    highlights: {
      title: "Compressed Air That Responds to Changing Demand",
      text: "Several machines may operate at the start of a shift, while fewer run during a break or changeover. A variable-speed screw air compressor responds by adjusting motor speed within its permitted range. The VFD reduces speed when consumption falls. Pressure feedback helps the system respond as demand increases. Below its minimum delivery, it may still need to unload or stop.",
      power: "5–45",
      pressure: "7–12.5 bar",
      features: [
        [
          "Demand-based air output",
          "Air delivery adjusts within the operating range rather than staying at one running speed.",
        ],
        [
          "Part-load energy efficiency",
          "Lower speed during suitable operating periods may reduce avoidable power consumption.",
        ],
        [
          "More stable pressure",
          "Speed control can help minimise pressure variation when air use changes.",
        ],
        [
          "Controlled starting",
          "The drive allows gradual motor acceleration, helping limit starting demand.",
        ],
        [
          "Operating information",
          "Monitoring and diagnostic functions assist operators in identifying operating conditions and responding to faults.",
        ],
        [
          "Size by full and minimum flow",
          "Select an upper capacity that covers realistic peak demand and check whether the minimum delivery suits periods of lower consumption. For example, SL 22V lists 130/48 CFM full/minimum-speed flow at 7 bar(g) and 104/42 CFM at 9.5 bar(g).",
        ],
      ],
    },
    steps: [
      ["Air intake", "Outside air passes through a filter that traps dust."],
      [
        "Compression",
        "Two rotors turn together and squeeze the air into a smaller space. Motor speed is adjusted by the VFD according to demand.",
      ],
      [
        "Oil separation",
        "In oil-injected screw compressors, a separator removes oil from the air.",
      ],
      [
        "Cooling",
        "A cooler lowers the air temperature before it goes to your line.",
      ],
    ],
    pressures: [7, 8, 9.5, 12.5],
    groups: [
      ["5–11 kW", 0, 11],
      ["15–22 kW", 12, 22],
      ["30–45 kW", 23, 45],
    ],
    // Full flow and min-speed flow follow the order of `pressures`; null = not listed
    models: [
      {
        name: "SL 5V",
        kw: 5,
        cfm: [23, 22, 20, null],
        minCfm: [9, 9, 8, null],
        noise: 65,
        weight: 200,
        outlet: "G ¾″",
        size: "875 × 650 × 760",
      },
      {
        name: "SL 7V",
        kw: 7,
        cfm: [40, 38, 27, 24],
        minCfm: [16, 15, 11, 10],
        noise: 65,
        weight: 240,
        outlet: "G ¾″",
        size: "875 × 650 × 760",
      },
      {
        name: "SL 11V",
        kw: 11,
        cfm: [68, 64, 55, 43],
        minCfm: [27, 27, 21, 17],
        noise: 74,
        weight: 365,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 15V",
        kw: 15,
        cfm: [85, 80, 68, 58],
        minCfm: [32, 30, 22, 18],
        noise: 74,
        weight: 385,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 18V",
        kw: 18,
        cfm: [111, 104, 91, 65],
        minCfm: [40, 36, 33, 27],
        noise: 76,
        weight: 395,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 22V",
        kw: 22,
        cfm: [130, 127, 104, 83],
        minCfm: [48, 45, 42, 32],
        noise: 76,
        weight: 415,
        outlet: "G 1″",
        size: "1170 × 775 × 965",
      },
      {
        name: "SL 30V",
        kw: 30,
        cfm: [179, 163, 141, 125],
        minCfm: [69, 62, 55, 49],
        noise: 76,
        weight: 590,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
      {
        name: "SL 37V",
        kw: 37,
        cfm: [230, 222, 187, 154],
        minCfm: [90, 85, 75, 62],
        noise: 76,
        weight: 665,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
      {
        name: "SL 45V",
        kw: 45,
        cfm: [280, 265, 234, 185],
        minCfm: [112, 109, 75, 62],
        noise: 76,
        weight: 830,
        outlet: "Confirm",
        size: "1500 × 950 × 1200",
      },
    ],
    modelNote:
      "— = rating not listed at that pressure. Values as published for VAYU SL-V models; specifications may change. Pressure-specific performance and drive operating range should be confirmed. Noise is ±3 dBA. Confirm the exact larger-model outlet designation with the current datasheet. Listed dimensions (L × W × H): SL 5V–7V 875 × 650 × 760 mm; SL 11V–22V 1170 × 775 × 965 mm; SL 30V–45V 1500 × 950 × 1200 mm. Listed BSP outlets: G ¾″ (5V–7V), G 1″ (11V–22V).",
    sizingNote:
      "Record actual air use: identify peak, average and low-demand periods across a normal production cycle. Determine required pressure, including losses between the compressor and the point of use. Check minimum airflow so the machine can operate efficiently during periods of lower demand. Plan the supporting system: review receiver storage, dryer capacity, pipe size and filtration. Consider coordination with other compressors where applicable. Actual energy savings depend on measured demand, pressure settings, the operating range and the equipment being compared. A VFD does not guarantee a specific percentage reduction in electricity costs.",
    uses: [
      [
        "Automotive and general engineering",
        "Production cells and pneumatic stations with changing workloads.",
      ],
      [
        "Packaging plants",
        "Filling, sealing and conveying machines that run at different rates.",
      ],
      [
        "Plastics manufacturing",
        "Equipment operating in batches or with varying cycle times.",
      ],
      [
        "Fabrication workshops",
        "Air tools used at different times by different operators.",
      ],
      [
        "Textile and processing plants",
        "Facilities where machine schedules cause air usage to rise and fall.",
      ],
    ],
    system:
      "A fixed-speed model may suit a steady, near-full-load application. Evaluate VFD operation where consumption changes substantially. Compare purchase cost, electrical input, servicing and operating hours. Our compressed air audit services can help assess existing usage. Pair the selected compressor with a correctly sized VAYU air receiver, refrigerated air dryer and downstream line filters to support stable supply and the required air quality.",
    compare: [
      ["Motor speed", "Constant", "Changes with demand"],
      ["Best for", "Steady air use", "Air use that rises and falls"],
      ["Purchase cost", "Usually lower", "Usually higher"],
      ["Part-load energy", "Less efficient", "More efficient"],
    ],
    faqs: [
      [
        "What is a VFD screw air compressor?",
        "It is a rotary screw compressor that uses a variable-frequency drive to adjust motor speed and compressed air delivery according to system demand, within the machine's operating range.",
      ],
      [
        "Does a VFD compressor always save electricity?",
        "No. Savings depend on air demand, compressor sizing, working pressure, controls and operating hours. A steady, near-full-load application may not gain the same benefits as a variable-demand facility.",
      ],
      [
        "Which VAYU VFD models are available?",
        "The SL-V Series includes SL 5V, 7V, 11V, 15V, 18V, 22V, 30V, 37V and 45V. The SL 5V is listed up to 9.5 bar(g).",
      ],
      [
        "Can a VFD compressor work with an existing air system?",
        "It may be integrated into an existing installation if electrical supply, controls, storage, pressure and air treatment are compatible. The system should be reviewed before finalising a replacement.",
      ],
      [
        "How do I get a VAYU VFD compressor price?",
        "Share your peak and average air demand, working pressure, plant location and operating hours. EutAir can prepare a model-specific enquiry and discuss installation requirements.",
      ],
    ],
    quote: {
      title: "Find the Right Variable-Speed Compressor",
      text: "Talk to our New Delhi team to compare fixed-speed and VFD options for your production pattern. Call +91 97171 59766 / WhatsApp +91 95829 11766 / sales@eutair.com",
    },
  },

  "dryers": {
    type: "Refrigerated",
    category: "Air Treatment",
    name: "Refrigerated Air Dryer",
    seo: {
      title: "VAYU Refrigerated Air Dryers 26–300 CFM | EutAir India",
      description:
        "Explore VAYU refrigerated air dryers from 26–300 CFM for industrial compressed air moisture control. Compare DR models and request a quote from EutAir.",
      canonical: "/dryers",
      keywords: [
        "Refrigerated Air Dryer",
        "VAYU DR Series",
        "refrigerated compressed air dryer",
        "industrial air dryer",
        "air compressor dryer",
        "pressure dew point",
        "compressed air moisture removal",
        "air dryer supplier Delhi",
      ],
    },
    contact: {
      email: "sales@eutair.com",
      phone: "+91 97171 59766",
      tel: "+919717159766",
      whatsapp: "919582911766",
    },
    hero: {
      watermark: "VAYU",
      title: "VAYU Refrigerated Air Dryers",
      text: "Keep excess moisture away from your compressed air lines with VAYU refrigerated air dryers. The DR Series serves industrial compressed air installations with listed inlet airflow capacities from 26 to 300 CFM and a pressure dew point specification of up to +3°C.",
      company:
        "EutAir Equipments LLP helps select a refrigerated compressed air dryer for new or existing plants based on compressor output, temperatures, pressure and required air quality.",
      image: "/machine%20(4).webp",
      alt: "VAYU DR Series refrigerated compressed air dryer in black industrial cabinet",
      cards: [
        {
          title: "26–300 CFM capacity range",
          text: "Nine DR models for industrial moisture control.",
        },
        {
          title: "Up to +3°C pressure dew point",
          text: "Designed to reduce condensation under suitable downstream conditions.",
        },
      ],
    },
    highlights: {
      title: "Why Your Compressed Air System Needs a Dryer",
      text: "Atmospheric air contains water vapour. As compressed air cools, moisture can condense and enter the distribution network, causing corrosion and interfering with pneumatic valves or production processes. A refrigerated air dryer cools compressed air to condense and separate water, which is discharged through a drain. Lowering pressure dew point helps reduce further condensation under suitable downstream conditions.",
      power: "26–300 CFM",
      pressure: "Up to +3°C PDP",
      features: [
        [
          "Moisture control",
          "Helps reduce the water vapour entering downstream equipment.",
        ],
        [
          "Consistent drying",
          "Designed to maintain dew point performance within its specified operating conditions.",
        ],
        [
          "Hot-gas bypass",
          "Supports stable refrigeration operation as the drying load changes.",
        ],
        [
          "Refrigeration circuit protection",
          "High- and low-pressure switches help protect the refrigeration system.",
        ],
        [
          "Zero-loss condensate drain",
          "Designed to remove accumulated liquid while avoiding unnecessary discharge of compressed air.",
        ],
        [
          "Size by inlet airflow",
          "Use listed flow rather than model number: DR 25 provides 26 CFM, DR 70 68 CFM and DR 180 179 CFM at rated conditions. Confirm pressure, power supply and temperature limits.",
        ],
      ],
    },
    steps: [
      [
        "Cooling",
        "Compressed air is cooled in a refrigeration circuit so water vapour condenses.",
      ],
      [
        "Separation",
        "Condensed liquid is separated from the air stream.",
      ],
      [
        "Drain",
        "A zero-loss condensate drain discharges collected water with minimal air loss.",
      ],
      [
        "Delivery",
        "Drier air continues downstream to filters and the point of use.",
      ],
    ],
    pressures: [],
    groups: [],
    models: [
      {
        name: "DR 25",
        cfm: 26,
        weight: 40,
        outlet: "½″",
        size: "387 × 581 × 499",
      },
      {
        name: "DR 40",
        cfm: 40,
        weight: 45,
        outlet: "½″",
        size: "475 × 580 × 500",
      },
      {
        name: "DR 70",
        cfm: 68,
        weight: 50,
        outlet: "1″",
        size: "430 × 600 × 560",
      },
      {
        name: "DR 85",
        cfm: 85,
        weight: 50,
        outlet: "1″",
        size: "430 × 600 × 560",
      },
      {
        name: "DR 130",
        cfm: 130,
        weight: 60,
        outlet: "1¼″",
        size: "416 × 332 × 1295",
      },
      {
        name: "DR 180",
        cfm: 179,
        weight: 70,
        outlet: "1¼″",
        size: "416 × 350 × 1320",
      },
      {
        name: "DR 230",
        cfm: 230,
        weight: 90,
        outlet: "1¼″",
        size: "500 × 405 × 1500",
      },
      {
        name: "DR 280",
        cfm: 280,
        weight: 90,
        outlet: "1¼″",
        size: "500 × 405 × 1500",
      },
      {
        name: "DR 300",
        cfm: 300,
        weight: 110,
        outlet: "1½″",
        size: "600 × 454 × 1496",
      },
    ],
    modelNote:
      "Manufacturer-listed inlet flow and dimensions. Specifications may change; the published table does not specify dryer correction factors, operating pressure or rating conditions. Confirm pressure, power supply and temperature limits for the selected installation.",
    sizingNote:
      "Airflow capacity: check compressor delivery at the required pressure, including any simultaneous supply from other machines. Inlet air temperature: hotter compressed air generally increases the load on the dryer — select using the applicable manufacturer's correction factors. Ambient temperature: a warm compressor room can reduce effective drying capacity. Allow proper cooling airflow and service access. Operating pressure: check compatibility with the pressure of the complete air system. Required air quality: establish the pressure dew point necessary at the point of use, not merely the compressor room.",
    uses: [
      [
        "Fabrication and automotive workshops",
        "Reduce moisture in air lines feeding tools, valves and paint-related equipment with appropriate filtration.",
      ],
      [
        "Manufacturing plants",
        "Support reliable operation of pneumatic machinery and production controls.",
      ],
      [
        "Packaging and plastics",
        "Help maintain consistent conditions for air-powered cylinders and equipment.",
      ],
      [
        "Textile units",
        "Reduce unwanted condensation in suitable plant air applications.",
      ],
      [
        "General engineering",
        "Support dry-air requirements across production utility systems.",
      ],
    ],
    system:
      "Pair the dryer with a screw air compressor, suitable air receiver and downstream filters. The arrangement depends on air quality needs, demand peaks and pressure losses. A desiccant dryer may be more suitable where very low dew points are required. Food, pharmaceutical and product-contact applications require separate air purity evaluation; a refrigerated dryer alone does not establish compliance.",
    compare: [
      ["Method", "Cooling & condensation", "Adsorbent material"],
      ["Typical dew point", "Around +3°C PDP", "Much lower (e.g. −40°C)"],
      ["Best for", "General industrial moisture control", "Very low dew-point requirements"],
      ["Energy use", "Usually lower", "Usually higher"],
    ],
    faqs: [
      [
        "What is a refrigerated air dryer for a compressor?",
        "It is an air treatment unit that uses a refrigeration cycle to cool compressed air, separate condensed water and discharge it. This reduces the moisture content of the air delivered downstream.",
      ],
      [
        "What pressure dew point is listed for VAYU refrigerated air dryers?",
        "The manufacturer lists up to +3°C pressure dew point. Confirm performance against the selected model's rated operating conditions and your actual application.",
      ],
      [
        "What is the difference between a refrigerated dryer and a desiccant dryer?",
        "A refrigerated dryer removes moisture through cooling and condensation. A desiccant dryer uses an adsorbent material and can achieve much lower dew points in suitable applications.",
      ],
      [
        "Can I connect a VAYU dryer to an existing air compressor?",
        "Yes, where airflow, operating pressure, temperature, connections and electrical requirements are compatible. Review those conditions before selecting a model.",
      ],
      [
        "How much does a VAYU refrigerated air dryer cost?",
        "Pricing depends on model capacity, operating specifications, accessories and the installation scope. Share your compressor model and air requirement for a tailored quotation.",
      ],
    ],
    quote: {
      title: "Request a VAYU DR Series Quote",
      text: "Tell our New Delhi team about your compressor output, pressure, inlet temperature and moisture concerns. We can discuss a dryer and filtration arrangement suited to your plant. Call +91 97171 59766 / WhatsApp +91 95829 11766 / sales@eutair.com",
    },
  },

  "air-receivers": {
    type: "Vertical",
    category: "Air Storage",
    name: "Air Receiver Tank",
    seo: {
      title: "VAYU Vertical Air Receiver Tanks 500–1000 L | EutAir",
      description:
        "Compare 500 and 1,000 litre VAYU vertical air receiver tanks with 10 and 12.5 bar options. Discuss compressed air storage needs and get a quote with EutAir.",
      canonical: "/air-receivers",
      keywords: [
        "Air Receiver Tank",
        "VAYU air receiver",
        "vertical air receiver",
        "compressed air receiver tank",
        "compressed air storage tank",
        "500 litre air receiver",
        "1000 litre air receiver",
        "10 and 12.5 bar receiver",
      ],
    },
    contact: {
      email: "sales@eutair.com",
      phone: "+91 97171 59766",
      tel: "+919717159766",
      whatsapp: "919582911766",
    },
    hero: {
      watermark: "VAYU",
      title: "VAYU Vertical Air Receiver Tanks",
      text: "VAYU vertical air receivers provide compressed air storage to help manage temporary demand increases and pressure fluctuations across industrial air networks. The TA Series includes 500-litre and 1,000-litre air receiver tanks rated at 10 or 12.5 bar.",
      company:
        "EutAir Equipments LLP helps select storage alongside compressor, air treatment and distribution equipment.",
      image: "/machine%20(4).webp",
      alt: "VAYU vertical compressed air receiver tank with supporting legs",
      cards: [
        {
          title: "500 & 1,000 litre capacities",
          text: "Four vertical receiver models in the TA Series.",
        },
        {
          title: "10 & 12.5 bar options",
          text: "Match vessel pressure rating to the installation.",
        },
      ],
    },
    highlights: {
      title: "Compressed Air Storage for Stable Operations",
      text: "An air receiver tank is a pressure vessel that stores compressed air. If several pneumatic machines start simultaneously, stored air helps buffer the short-term difference between consumption and compressor output. Adequate storage can reduce frequent loading and unloading of suitable compressors. Variable-speed installations can also benefit, depending on control characteristics.",
      power: "500–1000 L",
      pressure: "10 & 12.5 bar",
      features: [
        [
          "Reserve air for peak demand",
          "Provides stored compressed air to help address temporary increases in consumption.",
        ],
        [
          "Pressure management",
          "Helps slow pressure changes during short demand events.",
        ],
        [
          "Compressor control support",
          "Correctly sized storage may reduce frequent cycling in suitable installations.",
        ],
        [
          "Vertical configuration",
          "Makes efficient use of floor area where sufficient height and service clearance are available.",
        ],
        [
          "Pressure-rated construction",
          "VAYU lists receiver design in accordance with IS 2825 and hydrostatic testing. Confirm the applicable documents and test certificate for the specific unit before installation.",
        ],
        [
          "Size by demand pattern",
          "Size the receiver around extra airflow, duration of peak demand, permitted pressure drop and compressor response, not motor power alone. A 500-litre receiver may suit smaller storage requirements; a 1,000-litre unit provides more reserve volume.",
        ],
      ],
    },
    steps: [
      [
        "Compression",
        "Air is delivered from the compressor into the receiver.",
      ],
      [
        "Storage",
        "The vessel holds compressed air under pressure as a buffer.",
      ],
      [
        "Demand response",
        "Stored air supplies short-term peaks while the compressor responds.",
      ],
      [
        "Condensate management",
        "Some liquid moisture may collect and must be drained according to instructions.",
      ],
    ],
    pressures: [10, 12.5],
    groups: [],
    models: [
      {
        name: "TA 500-10",
        capacity: 500,
        bar: 10,
        outlet: "1½″",
        size: "2110 × 600",
        shell: "5 / 5",
        weight: 190,
      },
      {
        name: "TA 500-12.5",
        capacity: 500,
        bar: 12.5,
        outlet: "1½″",
        size: "2060 × 622",
        shell: "6 / 6",
        weight: 225,
      },
      {
        name: "TA 1000-10",
        capacity: 1000,
        bar: 10,
        outlet: "2″",
        size: "2750 × 750",
        shell: "6 / 8",
        weight: 355,
      },
      {
        name: "TA 1000-12.5",
        capacity: 1000,
        bar: 12.5,
        outlet: "2″",
        size: "2750 × 750",
        shell: "8 / 8",
        weight: 436,
      },
    ],
    modelNote:
      "WP = working pressure; H × Ø = height × diameter. Verify the manufacturer-approved vessel drawing, operating conditions and documentation before ordering. Specifications may change. Dimensions, weight and wall thickness differ between pressure variants. Before installation, confirm the approved drawing, vessel data plate, connection details and inspection documents for the selected tank.",
    sizingNote:
      "Size the receiver around extra airflow, duration of peak demand, permitted pressure drop and compressor response, not motor power alone. Match the vessel pressure rating to the installation. Have a qualified installer confirm support, protective devices, condensate management and inspection requirements. An air receiver does not produce additional compressed air — if consumption consistently exceeds compressor capacity, a larger receiver cannot resolve the underlying shortfall on its own.",
    uses: [
      [
        "Manufacturing and engineering plants",
        "Buffering changes in demand across multiple pneumatic workstations.",
      ],
      [
        "Automotive assembly",
        "Supporting air-powered tools and machinery that operate in cycles.",
      ],
      [
        "Fabrication workshops",
        "Supplying reserve air for short periods of simultaneous tool use.",
      ],
      [
        "Packaging and plastics",
        "Helping manage variations in air usage between machine cycles.",
      ],
      [
        "Industrial utility rooms",
        "Providing central or appropriately located storage in a compressed air network.",
      ],
    ],
    system:
      "An air receiver upstream of a dryer is often called a wet receiver. Some condensate may collect as air cools inside it. Storage downstream of air treatment holds already treated air and can help provide a reserve for short demand surges. The choice of location, volume and arrangement should account for dryer capacity and required air quality. A receiver can collect some liquid moisture but does not replace a dryer or line filter. Pair the TA Series with a VAYU fixed-speed or variable-speed compressor, refrigerated dryer and downstream filtration as required.",
    compare: [
      ["Location", "Upstream of dryer (wet)", "Downstream of treatment (dry)"],
      ["Air quality", "May collect condensate", "Holds already treated air"],
      ["Best for", "Compressor buffering", "Point-of-use reserve"],
      ["Note", "Does not replace dryer", "Does not replace dryer"],
    ],
    faqs: [
      [
        "What is an air receiver tank used for?",
        "It stores compressed air under pressure to help meet short-term changes in demand, support compressor controls and reduce sudden pressure variation in a properly designed system.",
      ],
      [
        "What capacities are available in the VAYU TA Series?",
        "VAYU lists 500-litre and 1,000-litre vertical air receivers, each with maximum working pressure options of 10 and 12.5 bar.",
      ],
      [
        "Is a larger air receiver always better?",
        "No. Storage must match the demand pattern, permitted pressure variation, operating controls and available installation space. Oversizing may add unnecessary cost and space requirements.",
      ],
      [
        "Does an air receiver remove moisture from compressed air?",
        "Some condensed water can collect inside the vessel, but the tank does not control pressure dew point or remove fine contaminants. Drying and filtration may still be necessary.",
      ],
      [
        "How do I maintain a compressed air receiver?",
        "Follow the vessel manufacturer's inspection and drainage instructions and ensure required pressure protection and periodic examinations are handled by competent personnel. Do not modify the pressure vessel without proper engineering approval.",
      ],
    ],
    quote: {
      title: "Get a Quote for Your VAYU Air Receiver",
      text: "Share your compressor capacity, pressure, demand pattern and site layout with EutAir. Our New Delhi team can discuss suitable 500-litre or 1,000-litre options and supporting system equipment. Call +91 97171 59766 / WhatsApp +91 95829 11766 / sales@eutair.com",
    },
  },

  "filters": {
    type: "Downstream",
    category: "Air Treatment",
    name: "Compressed Air Line Filter",
    seo: {
      title: "VAYU Downstream Compressed Air Line Filters | EutAir",
      description:
        "Explore VAYU compressed air line filters in FP, FF and FC grades, 29–281 CFM at 7 bar. Compare filtration ratings and request a quote for your air system.",
      canonical: "/filters",
      keywords: [
        "Compressed Air Line Filter",
        "VAYU downstream line filters",
        "compressed air filter",
        "FP pre-filter",
        "FF fine filter",
        "FC activated carbon filter",
        "industrial air line filter",
        "pneumatic air filter",
      ],
    },
    contact: {
      email: "sales@eutair.com",
      phone: "+91 97171 59766",
      tel: "+919717159766",
      whatsapp: "919582911766",
    },
    hero: {
      watermark: "VAYU",
      title: "VAYU Downstream Compressed Air Line Filters",
      text: "VAYU downstream line filters help protect pneumatic tools, valves and equipment against selected contaminants. Choose pre-filters, fine filters or activated carbon filters with listed flow capacities of 29–281 CFM at 7 bar and a maximum operating pressure of 16 bar.",
      company:
        "EutAir Equipments LLP helps select compressed air line filters for new installations or replacements based on pressure, airflow, inlet conditions and required air quality.",
      image: "/machine%20(4).webp",
      alt: "VAYU downstream compressed air line filter housing with drain connection",
      cards: [
        {
          title: "29–281 CFM at 7 bar",
          text: "Six housing sizes across FP, FF and FC grades.",
        },
        {
          title: "Up to 16 bar operating pressure",
          text: "Pre-filter, fine filter and activated carbon options.",
        },
      ],
    },
    highlights: {
      title: "Cleaner Compressed Air for Downstream Equipment",
      text: "Compressed air networks can contain airborne dust, corrosion debris, moisture droplets and lubricant carryover. These contaminants may interfere with equipment or production and increase maintenance needs. Depending on its media, a downstream line filter can retain particles, coalesce liquid aerosols for separation or adsorb oil vapour. VAYU offers three grades for different requirements.",
      power: "29–281 CFM",
      pressure: "Up to 16 bar",
      features: [
        [
          "Selected contaminant removal",
          "Filter grades address particles, aerosols or oil vapour according to their intended purpose.",
        ],
        [
          "Low-pressure-drop design",
          "Helps limit the resistance added by filtration when the element is correctly sized and maintained.",
        ],
        [
          "Suitable filter media",
          "VAYU lists micro-glass nanofibre technology within its filter range.",
        ],
        [
          "Choice of housing sizes",
          "Six capacity options allow selection around actual air consumption.",
        ],
        [
          "Equipment protection",
          "Appropriate filtration can help reduce contamination-related issues in valves, tools and other equipment.",
        ],
        [
          "Grade selection first",
          "Choose the filter grade according to the type of contamination that needs to be controlled, then select the housing size for appropriate air capacity.",
        ],
      ],
    },
    steps: [
      [
        "Inlet",
        "Compressed air enters the filter housing from the upstream system.",
      ],
      [
        "Filtration",
        "Media retains particles, coalesces aerosols or adsorbs oil vapour according to grade.",
      ],
      [
        "Separation / drainage",
        "Collected liquid is separated and discharged through a drain.",
      ],
      [
        "Outlet",
        "Treated air continues to the next stage or point of use.",
      ],
    ],
    pressures: [7],
    groups: [],
    // grades describe the three filter types; models list the six housing sizes available for all grades
    grades: [
      {
        name: "FP pre-filter",
        particle: "1 micron",
        oil: "0.1 mg/m³",
        temp: "80°C",
        interval: "3,000 hours or six months",
      },
      {
        name: "FF fine filter",
        particle: "0.1 micron",
        oil: "0.01 mg/m³",
        temp: "80°C",
        interval: "3,000 hours or six months",
      },
      {
        name: "FC activated carbon",
        particle: "—",
        oil: "0.003 mg/m³",
        temp: "50°C",
        interval: "Six months",
      },
    ],
    models: [
      {
        name: "FP/FF/FC 29",
        cfm: 29,
        outlet: "¼″",
        size: "87 × 80 × 179",
        bar: 16,
      },
      {
        name: "FP/FF/FC 41",
        cfm: 41,
        outlet: "⅜″",
        size: "87 × 80 × 179",
        bar: 16,
      },
      {
        name: "FP/FF/FC 68",
        cfm: 68,
        outlet: "½″",
        size: "87 × 80 × 249",
        bar: 16,
      },
      {
        name: "FP/FF/FC 112",
        cfm: 112,
        outlet: "¾″",
        size: "121 × 130 × 285",
        bar: 16,
      },
      {
        name: "FP/FF/FC 181",
        cfm: 181,
        outlet: "1″",
        size: "121 × 130 × 385",
        bar: 16,
      },
      {
        name: "FP/FF/FC 281",
        cfm: 281,
        outlet: "1½″",
        size: "121 × 130 × 485",
        bar: 16,
      },
    ],
    modelNote:
      "The manufacturer lists housing dimensions as A, B and H; refer to the model drawing for interpretation. Specifications may change. All listed housing sizes have a maximum operating pressure of 16 bar. The flow figures are specified at 7 bar. Confirm corrected flow capacity, inlet temperature, element grade, differential pressure and compatibility with the selected installation.",
    sizingNote:
      "Do not select by connection size alone. An undersized housing can increase pressure loss; an unsuitable grade may not address the contamination. A typical arrangement may use a pre-filter to protect a refrigerated air dryer and additional downstream filtration. Monitor filter pressure difference and follow manufacturer replacement instructions. Listed oil carryover figures do not guarantee oil-free air or a particular ISO 8573-1 class at the point of use; sensitive processes require separate verification.",
    uses: [
      [
        "General engineering and workshops",
        "Evaluate basic filtration for pneumatic tools and equipment.",
      ],
      [
        "Automotive and fabrication",
        "Review oil and particle control needs for paint-related and finishing processes.",
      ],
      [
        "Packaging and plastics",
        "Choose treatment to match the air quality required at machine inlets.",
      ],
      [
        "Production utilities",
        "Select staged treatment according to the needs of each distribution line.",
      ],
    ],
    system:
      "A typical arrangement may use a pre-filter to protect a refrigerated air dryer and additional downstream filtration. Dryers control moisture vapour, filters target selected contaminants, and carbon treatment needs suitable upstream treatment. Pair VAYU line filters with a VAYU compressor, air receiver and refrigerated dryer according to the required air quality.",
    compare: [
      ["Grade", "FP pre-filter", "FF fine filter", "FC carbon"],
      ["Particle rating", "1 micron", "0.1 micron", "—"],
      ["Max oil carryover", "0.1 mg/m³", "0.01 mg/m³", "0.003 mg/m³"],
      ["Max inlet temp", "80°C", "80°C", "50°C"],
      ["Replace interval", "3,000 h / 6 mo", "3,000 h / 6 mo", "6 months"],
    ],
    faqs: [
      [
        "What is a downstream line filter for an air compressor?",
        "It is a compressed air treatment component installed after compression to remove selected contaminants such as particles, liquid aerosols or oil vapour, depending on its filter grade.",
      ],
      [
        "What is the difference between FP, FF and FC filters?",
        "FP provides initial filtration, FF offers finer particle and aerosol filtration, and FC uses activated carbon for oil vapour reduction. The grades may be combined as required by the air system.",
      ],
      [
        "Can a line filter replace an air dryer?",
        "No. Filters may remove liquid aerosols or particles; a dryer controls the moisture content and pressure dew point of compressed air. Many systems require both.",
      ],
      [
        "How often should a VAYU filter element be replaced?",
        "VAYU lists 3,000 operating hours or six months, whichever comes first, for FP and FF elements, and six months for FC. Operating conditions may require earlier replacement.",
      ],
      [
        "How do I get a VAYU line filter price?",
        "Share the compressor airflow, pressure, existing filter size and air quality requirement with our team. Pricing depends on the grade, housing size and replacement or installation scope.",
      ],
    ],
    quote: {
      title: "Request a Quote for VAYU Downstream Filters",
      text: "Discuss your air treatment requirement with EutAir in New Delhi. We can help shortlist a suitable filter and evaluate companion VAYU refrigerated air dryers for your system. Call +91 97171 59766 / WhatsApp +91 95829 11766 / sales@eutair.com",
    },
  },
};
