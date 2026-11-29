package com.polarscience.portal.seed;

import com.polarscience.portal.entity.*;
import com.polarscience.portal.enums.*;
import com.polarscience.portal.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final ResearchContentRepository researchRepository;
    private final MediaContentRepository mediaRepository;
    private final LearningResourceRepository learningRepository;
    private final QuizRepository quizRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      ResearchContentRepository researchRepository,
                      MediaContentRepository mediaRepository,
                      LearningResourceRepository learningRepository,
                      QuizRepository quizRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.researchRepository = researchRepository;
        this.mediaRepository = mediaRepository;
        this.learningRepository = learningRepository;
        this.quizRepository = quizRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            logger.info("Database already seeded. Skipping initialization.");
            return;
        }

        logger.info("Seeding initial demo data for PolarScience SIH 2026 portal...");

        // 1. Seed Users
        User admin = new User("admin", "admin@polarscience.gov.in", passwordEncoder.encode("Admin@123"),
                "Dr. Rajesh Verma (Admin)", RoleName.ROLE_ADMIN, "MoES / NCPOR Headquarters");
        admin.setDesignation("Chief Scientific Administrator");
        userRepository.save(admin);

        User researcher = new User("drsharma", "dr.sharma@ncpor.res.in", passwordEncoder.encode("Researcher@123"),
                "Dr. Priya Sharma", RoleName.ROLE_RESEARCHER, "National Centre for Polar and Ocean Research (NCPOR)");
        researcher.setDesignation("Lead Glaciologist & Expedition Leader");
        userRepository.save(researcher);

        User teacher = new User("teacher", "teacher@education.gov.in", passwordEncoder.encode("Teacher@123"),
                "Prof. Arvind Swaminathan", RoleName.ROLE_TEACHER, "Delhi Public School & Science Outreach Network");
        teacher.setDesignation("Senior Environmental Educator");
        userRepository.save(teacher);

        User student = new User("student", "student@polarscience.edu", passwordEncoder.encode("Student@123"),
                "Ananya Deshmukh", RoleName.ROLE_STUDENT, "Indian Institute of Science Education and Research (IISER)");
        student.setDesignation("M.Sc. Earth & Ocean Sciences Scholar");
        userRepository.save(student);

        // 2. Seed Research Reports (10+ reports)
        seedResearchReports(researcher);

        // 3. Seed Scientific Datasets (8+ datasets)
        seedDatasets(researcher);

        // 4. Seed Publications & Research Papers (16+ items)
        seedPublicationsAndPapers(researcher);

        // 5. Seed Media Gallery (15+ photos, 8+ videos)
        seedMedia();

        // 6. Seed Learning Resources (10+ items)
        seedLearningResources();

        // 7. Seed Quizzes (5 quizzes)
        seedQuizzes();

        logger.info("PolarScience portal database seeded successfully with comprehensive polar datasets, reports, media, and quizzes!");
    }

    private void seedResearchReports(User researcher) {
        List<ResearchContent> reports = Arrays.asList(
                createItem(
                        "Antarctic Expedition Report 2026: 45th Indian Scientific Expedition to Antarctica",
                        "Official expedition compilation covering scientific operations at Bharati and Maitri stations. Details the thermodynamic regime of coastal fast-ice, upper atmospheric meteorology, subglacial lake exploration, and the logistical deployment of autonomous snow vehicles across the Polar Plateau.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE, 2026,
                        "Dr. Priya Sharma, Dr. N. K. Sengupta", "NCPOR / MoES",
                        "Antarctic, Expedition Report, Bharati Station, Maitri, Glaciology, Meteorology, Cryosphere",
                        "https://ncpor.res.in/reports/ISEA-45-Final-Report.pdf",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1420L, 385L, researcher,
                        "The 45th Indian Scientific Expedition to Antarctica (ISEA) successfully completed a 120-day intensive observation campaign between December 2025 and April 2026. Scientific teams deployed across Larsemann Hills and Schirmacher Oasis recorded a mean summer air temperature anomaly of +0.42°C relative to the 1990-2020 climatological baseline. Cryospheric ice core drilling down to 180 meters revealed distinct volcanic ash marker horizons corresponding to historical sub-Antarctic eruptions. Automated Weather Stations (AWS) continuously captured katabatic wind spikes surpassing 94 knots during blizzard events. Basal ice shelf melt rates under the Dronning Maud Land ice shelves were measured using phase-sensitive radar (pRES), establishing critical boundary constraints for prognostic sea-level rise models."
                ),
                createItem(
                        "Bharati Station Research Activities & Cryospheric Baseline Report 2025",
                        "Annual technical report reviewing continuous observations from Bharati Station in Larsemann Hills, East Antarctica. Encompasses atmospheric trace gases, geomagnetic pulsations, marine biology in Prydz Bay, and satellite data reception operations.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.METEOROLOGY, 2025,
                        "Dr. S. K. Mahapatra, Dr. R. K. Singh", "NCPOR",
                        "Bharati Station, Larsemann Hills, Trace Gases, Prydz Bay, Geomagnetism",
                        "https://ncpor.res.in/reports/Bharati-Baseline-2025.pdf",
                        "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 980L, 215L, researcher,
                        "Bharati Station continued its round-the-year automated observations throughout the 2024-2025 polar winter. Multi-wavelength lidar soundings demonstrated polar stratospheric cloud (PSC) formations occurring at altitudes between 16 and 22 km during the late winter vortex cooling period. Surface ozone monitoring demonstrated episodic ozone depletion events during springtime bromine activation cycles. Marine bio-optical sensors deployed in coastal polynyas indicated heightened primary productivity driven by micro-nutrient glacial runoff."
                ),
                createItem(
                        "Himadri Arctic Research Station Atmospheric Aerosol & Climate Report",
                        "Detailed scientific findings from the multi-season observation campaign at Himadri Station, Ny-Ålesund, Svalbard (79°N). Investigates black carbon aerosol transport, cloud condensation nuclei, and fjord hydrography.",
                        ContentType.REPORT, PolarRegion.ARCTIC, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "Dr. Archana Dayal, Dr. Anand Kumar", "NCPOR & MoES",
                        "Arctic, Himadri, Svalbard, Aerosols, Black Carbon, Ny-Ålesund",
                        "https://ncpor.res.in/reports/Himadri-Aerosol-2025.pdf",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1140L, 310L, researcher,
                        "Long-term ambient aerosol measurements conducted at Himadri station revealed that equivalent black carbon (eBC) mass concentrations peaked at 184 ng/m³ during spring haze periods, originating from Eurasian long-range transport pathways. Optical depth measurements in Kongsfjorden correlated with increasing open-water duration and retreating glacial fronts, driving local radiative forcing shifts."
                ),
                createItem(
                        "Temperature Variation in Antarctic Region: 40-Year Climatological Climatology",
                        "Synthesizes four decades of surface and tropospheric temperature telemetry collected at Maitri Station (Schirmacher Oasis) and Bharati Station. Evaluates warming gradients across East versus West Antarctica.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE, 2026,
                        "Dr. M. Ravichandran, Dr. Priya Sharma", "Ministry of Earth Sciences",
                        "Antarctic temperature, Climate Change, Long Term Climatology, Maitri Station, Schirmacher Oasis",
                        "https://ncpor.res.in/reports/Antarctic-Temp-40Yr-Synthesis.pdf",
                        "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 2380L, 640L, researcher,
                        "Analysis of 40 years of homogenized temperature records (1985-2025) from India's Maitri station indicates a statistically significant warming trend of +0.18°C per decade during the austral winter months. Surface temperature anomalies were strongly teleconnected with Southern Annular Mode (SAM) positive polarity indices. East Antarctic continental stations exhibited marked resilience compared to the Antarctic Peninsula, though coastal peripheral ice shelves experienced increased melt-freeze days."
                ),
                createItem(
                        "Southern Ocean Hydrographic Expedition & Carbon Flux Assessment",
                        "Cruise report of the 13th Southern Ocean Scientific Expedition aboard Research Vessel Sagar Nidhi. Studies the biogeochemical flux across the Sub-Tropical and Polar Fronts down to 66°S.",
                        ContentType.REPORT, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2025,
                        "Dr. B. K. Jena, Dr. T. Meloth", "NCPOR / NIOT",
                        "Southern Ocean, Carbon Flux, Hydrography, Sagar Nidhi, ACC, Oceanography",
                        "https://ncpor.res.in/reports/SOE-13-CruiseReport.pdf",
                        "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 870L, 190L, researcher,
                        "During the austral summer 2024-2025, CTD profiling and underway pCO2 measurements across transects from 40°S to 66°S mapped the uptake of anthropogenic carbon. The Sub-Antarctic Zone acted as a dominant net sink of carbon dioxide, with mean air-sea fluxes of -2.8 mol C/m²/year, whereas upwelling Circumpolar Deep Water south of the Polar Front showed localized outgassing."
                ),
                createItem(
                        "Polar Marine Biodiversity Report: Prydz Bay and Antarctic Coastal Benthos",
                        "Comprehensive taxonomic and metagenomic survey of benthic and pelagic marine species sampled during polar operations. Highlights cold-active metabolic enzymes and novel krill population dynamics.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.MARINE_BIOLOGY, 2025,
                        "Dr. K. P. Krishnan, Dr. Meena Agrawal", "NCPOR",
                        "Marine Biology, Prydz Bay, Krill, Benthos, Biodiversity, Cold Enzymes",
                        "https://ncpor.res.in/reports/Polar-Marine-Biodiversity-2025.pdf",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1250L, 420L, researcher,
                        "Metabarcoding of environmental DNA (eDNA) water samples collected across 48 coastal stations in Prydz Bay revealed 312 distinct eukaryotic operational taxonomic units (OTUs). Benthic community structure was dominated by hexactinellid sponges and bryozoans. Krill swarms exhibited high resilience to microplastic ingestion at baseline levels."
                ),
                createItem(
                        "IndARC Underwater Mooring Observatory: Arctic Kongsfjorden Timeseries",
                        "Technical and oceanographic report detailing 10 consecutive years of real-time hydrographic data from IndARC, India's deep-water ocean observatory moored in Kongsfjorden, High Arctic.",
                        ContentType.REPORT, PolarRegion.ARCTIC, ResearchArea.OCEANOGRAPHY, 2025,
                        "Dr. K. P. Sanjeev, Dr. Thamban Meloth", "NCPOR",
                        "IndARC, Arctic Observatory, Kongsfjorden, Mooring, Timeseries, Ocean Currents",
                        "https://ncpor.res.in/reports/IndARC-Decadal-Report.pdf",
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1590L, 512L, researcher,
                        "The IndARC subsurface mooring, operational since July 2014 at a depth of 192 meters in Kongsfjorden, captured intense warm-water intrusion events during mid-winter months. Atlantic Water inflow into the fjord has transformed Kongsfjorden from an Arctic-dominated to an Atlantic-influenced marine environment, altering seasonal sea ice formation cycles."
                ),
                createItem(
                        "Himalayan Cryospheric Expedition Report: Chandra Basin Glacier Mass Balance",
                        "Field report tracking snow accumulation, ablation stakes, and ice velocity across Batal, Chhota Shigri, and Hamtah glaciers in the Lahaul-Spiti valley, Western Himalayas (the Third Pole).",
                        ContentType.REPORT, PolarRegion.HIMALAYA_CRYOSPHERE, ResearchArea.GLACIOLOGY, 2025,
                        "Dr. Parmanand Sharma, Dr. Bhanu Pratap", "NCPOR Himansh Station",
                        "Himalayas, Third Pole, Glacier Mass Balance, Himansh Station, Western Himalayas",
                        "https://ncpor.res.in/reports/Himalaya-MassBalance-2025.pdf",
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 940L, 260L, researcher,
                        "Glaciological monitoring conducted from the high-altitude Himansh research station (4,080 m a.s.l.) indicated a negative annual geodetic mass balance of -0.62 meters water equivalent (m w.e.) for monitored glaciers in the Chandra basin during the 2024-2025 balance year. Ground-penetrating radar profiling mapped bedrock topography and internal debris stratification."
                ),
                createItem(
                        "Geological Evolution of Dronning Maud Land: Sør Rondane and Wohlthat Mountain Traces",
                        "Petrological, geochemical, and geochronological study of high-grade metamorphic granulite terrains in East Antarctica. Traces ancient Gondwana supercontinent reconstructions with Peninsular India.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.GEOLOGY, 2024,
                        "Dr. Amit Dharwadkar, Dr. S. Pant", "Geological Survey of India / NCPOR",
                        "Geology, Gondwana, Petrology, Dronning Maud Land, Metamorphic, Geochronology",
                        "https://ncpor.res.in/reports/Geology-DML-GSI-2024.pdf",
                        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 780L, 145L, researcher,
                        "Zircon U-Pb geochronology of charnockites and granulite facies rocks from the Wohlthat Mountains yielded metamorphic crystallization ages between 530 and 580 Ma, confirming direct structural and tectonic correlation with the Eastern Ghats Belt of India within the Kuunga-Gondwana collisional orogeny."
                ),
                createItem(
                        "Ice Core Climate Analysis: Millennial Isotope Signatures from Central Dronning Maud Land",
                        "Deep ice core retrieval and ultra-clean geochemical analysis assessing stable water isotopes (δ18O and δD) over the past 2,000 years. Reconstructs historical snow accumulation rates and southern hemispheric atmospheric circulation.",
                        ContentType.REPORT, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2026,
                        "Dr. Thamban Meloth, Dr. Mahalinganathan K.", "NCPOR Ice Core Laboratory",
                        "Ice Core, Stable Isotopes, Paleo-climate, Snow Accumulation, Dronning Maud Land",
                        "https://ncpor.res.in/reports/IceCore-Isotope-2026.pdf",
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1780L, 590L, researcher,
                        "A 140-meter ice core drilled at an altitude of 2,700 m in Central Dronning Maud Land provided an uninterrupted high-resolution archive of past precipitation chemistry. Strong decadal periodicity in methane sulfonic acid (MSA) demonstrated past marine biogenic productivity fluctuations driven by sea ice extent variations in the Weddell and Lazarev Seas."
                )
        );

        researchRepository.saveAll(reports);
    }

    private void seedDatasets(User researcher) {
        List<ResearchContent> datasets = Arrays.asList(
                createItem(
                        "Antarctic Sea Surface Temperature and Salinity Dynamics Dataset 2024-2025",
                        "Standardized observational dataset of daily oceanographic CTD casts, salinity measurements, and thermal gradients collected along the transit route from Goa to Bharati Station.",
                        ContentType.DATASET, PolarRegion.ANTARCTICA, ResearchArea.OCEANOGRAPHY, 2025,
                        "Ocean Sciences Group", "NCPOR",
                        "Antarctic temperature, CTD, Salinity, Southern Ocean, Sea Surface Temperature, Open Data",
                        "https://ncpor.res.in/datasets/CTD-SST-2024-2025.csv",
                        "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1850L, 720L, researcher,
                        "Dataset includes 4,200 hydrographic CTD soundings from surface down to 2,000 meters depth. Variables include: depth (m), practical salinity (PSU), in-situ temperature (°C), dissolved oxygen (μmol/kg), and beam attenuation coefficient. Format: NetCDF / CSV."
                ),
                createItem(
                        "Maitri Station Automated Weather Station (AWS) Meteorological Telemetry Matrix",
                        "Continuous 10-minute meteorological parameters from AWS-Maitri: air temperature, atmospheric pressure, relative humidity, wind velocity, and global solar irradiance.",
                        ContentType.DATASET, PolarRegion.ANTARCTICA, ResearchArea.METEOROLOGY, 2026,
                        "Atmospheric Observations Wing", "NCPOR / IMD",
                        "Meteorology, AWS, Air Temperature, Wind Speed, Solar Radiation, Maitri Station",
                        "https://ncpor.res.in/datasets/Maitri-AWS-10Min-2025-2026.zip",
                        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1420L, 510L, researcher,
                        "High-frequency time series dataset covering January 2024 to February 2026. Sensor calibration complies with WMO polar standards. Quality controlled with automated flag matrices for frost accretion events."
                ),
                createItem(
                        "Southern Ocean Hydrographic CTD Profile Matrix (40°S to 70°S)",
                        "Calibrated temperature, potential density, and dissolved inorganic carbon measurements collected along the 57.5°E meridian across the Southern Ocean.",
                        ContentType.DATASET, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2025,
                        "Marine Biogeochemistry Division", "NCPOR",
                        "Southern Ocean, CTD, Density, DIC, Carbon Sink, Water Mass Analysis",
                        "https://ncpor.res.in/datasets/SouthernOcean-CTD-57E.nc",
                        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 990L, 340L, researcher,
                        "Covers transects through the Subtropical Front (STF), Subantarctic Front (SAF), and Polar Front (PF). Quality verified against WOCE / GO-SHIP international cruise standards."
                ),
                createItem(
                        "Ny-Ålesund Arctic Aerosol Optical Depth (AOD) & Black Carbon Radiative Timeseries",
                        "Ground-based sun photometer and multi-angle absorption photometer (MAAP) observations recorded at Himadri station, Svalbard.",
                        ContentType.DATASET, PolarRegion.ARCTIC, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "Arctic Atmospheric Group", "NCPOR",
                        "Arctic, Aerosols, AOD, Black Carbon, Ny-Alesund, Radiative Forcing",
                        "https://ncpor.res.in/datasets/Himadri-AOD-BC-2024.csv",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 870L, 290L, researcher,
                        "Spectral aerosol optical depth measured at 340, 380, 440, 500, 675, 870, and 1020 nm wavelengths. Includes calculated Angstrom exponent and single scattering albedo."
                ),
                createItem(
                        "Indian Polar Satellite Altimetry Sea Ice Thickness Matrix (Antarctic & Arctic)",
                        "Satellite-derived sea ice thickness and freeboard estimates derived from SAR altimetry, validated with in-situ helicopter electromagnetic ice sounding surveys.",
                        ContentType.DATASET, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2025,
                        "Polar Remote Sensing Laboratory", "NCPOR / SAC-ISRO",
                        "Sea Ice Thickness, Satellite Altimetry, Remote Sensing, CryoSat, ISRO, Cryosphere",
                        "https://ncpor.res.in/datasets/Polar-SeaIce-Thickness-Grid.nc",
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1680L, 630L, researcher,
                        "Gridded polar sea ice thickness product on a 25 km polar stereographic projection. Validated against in-situ drill hole thickness measurements around Bharati and Maitri stations."
                ),
                createItem(
                        "Antarctic Surface UV Radiation & Stratospheric Ozone Depletion Dataset",
                        "Spectral ultraviolet radiation (UV-A, UV-B) and Dobson total ozone column measurements recorded during austral spring ozone hole depletion cycles.",
                        ContentType.DATASET, PolarRegion.ANTARCTICA, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "Upper Atmospheric Physics Unit", "NCPOR",
                        "Ozone Hole, UV Radiation, Stratosphere, Dobson, Polar Night, Solar UV",
                        "https://ncpor.res.in/datasets/Antarctic-Ozone-UV-Timeseries.csv",
                        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1120L, 410L, researcher,
                        "Covers annual ozone minimum records and erythemal UV index monitoring. Contains daily Dobson spectrophotometer readings and satellite cross-validation flags."
                ),
                createItem(
                        "Western Himalaya Himansh Station Glacier Melt Runoff & Hydrological Dataset",
                        "Discharge gauge telemetry, suspended sediment concentration, and meltwater hydrochemistry from the proglacial stream of the Chhota Shigri glacier.",
                        ContentType.DATASET, PolarRegion.HIMALAYA_CRYOSPHERE, ResearchArea.GLACIOLOGY, 2025,
                        "Himalayan Cryosphere Division", "NCPOR",
                        "Himalayan Hydrology, Meltwater Runoff, Chhota Shigri, Himansh, Discharge",
                        "https://ncpor.res.in/datasets/Himansh-GlacierRunoff-2024.csv",
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 930L, 275L, researcher,
                        "Daily discharge rates in cubic meters per second (m³/s), water temperature, electrical conductivity, and stable oxygen-18 isotope compositions of melt runoff."
                ),
                createItem(
                        "Prydz Bay Coastal Phytoplankton Pigment HPLC Analysis Dataset",
                        "High-Performance Liquid Chromatography (HPLC) pigment biomarker concentrations: Chlorophyll-a, Fucoxanthin, 19'-hexanoyloxyfucoxanthin, and Zeaxanthin.",
                        ContentType.DATASET, PolarRegion.ANTARCTICA, ResearchArea.MARINE_BIOLOGY, 2025,
                        "Polar Marine Ecology Lab", "NCPOR",
                        "Phytoplankton, HPLC, Chlorophyll, Primary Productivity, Prydz Bay, Marine Ecology",
                        "https://ncpor.res.in/datasets/PrydzBay-HPLC-Pigments.csv",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 760L, 210L, researcher,
                        "Profiles sampled at 5 depths within the photic zone across 30 oceanographic stations during the austral summer bloom period."
                )
        );

        researchRepository.saveAll(datasets);
    }

    private void seedPublicationsAndPapers(User researcher) {
        List<ResearchContent> publications = Arrays.asList(
                createItem(
                        "Impact of Sea Ice on Global Climate: Decoupling the Polar-Tropical Teleconnections",
                        "Peer-reviewed study examining the thermodynamic and mechanical feedback mechanisms between Antarctic and Arctic sea ice retreat and tropical monsoon moisture flux.",
                        ContentType.PUBLICATION, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE, 2025,
                        "Dr. Priya Sharma, Dr. M. Ravichandran", "Journal of Geophysical Research: Atmospheres",
                        "Impact of Sea Ice on Global Climate, Teleconnections, Monsoon, Polar Warming, Cryosphere",
                        "https://doi.org/10.1029/polarscience.2025.041",
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 2150L, 620L, researcher,
                        "This paper presents empirical and coupled modeling evidence demonstrating that anomalous declines in Southern Ocean sea ice extent induce planetary Rossby wave trains that propagate equatorward, modulating sea surface temperature gradients across the tropical Indian Ocean and influencing the timing of the Indian monsoon onset."
                ),
                createItem(
                        "Antarctic Ocean Circulation Study: Deep Water Formation and Thermohaline Stability",
                        "Investigates the convective formation of Antarctic Bottom Water (AABW) in coastal polynyas and its northward export into the Indian and Pacific ocean abyssal basins.",
                        ContentType.RESEARCH_PAPER, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2026,
                        "Dr. B. K. Jena, Dr. S. K. Mahapatra", "Ocean Science Frontiers",
                        "Antarctic Ocean Circulation Study, AABW, Thermohaline, Deep Water, Southern Ocean",
                        "https://doi.org/10.1016/polar.oceansci.2026.11",
                        "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1780L, 480L, researcher,
                        "Mooring observations deployed at the continental slope off Princess Elizabeth Land show a 12% freshening trend in bottom water over the last decade, driven by accelerated basal melting of fringing ice shelves."
                ),
                createItem(
                        "Cryosphere-Climate Interaction: Albedo Feedback Loops in the Larsemann Hills",
                        "High-resolution drone and spectroradiometric analysis evaluating changes in snow grain metamorphism and surface solar reflectance during polar summer melt cycles.",
                        ContentType.RESEARCH_PAPER, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2025,
                        "Dr. Priya Sharma, Dr. Anand Kumar", "Polar Science Journal",
                        "Cryosphere, Albedo Feedback, Larsemann Hills, Bharati Station, Glaciology",
                        "https://doi.org/10.1007/s10236-025-0142",
                        "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1340L, 390L, researcher,
                        "Surface albedo dropped from 0.86 to 0.58 during active melt events, increasing absorbed solar radiation by 42 W/m² and accelerating supra-glacial melt pond formation."
                ),
                createItem(
                        "Extremophilic Microbial Ecology of Polar Cryoconite Holes and Permafrost Soils",
                        "Metagenomic sequencing of psychrophilic bacteria and fungi thriving in ice cryoconite holes around Schirmacher Oasis and Ny-Ålesund.",
                        ContentType.RESEARCH_PAPER, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY, 2025,
                        "Dr. K. P. Krishnan, Dr. Vandana Roy", "Extremophiles & Polar Ecology",
                        "Microbial Ecology, Cryoconite, Psychrophiles, Genomics, Permafrost, Schirmacher",
                        "https://doi.org/10.1093/femsec/fiaa212",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1100L, 295L, researcher,
                        "Discovered 14 novel strains of cold-active protease-producing bacteria capable of sustaining enzymatic reactions down to -15°C, with significant potential for industrial biotechnology and astrobiological analogs."
                ),
                createItem(
                        "Southern Ocean Eddy Flux Dynamics and Heat Transport toward Antarctic Ice Shelves",
                        "Satellite altimetry and Argo float profiling mapping mesoscale eddy kinetic energy in the Antarctic Circumpolar Current and its role in delivering warm water to ice cavities.",
                        ContentType.PUBLICATION, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2025,
                        "Dr. N. K. Sengupta, Dr. B. K. Jena", "Geophysical Research Letters",
                        "Southern Ocean, Mesoscale Eddies, Heat Transport, Ice Shelf Melting, ACC",
                        "https://doi.org/10.1029/2024GL108920",
                        "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1450L, 380L, researcher,
                        "Eddy heat transport across the southern boundary of the ACC was found to exceed mean-flow transport by a factor of 3, acting as the primary vector for basal thermal erosion of ice tongues."
                ),
                createItem(
                        "Arctic Sea Ice Decline and Its Teleconnections to the Indian Summer Monsoon",
                        "Numerical simulation study using CMIP6 climate models investigating how Barents-Kara sea ice depletion alters upper-tropospheric stationary wave trains over Eurasia.",
                        ContentType.RESEARCH_PAPER, PolarRegion.ARCTIC, ResearchArea.CLIMATE, 2025,
                        "Dr. Archana Dayal, Dr. M. Ravichandran", "Climate Dynamics",
                        "Arctic Sea Ice, Indian Summer Monsoon, Teleconnection, Climate Modeling, CMIP6",
                        "https://doi.org/10.1007/s00382-025-07119",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 2890L, 810L, researcher,
                        "Identified a delayed teleconnection mechanism where early autumn Arctic sea ice loss modulates winter snow cover over the Tibetan Plateau, ultimately weakening the land-sea thermal contrast required for robust Indian summer monsoon rainfall."
                ),
                createItem(
                        "Ice Sheet Modeling of the Amery Ice Shelf and East Antarctic Glacier Drainage",
                        "High-resolution finite-element simulation of the Lambert Glacier-Amery Ice Shelf system, modeling calving front stability and rift propagation.",
                        ContentType.RESEARCH_PAPER, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2026,
                        "Dr. Priya Sharma, Dr. Thamban Meloth", "The Cryosphere Discussions",
                        "Amery Ice Shelf, Lambert Glacier, Calving, Ice Dynamics, Finite Element, Glaciology",
                        "https://doi.org/10.5194/tc-2026-104",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1620L, 430L, researcher,
                        "Calving dynamics across the Amery Ice Shelf front follow a 60-70 year major cycle. Recent transverse rifting indicates steady progression toward the next tabular iceberg detachment event around 2030."
                ),
                createItem(
                        "Atmospheric Aerosol Characterization over the High Arctic Kongsfjorden",
                        "Physical and chemical characterization of marine aerosol generation versus anthropogenic haze at Ny-Ålesund, Norway.",
                        ContentType.PUBLICATION, PolarRegion.ARCTIC, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "Dr. Anand Kumar, Dr. Archana Dayal", "Atmospheric Environment",
                        "Atmospheric Science, Aerosols, Kongsfjorden, Svalbard, Ny-Alesund, Marine Aerosol",
                        "https://doi.org/10.1016/j.atmosenv.2025.118902",
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 1180L, 320L, researcher,
                        "Marine biogenic non-sea-salt sulfate was the dominant aerosol constituent during summer open-water blooms, contrasting with industrial sulfate dominance during Arctic winter haze."
                ),
                createItem(
                        "NCPOR Institutional Activity: Inauguration of Next-Gen Green Microgrid at Bharati Station",
                        "MoES and NCPOR installed an eco-friendly solar-wind hybrid microgrid at Bharati Station, reducing fossil fuel consumption by 35% in extreme Antarctic conditions.",
                        ContentType.ACTIVITY, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY, 2025,
                        "Director, NCPOR", "Ministry of Earth Sciences (MoES)",
                        "Bharati Station, Green Energy, Microgrid, Sustainable Science, NCPOR Activity",
                        "https://ncpor.res.in/activities/Bharati-Microgrid-2025.pdf",
                        "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80",
                        ApprovalStatus.APPROVED, 820L, 190L, researcher,
                        "The initiative marks India's commitment to the Antarctic Treaty's Protocol on Environmental Protection, deploying specialized low-temperature vertical-axis wind turbines and bifacial solar arrays capable of capturing reflective snow albedo radiation."
                )
        );

        researchRepository.saveAll(publications);
    }

    private void seedMedia() {
        List<MediaContent> mediaList = Arrays.asList(
                createMediaItem(
                        "Antarctic Iceberg Landscape in Prydz Bay",
                        "Majestic cathedral-shaped tabular iceberg drifting in Prydz Bay near India's Bharati station under the midnight sun.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Bharati Research Station at Larsemann Hills",
                        "India's state-of-the-art Antarctic research station Bharati, designed from prefabricated sea containers to withstand blizzards of 200 km/h.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE, 2025,
                        "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Emperor Penguin Colony at Snow Hill Island",
                        "A thriving breeding colony of Emperor penguins nurturing newborn chicks on the Antarctic fast-ice edge.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY, 2026,
                        "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&w=400&q=80",
                        null, "Full HD"
                ),
                createMediaItem(
                        "Aurora Australis over Maitri Station",
                        "Spectacular green and violet Southern Lights shimmering in the polar night sky above India's Maitri station in Schirmacher Oasis.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Himadri Station Ny-Ålesund High Arctic",
                        "India's Arctic research station nestled against the dramatic snow-peaked fjords of Svalbard, Norway at 79°N.",
                        MediaType.PHOTO, PolarRegion.ARCTIC, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Research Vessel Sagar Kanya Navigating Sea Ice",
                        "MoES oceanographic expedition vessel maneuvering through pancake ice in the Southern Ocean during CTD deployments.",
                        MediaType.PHOTO, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2025,
                        "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80",
                        null, "Full HD"
                ),
                createMediaItem(
                        "Ice Core Drilling Operation on Continental Ice Sheet",
                        "Indian glaciologists operating an electro-mechanical deep ice coring drill at 2,700 meters altitude in East Antarctica.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Arctic Polar Bear on Drifting Sea Ice",
                        "An Arctic apex predator traversing pack ice in Kongsfjorden near India's Himadri station.",
                        MediaType.PHOTO, PolarRegion.ARCTIC, ResearchArea.POLAR_ECOLOGY, 2025,
                        "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Southern Ocean Giant Petrel in Flight",
                        "A majestic Southern Giant Petrel gliding effortlessly across stormy sub-Antarctic waves in the Roaring Forties.",
                        MediaType.PHOTO, PolarRegion.SOUTHERN_OCEAN, ResearchArea.MARINE_BIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=400&q=80",
                        null, "Full HD"
                ),
                createMediaItem(
                        "Himansh Research Station, Western Himalayas",
                        "High-altitude cryosphere research station Himansh at 4,080 meters altitude in Spiti, studying Third Pole glaciers.",
                        MediaType.PHOTO, PolarRegion.HIMALAYA_CRYOSPHERE, ResearchArea.GLACIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Humpback Whale Breaching in Polar Waters",
                        "A humpback whale breaching amidst drifting ice floes while feeding on dense krill blooms in the Southern Ocean.",
                        MediaType.PHOTO, PolarRegion.SOUTHERN_OCEAN, ResearchArea.MARINE_BIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Crevasse Field Exploration on Polar Ice Shelf",
                        "Scientists navigating safely through deep glacial crevasse patterns using ground-penetrating radar equipment.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.GEOLOGY, 2025,
                        "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=400&q=80",
                        null, "Full HD"
                ),
                createMediaItem(
                        "Meteorological Radiosonde Balloon Launch at Maitri",
                        "Winter-over meteorologists releasing a hydrogen-filled weather balloon to sound atmospheric profiles up to 30 km altitude.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.METEOROLOGY, 2025,
                        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=400&q=80",
                        null, "Full HD"
                ),
                createMediaItem(
                        "Kongsfjorden Glacier Calving Front, Svalbard",
                        "Tidewater glacier calving massive chunks of ancient blue ice directly into the High Arctic ocean fjord.",
                        MediaType.PHOTO, PolarRegion.ARCTIC, ResearchArea.GLACIOLOGY, 2025,
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),
                createMediaItem(
                        "Weddell Seal Resting on Fast Ice",
                        "A placid Weddell seal basking under the summer sun on coastal ice near India's Bharati station.",
                        MediaType.PHOTO, PolarRegion.ANTARCTICA, ResearchArea.MARINE_BIOLOGY, 2026,
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&q=80",
                        null, "4K UHD"
                ),

                // Polar Videos (8+ videos)
                createMediaItem(
                        "Expedition Documentary: India's Journey to the Frozen Continent",
                        "Complete official documentary chronicling the voyage of Indian scientists aboard icebreaker vessels to Maitri and Bharati stations.",
                        MediaType.VIDEO, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE, 2026,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=600&q=80",
                        "18:24", "1080p HD"
                ),
                createMediaItem(
                        "Virtual Tour of Bharati Station: Life in Antarctica",
                        "Step inside India's futuristic Antarctic research station Bharati. Explore the automated labs, living quarters, green microgrid, and telemetry room.",
                        MediaType.VIDEO, PolarRegion.ANTARCTICA, ResearchArea.METEOROLOGY, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                        "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=600&q=80",
                        "12:15", "4K UHD"
                ),
                createMediaItem(
                        "Ice Core Drilling Process: Unlocking 800,000 Years of Earth History",
                        "Field demonstration of how NCPOR scientists drill, handle, and transport fragile ice core cylinders under -30°C conditions.",
                        MediaType.VIDEO, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=600&q=80",
                        "09:40", "1080p HD"
                ),
                createMediaItem(
                        "Southern Ocean CTD Deployment & Marine Sampling",
                        "Oceanographers aboard Sagar Nidhi lower the 24-bottle Rosette CTD carousel to 3,000 meters in sub-zero polar seas.",
                        MediaType.VIDEO, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
                        "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=80",
                        "07:35", "1080p HD"
                ),
                createMediaItem(
                        "Himadri Station: Science at 79° North in Svalbard",
                        "A captivating showcase of India's year-round scientific investigations into Arctic amplification, atmospheric aerosols, and fjord ecosystems.",
                        MediaType.VIDEO, PolarRegion.ARCTIC, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
                        "14:10", "4K UHD"
                ),
                createMediaItem(
                        "Penguin Colony Behavior & Polar Ecological Adaptations",
                        "Ecological behavioral study documenting Adélie and Emperor penguins coping with shifting fast-ice boundaries.",
                        MediaType.VIDEO, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY, 2026,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
                        "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&w=600&q=80",
                        "11:05", "1080p HD"
                ),
                createMediaItem(
                        "Dancing Skies: Time-Lapse of Aurora Australis",
                        "High-definition celestial time-lapse capturing geomagnetic sub-storms and glowing auroral curtains over the Antarctic ice sheet.",
                        MediaType.VIDEO, PolarRegion.ANTARCTICA, ResearchArea.ATMOSPHERIC_SCIENCE, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
                        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80",
                        "05:50", "4K UHD"
                ),
                createMediaItem(
                        "Himansh Expedition: Monitoring the Glaciers of the Third Pole",
                        "Glaciological survey of Himalayan glaciers in the Chandra basin using ground-penetrating radar and satellite validation.",
                        MediaType.VIDEO, PolarRegion.HIMALAYA_CRYOSPHERE, ResearchArea.GLACIOLOGY, 2025,
                        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
                        "15:30", "1080p HD"
                )
        );

        mediaRepository.saveAll(mediaList);
    }

    private void seedLearningResources() {
        List<LearningResource> resources = Arrays.asList(
                createLearningItem(
                        "Why is Antarctic Sea Ice Important for Global Climate?",
                        LearningCategory.SIMPLIFIED_RESEARCH, DifficultyLevel.BEGINNER,
                        "Discover how polar sea ice acts as Earth's thermal shield, regulates ocean currents, and safeguards planetary weather balance.",
                        "Antarctic sea ice forms when cold salty ocean water freezes at approximately -1.8°C. Although it is only a few meters thick, its massive surface area covers up to 19 million square kilometers at winter peak.\n\n" +
                        "1. The Albedo Effect:\nWhite snow and ice reflect 80-90% of solar radiation directly back into outer space. When sea ice melts, dark ocean water absorbs 90% of that heat, accelerating global warming.\n\n" +
                        "2. Global Ocean Conveyor Belt:\nWhen sea water freezes into ice, it expels its salt into the water underneath. This super-cold, extra-salty water becomes very dense and sinks all the way to the ocean floor, forming Antarctic Bottom Water (AABW) which drives the global ocean currents.\n\n" +
                        "3. Wildlife Sanctuary:\nMicroscopic algae grow beneath the ice sheets, feeding Antarctic krill, which in turn sustain fish, seals, penguins, and giant baleen whales.",
                        "1. Regulates Earth's temperature by reflecting solar heat back into space.\n2. Generates the cold, dense deep ocean currents that circulate nutrients worldwide.\n3. Provides essential feeding and breeding habitat for marine life.\n4. Directly influences the stability and timing of the Indian Monsoon.",
                        "Did you know? Antarctic ice is so heavy that it has pushed the bedrock beneath it down by hundreds of meters into the Earth's mantle!",
                        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                        5, PolarRegion.ANTARCTICA, ResearchArea.CLIMATE
                ),
                createLearningItem(
                        "The Story of India's Polar Research Stations: Dakshin Gangotri, Maitri & Bharati",
                        LearningCategory.STUDENT_RESOURCE, DifficultyLevel.BEGINNER,
                        "From the first landing in 1981 to our cutting-edge modern research base Bharati: A proud chapter of Indian science.",
                        "India's polar adventure began under Prime Minister Indira Gandhi in 1981 with the launch of the First Indian Antarctic Expedition led by Dr. S. Z. Qasim.\n\n" +
                        "• Dakshin Gangotri (1983):\nConstructed in just one season, this was India's first permanent research base. Located on the ice shelf, it served as an active base until 1989 when it was gradually submerged by snow, and is now preserved as a historical site.\n\n" +
                        "• Maitri Station (1989):\nBuilt on solid rocky ground in the Schirmacher Oasis, Maitri has completed more than 35 years of uninterrupted year-round scientific operations.\n\n" +
                        "• Bharati Station (2012):\nLocated 3,000 km away in the Larsemann Hills, Bharati is a world-class architectural marvel built from 134 modular shipping containers, equipped with satellite ground stations and automated laboratories.",
                        "1. India is an original consultative member of the Antarctic Treaty with veto privileges.\n2. Bharati Station communicates directly with Indian remote sensing satellites like Cartosat and Oceansat.\n3. Research at Maitri and Bharati helps Indian scientists understand monsoon cycles.",
                        "Did you know? To avoid disturbing the fragile polar environment, Bharati Station is elevated on stilts so snow drifts blow right underneath it without burying the base!",
                        "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=800&q=80",
                        6, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY
                ),
                createLearningItem(
                        "Ice Core Records: Earth's Ancient Frozen Thermometer",
                        LearningCategory.SIMPLIFIED_RESEARCH, DifficultyLevel.INTERMEDIATE,
                        "How cylindrical cores of ancient polar ice trap air bubbles from 800,000 years ago, revealing Earth's climate history.",
                        "Every year, fresh snow falls onto the Antarctic interior. Because temperatures rarely rise above freezing, this snow does not melt. Instead, newer snow presses down on older snow, gradually compressing it into solid glacial ice.\n\n" +
                        "As this compression occurs, tiny pockets of atmospheric air are trapped hermetically inside microscopic bubbles. When scientists drill deep ice cylinders called 'ice cores', they can extract these ancient air bubbles and measure greenhouse gas levels (CO2, Methane) from hundreds of thousands of years ago.",
                        "1. Ice cores contain trapped bubbles of ancient atmosphere.\n2. Heavy and light oxygen isotopes (O-18 vs O-16) reveal exact temperatures in the distant past.\n3. Dust and volcanic ash layers provide exact timeline markers.\n4. Modern greenhouse gas levels are higher than at any point in the 800,000-year ice core record.",
                        "Did you know? Indian scientists store precious ice cores inside specially chilled -20°C cleanrooms at NCPOR in Goa!",
                        "https://images.unsplash.com/photo-1516431883659-655d41c09bf9?auto=format&fit=crop&w=800&q=80",
                        7, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY
                ),
                createLearningItem(
                        "Arctic vs. Antarctic: The Two Poles Compared",
                        LearningCategory.STUDENT_RESOURCE, DifficultyLevel.BEGINNER,
                        "What are the fundamental differences between the North Pole and the South Pole? A beginner-friendly comparison guide.",
                        "While both poles are frigid and icy, they are complete geographical opposites:\n\n" +
                        "• The Arctic (North Pole):\nAn ocean surrounded by continents (North America, Europe, Asia). The ice is sea ice floating on water, usually 2 to 3 meters thick.\n\n" +
                        "• Antarctica (South Pole):\nA massive land continent covered by an enormous ice sheet averaging 2,100 meters thick, surrounded by the wild Southern Ocean.\n\n" +
                        "• Wildlife:\nPolar bears live only in the Arctic. Penguins live almost exclusively in the Southern Hemisphere (Antarctica). They never meet in the wild!",
                        "1. Arctic = Frozen Ocean surrounded by Land; Antarctica = Frozen Land surrounded by Ocean.\n2. Antarctica is much colder, with temperatures dropping below -89°C.\n3. Polar bears are in the North; Penguins are in the South.\n4. India operates research stations at both poles: Himadri in the Arctic, Maitri & Bharati in Antarctica.",
                        "Did you know? The word 'Arctic' comes from the Greek word 'Arktos' meaning 'bear', because the constellation Ursa Major (the Great Bear) is in the northern sky. 'Antarctica' literally means 'Opposite of the Bear'!",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
                        5, PolarRegion.ARCTIC, ResearchArea.CLIMATE
                ),
                createLearningItem(
                        "The Third Pole: Why the Himalayan Glaciers Matter to 1.5 Billion People",
                        LearningCategory.SIMPLIFIED_RESEARCH, DifficultyLevel.INTERMEDIATE,
                        "Understanding the Hindu Kush Himalaya: The world's largest ice reservoir outside the polar regions.",
                        "The Tibetan Plateau and Himalayan mountain range are known as the 'Third Pole' because they contain the largest amount of permanent ice and snow outside of Antarctica and the Arctic.\n\n" +
                        "Ten of Asia's major rivers—including the Indus, Ganges, Brahmaputra, Yangtze, and Mekong—originate in these glacial headwaters, providing freshwater for drinking, irrigation, and hydropower to over 1.5 billion people.",
                        "1. Third Pole holds more than 50,000 glaciers across 8 nations.\n2. Provides dry-season drinking water for nearly 20% of the world's population.\n3. Glacial retreat creates unstable glacial lakes, posing Glacial Lake Outburst Flood (GLOF) hazards.\n4. NCPOR's Himansh station conducts real-time mass balance monitoring.",
                        "Did you know? High-altitude black carbon soot from vehicle exhaust and crop burning settles on Himalayan snow, darkening the surface and causing it to melt much faster!",
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
                        8, PolarRegion.HIMALAYA_CRYOSPHERE, ResearchArea.GLACIOLOGY
                ),
                createLearningItem(
                        "Secrets of Polar Auroras: The Northern & Southern Lights",
                        LearningCategory.STUDENT_RESOURCE, DifficultyLevel.BEGINNER,
                        "What creates the magical shimmering curtains of green and purple light across polar night skies?",
                        "Auroras are caused by collisions between electrically charged particles released from the sun (the solar wind) and gas molecules in Earth's upper atmosphere.\n\n" +
                        "Earth acts like a giant bar magnet with magnetic field lines funneling particles into the two polar caps. When electrons collide with oxygen atoms at 100-300 km altitude, they glow brilliant emerald green. Nitrogen collisions produce deep crimson and violet hues.",
                        "1. Aurora Borealis = Northern Lights; Aurora Australis = Southern Lights.\n2. Solar storms amplify auroral brightness and can disturb electrical grids.\n3. Oxygen creates green light; Nitrogen creates red and violet light.\n4. Maitri station monitors geomagnetic pulsations during auroral events.",
                        "Did you know? Other planets with magnetic fields, like Jupiter and Saturn, also display powerful auroral displays at their poles!",
                        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
                        5, PolarRegion.ANTARCTICA, ResearchArea.ATMOSPHERIC_SCIENCE
                ),
                createLearningItem(
                        "The Antarctic Food Web: From Microscopic Krill to Great Blue Whales",
                        LearningCategory.STUDENT_RESOURCE, DifficultyLevel.INTERMEDIATE,
                        "How cold nutrient-rich upwelling waters support one of the most productive marine ecosystems on Earth.",
                        "Despite the harsh freezing temperatures, the Southern Ocean is teeming with life thanks to an intense biological pump.\n\n" +
                        "Antarctic krill (Euphausia superba), tiny shrimp-like crustaceans only 6 cm long, form the keystone of the entire food web. Their total biomass is estimated at over 400 million tonnes—more than the combined weight of all humans on Earth!",
                        "1. Krill graze on ice algae and diatoms under sea ice sheets.\n2. Baleen whales can consume up to 4 tonnes of krill in a single day.\n3. Iron from glacial meltwater acts as a vital fertilizer for phytoplankton blooms.\n4. Ocean acidification presents a serious threat to calcium-shelled polar organisms.",
                        "Did you know? A single swarm of Antarctic krill can stretch across several square kilometers and contain trillions of individuals!",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
                        6, PolarRegion.SOUTHERN_OCEAN, ResearchArea.MARINE_BIOLOGY
                ),
                createLearningItem(
                        "Thermodynamics of Sea Ice Formation: Brine Rejection and Polynyas",
                        LearningCategory.SIMPLIFIED_RESEARCH, DifficultyLevel.ADVANCED,
                        "A technical look at the physical phase changes of freezing seawater, frazil ice consolidation, and polynya dynamics.",
                        "When seawater with a typical salinity of 34 PSU cools to -1.8°C, pure ice crystals called frazil begin to nucleate. Because the ice crystal lattice cannot accommodate salt ions, brine rejection occurs.\n\n" +
                        "This concentrated brine drains through microscopic drainage channels into the underlying water column, dramatically increasing its density and driving thermo-haline overturning circulation.",
                        "1. Frazil ice coagulates into grease ice, shuga, and pancake ice floes.\n2. Brine rejection generates ultra-dense Antarctic Bottom Water (AABW).\n3. Latent heat polynyas act as sea ice factories driven by persistent katabatic winds.\n4. Fast-ice buffers coastal ice shelves against destructive ocean swell waves.",
                        "Did you know? Polynyas—areas of open water within the frozen sea pack—stay open in winter because fierce winds continually blow newly formed ice away as fast as it freezes!",
                        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
                        9, PolarRegion.SOUTHERN_OCEAN, ResearchArea.OCEANOGRAPHY
                ),
                createLearningItem(
                        "The Antarctic Treaty: Protecting a Continent Dedicated to Peace and Science",
                        LearningCategory.STUDENT_RESOURCE, DifficultyLevel.BEGINNER,
                        "How 56 nations united to declare Antarctica a demilitarized continent dedicated solely to scientific research.",
                        "Signed in Washington in 1959 during the height of the Cold War, the Antarctic Treaty is recognized as one of the most successful international peace accords in human history.\n\n" +
                        "It strictly bans military maneuvers, weapon testing, nuclear waste disposal, and commercial mineral mining, ensuring that Antarctica remains an open, shared laboratory for all humanity.",
                        "1. Signed in 1959; entered into force in 1961.\n2. Demilitarizes the entire region south of 60°S latitude.\n3. Guarantees complete freedom of scientific investigation and data sharing.\n4. India became a Consultative Party in 1983 with full decision-making powers.",
                        "Did you know? Antarctica has no permanent government, no native human population, and no passports!",
                        "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80",
                        6, PolarRegion.ANTARCTICA, ResearchArea.POLAR_ECOLOGY
                ),
                createLearningItem(
                        "Understanding Global Glacial Calving and Sea-Level Rise",
                        LearningCategory.SIMPLIFIED_RESEARCH, DifficultyLevel.ADVANCED,
                        "How ice shelves act as protective doorstops, and what happens when they fracture into giant icebergs.",
                        "Ice shelves are floating extensions of land-based ice sheets. While melting ice that is already floating does not significantly raise sea levels (just like melting ice cubes in a glass of water), ice shelves serve a crucial mechanical purpose: they act as buttressing doorstops holding back the massive land-based glaciers behind them.\n\n" +
                        "When an ice shelf collapses, the land glaciers accelerate their flow into the sea by up to 800%, rapidly raising global sea levels.",
                        "1. Ice shelves buttress continental ice sheets against rapid drainage.\n2. Basal melting from warm ocean intrusions thins ice shelves from below.\n3. Hydrofracture occurs when summer surface meltwater fills crevasse cracks.\n4. Complete melting of Antarctic ice would raise global sea levels by approximately 58 meters.",
                        "Did you know? In 2021, an iceberg named A-76 calved from the Ronne Ice Shelf that was larger than the entire state of Goa!",
                        "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=800&q=80",
                        8, PolarRegion.ANTARCTICA, ResearchArea.GLACIOLOGY
                )
        );

        learningRepository.saveAll(resources);
    }

    private void seedQuizzes() {
        // Quiz 1: Antarctic Science & Stations
        Quiz q1 = new Quiz();
        q1.setTitle("Polar Science Mastery: Indian Expeditions & Antarctic Stations");
        q1.setDescription("Test your knowledge about India's historic polar journeys, research stations Maitri & Bharati, and the Antarctic Treaty.");
        q1.setTargetAudience(TargetAudience.SCHOOL_STUDENT);
        q1.setDifficulty(DifficultyLevel.BEGINNER);

        q1.addQuestion(new QuizQuestion(
                "In which year did India launch its very first scientific expedition to Antarctica?",
                "MCQ", "1975", "1981", "1991", "2001",
                "1981", "India's first expedition set sail on December 6, 1981 from Goa under the leadership of Dr. S. Z. Qasim."
        ));
        q1.addQuestion(new QuizQuestion(
                "What was the name of India's first permanent base constructed in Antarctica in 1983?",
                "MCQ", "Maitri", "Bharati", "Dakshin Gangotri", "Himadri",
                "Dakshin Gangotri", "Dakshin Gangotri was India's first permanent station, built on the ice shelf during the 1983-84 expedition."
        ));
        q1.addQuestion(new QuizQuestion(
                "Which Indian ministry oversees polar research and expeditions via NCPOR?",
                "MCQ", "Ministry of Earth Sciences (MoES)", "Ministry of Science & Technology", "Ministry of Defense", "Ministry of Environment",
                "Ministry of Earth Sciences (MoES)", "The Ministry of Earth Sciences (MoES) is the nodal government ministry responsible for NCPOR."
        ));
        q1.addQuestion(new QuizQuestion(
                "True or False: Polar bears and penguins live together in the same polar region.",
                "TRUE_FALSE", "True", "False", null, null,
                "False", "Polar bears live exclusively in the Arctic, while wild penguins live in the Southern Hemisphere, mostly Antarctica."
        ));
        q1.addQuestion(new QuizQuestion(
                "What is the name of India's high-tech Antarctic research base commissioned in 2012 at Larsemann Hills?",
                "MCQ", "Dakshin Gangotri", "Maitri", "Bharati", "IndARC",
                "Bharati", "Bharati Station was commissioned in 2012 in the Larsemann Hills, featuring state-of-the-art labs and satellite facilities."
        ));

        // Quiz 2: Cryosphere, Sea Ice & Climate
        Quiz q2 = new Quiz();
        q2.setTitle("Cryosphere & Global Climate: The Science of Ice and Albedo");
        q2.setDescription("Explore the thermodynamic role of polar ice, the albedo feedback mechanism, and climate teleconnections.");
        q2.setTargetAudience(TargetAudience.COLLEGE_STUDENT);
        q2.setDifficulty(DifficultyLevel.INTERMEDIATE);

        q2.addQuestion(new QuizQuestion(
                "What is the term for the fraction of incoming solar radiation reflected by a surface like fresh snow?",
                "MCQ", "Thermal Conductivity", "Albedo", "Latent Heat", "Emissivity",
                "Albedo", "Albedo measures surface reflectance. Fresh white snow has an albedo of 0.8 to 0.9, reflecting up to 90% of sunlight."
        ));
        q2.addQuestion(new QuizQuestion(
                "At approximately what temperature does salty ocean water freeze to form sea ice?",
                "MCQ", "0.0°C", "-1.8°C", "-4.2°C", "-10.0°C",
                "-1.8°C", "Dissolved salts in seawater depress its freezing point to roughly -1.8°C."
        ));
        q2.addQuestion(new QuizQuestion(
                "What is the densest water mass on Earth, formed around Antarctic coastal margins through brine rejection?",
                "MCQ", "North Atlantic Deep Water", "Antarctic Bottom Water (AABW)", "Mediterranean Intermediate Water", "Pacific Deep Water",
                "Antarctic Bottom Water (AABW)", "AABW is the densest water mass in the world oceans, driving the global thermohaline conveyor belt."
        ));
        q2.addQuestion(new QuizQuestion(
                "True or False: Antarctica is scientifically classified as the world's largest desert.",
                "TRUE_FALSE", "True", "False", null, null,
                "True", "Because interior Antarctica receives less than 50 mm of precipitation per year, it is meteorologically classified as a cold desert."
        ));
        q2.addQuestion(new QuizQuestion(
                "What cylinders drilled from polar ice sheets allow scientists to analyze Earth's past atmosphere?",
                "MCQ", "Sediment Dredges", "Ice Cores", "Geothermal Probes", "Sonar Columns",
                "Ice Cores", "Ice cores preserve ancient air bubbles and isotope ratios dating back over 800,000 years."
        ));

        // Quiz 3: Arctic Science & Himadri Station
        Quiz q3 = new Quiz();
        q3.setTitle("The High Arctic Frontier: Himadri Station & Kongsfjorden");
        q3.setDescription("Challenge your understanding of India's Arctic science program in Ny-Ålesund, Svalbard.");
        q3.setTargetAudience(TargetAudience.COLLEGE_STUDENT);
        q3.setDifficulty(DifficultyLevel.INTERMEDIATE);

        q3.addQuestion(new QuizQuestion(
                "What is the name of India's permanent Arctic research base located in Ny-Ålesund, Svalbard?",
                "MCQ", "Maitri", "Himadri", "IndARC", "Himansh",
                "Himadri", "Himadri was established in 2008 in the international research settlement of Ny-Ålesund, Svalbard, Norway."
        ));
        q3.addQuestion(new QuizQuestion(
                "What is the name of India's underwater mooring observatory deployed in Kongsfjorden, High Arctic?",
                "MCQ", "IndARC", "PolarMooring-1", "SagarVigyan", "ArctiNio",
                "IndARC", "IndARC is India's first multi-sensor underwater observatory, deployed in Kongsfjorden since 2014."
        ));
        q3.addQuestion(new QuizQuestion(
                "What phenomenon describes the Arctic warming at nearly four times the global average rate?",
                "MCQ", "Equatorial Expansion", "Arctic Amplification", "Katabatic Inversion", "Stratospheric Intrusion",
                "Arctic Amplification", "Arctic Amplification is driven by rapid sea ice loss and positive ice-albedo feedback loops."
        ));
        q3.addQuestion(new QuizQuestion(
                "True or False: The Arctic ice cap rests upon a massive continental landmass.",
                "TRUE_FALSE", "True", "False", null, null,
                "False", "The Arctic is a frozen ocean surrounded by continents, unlike Antarctica which is a land continent covered by an ice sheet."
        ));
        q3.addQuestion(new QuizQuestion(
                "Which archipelago does India's Arctic research station belong to?",
                "MCQ", "Faroe Islands", "Svalbard", "Franz Josef Land", "Novaya Zemlya",
                "Svalbard", "Ny-Ålesund is located in the Svalbard archipelago under the sovereignty of Norway."
        ));

        // Quiz 4: Polar Marine Ecology & Life
        Quiz q4 = new Quiz();
        q4.setTitle("Polar Marine Ecology: Surviving the Frozen Seas");
        q4.setDescription("Discover how extremophiles, krill, penguins, and whales survive in the world's most extreme waters.");
        q4.setTargetAudience(TargetAudience.SCHOOL_STUDENT);
        q4.setDifficulty(DifficultyLevel.BEGINNER);

        q4.addQuestion(new QuizQuestion(
                "What tiny crustacean forms the fundamental keystone food source in the Southern Ocean ecosystem?",
                "MCQ", "Copepod", "Antarctic Krill", "Brine Shrimp", "Barnacle",
                "Antarctic Krill", "Antarctic krill (Euphausia superba) provides the primary nutrition for penguins, seals, fish, and baleen whales."
        ));
        q4.addQuestion(new QuizQuestion(
                "Which penguin species is the largest in the world and breeds during the bitter Antarctic winter?",
                "MCQ", "Adélie Penguin", "Chinstrap Penguin", "Emperor Penguin", "Gentoo Penguin",
                "Emperor Penguin", "Emperor penguins stand over 1.1 meters tall and incubate their eggs during the freezing Antarctic polar night."
        ));
        q4.addQuestion(new QuizQuestion(
                "What allows Antarctic icefish to survive sub-zero seawater without their blood freezing?",
                "MCQ", "Warm blubber", "Antifreeze Glycoproteins (AFGPs)", "Thick fur scales", "High body temperature",
                "Antifreeze Glycoproteins (AFGPs)", "Antifreeze proteins in polar fish blood bind to microscopic ice crystals to prevent them from growing."
        ));
        q4.addQuestion(new QuizQuestion(
                "True or False: Antarctic krill biomass exceeds the combined weight of all human beings on Earth.",
                "TRUE_FALSE", "True", "False", null, null,
                "True", "Antarctic krill total biomass is estimated at over 400-500 million metric tonnes!"
        ));
        q4.addQuestion(new QuizQuestion(
                "What color do auroral emissions predominantly show when solar electrons collide with atmospheric oxygen atoms?",
                "MCQ", "Bright Orange", "Emerald Green", "Deep Blue", "Silver White",
                "Emerald Green", "Excited oxygen atoms at altitudes of 100-300 km emit light at a characteristic green wavelength of 557.7 nm."
        ));

        // Quiz 5: Advanced Polar Oceanography & Geosciences
        Quiz q5 = new Quiz();
        q5.setTitle("Advanced Polar Geosciences: Ice Dynamics & Southern Ocean Currents");
        q5.setDescription("Advanced evaluation of the Antarctic Circumpolar Current, ice shelf buttressing, and Gondwana geology.");
        q5.setTargetAudience(TargetAudience.GENERAL_PUBLIC);
        q5.setDifficulty(DifficultyLevel.ADVANCED);

        q5.addQuestion(new QuizQuestion(
                "What is the world's strongest ocean current, flowing completely around Antarctica without land barriers?",
                "MCQ", "Gulf Stream", "Agulhas Current", "Antarctic Circumpolar Current (ACC)", "Kuroshio Current",
                "Antarctic Circumpolar Current (ACC)", "The ACC transports approximately 130-175 million cubic meters of water per second eastwards."
        ));
        q5.addQuestion(new QuizQuestion(
                "What ancient supercontinent once connected peninsular India directly with East Antarctica?",
                "MCQ", "Laurasia", "Pangea", "Gondwana", "Rodinia",
                "Gondwana", "Before its breakup roughly 130 million years ago, the Eastern Ghats of India were contiguous with East Antarctica."
        ));
        q5.addQuestion(new QuizQuestion(
                "What term describes areas of persistent open water within polar sea ice packs caused by winds or upwelling?",
                "MCQ", "Cryoconite", "Polynya", "Sastrugi", "Nunatak",
                "Polynya", "Polynyas are non-linear open water regions that remain unfrozen due to wind-driven advection or warm upwelling."
        ));
        q5.addQuestion(new QuizQuestion(
                "True or False: Melting of floating ice shelves directly causes large instantaneous rises in sea level.",
                "TRUE_FALSE", "True", "False", null, null,
                "False", "Floating ice already displaces its own weight. Sea-level rise occurs when land-based grounded ice accelerates into the sea."
        ));
        q5.addQuestion(new QuizQuestion(
                "What mountain range in the Western Himalayas houses India's high-altitude glaciology station 'Himansh'?",
                "MCQ", "Pir Panjal Range", "Spiti / Lahaul (Chandra Basin)", "Zanskar Range", "Karakoram",
                "Spiti / Lahaul (Chandra Basin)", "Himansh is established at 4,080 meters in the Chandra basin, Lahaul-Spiti, Himachal Pradesh."
        ));

        quizRepository.saveAll(Arrays.asList(q1, q2, q3, q4, q5));
    }

    private ResearchContent createItem(
            String title, String description, ContentType type, PolarRegion region, ResearchArea area,
            Integer year, String author, String institution, String keywords, String fileUrl,
            String thumbnailUrl, ApprovalStatus status, Long views, Long downloads, User uploader,
            String extractedText) {

        ResearchContent item = new ResearchContent();
        item.setTitle(title);
        item.setDescription(description);
        item.setContentType(type);
        item.setRegion(region);
        item.setResearchArea(area);
        item.setYear(year);
        item.setAuthor(author);
        item.setInstitution(institution);
        item.setKeywords(keywords);
        item.setFileUrl(fileUrl);
        item.setFileName(title.replaceAll("[^a-zA-Z0-9.-]", "_") + ".pdf");
        item.setFileSize(2450000L);
        item.setMimeType("application/pdf");
        item.setThumbnailUrl(thumbnailUrl);
        item.setStatus(status);
        item.setViewsCount(views);
        item.setDownloadsCount(downloads);
        item.setUploader(uploader);
        item.setExtractedText(extractedText);
        return item;
    }

    private MediaContent createMediaItem(
            String title, String description, MediaType type, PolarRegion region, ResearchArea area,
            Integer year, String mediaUrl, String thumbnailUrl, String duration, String resolution) {

        MediaContent m = new MediaContent();
        m.setTitle(title);
        m.setDescription(description);
        m.setMediaType(type);
        m.setRegion(region);
        m.setResearchArea(area);
        m.setYear(year);
        m.setAuthor("National Centre for Polar and Ocean Research (NCPOR)");
        m.setInstitution("Ministry of Earth Sciences, Govt. of India");
        m.setMediaUrl(mediaUrl);
        m.setThumbnailUrl(thumbnailUrl);
        m.setDuration(duration);
        m.setResolution(resolution);
        m.setStatus(ApprovalStatus.APPROVED);
        m.setViewsCount((long) (Math.random() * 800 + 150));
        return m;
    }

    private LearningResource createLearningItem(
            String title, LearningCategory category, DifficultyLevel level, String summary,
            String fullContent, String keyPoints, String didYouKnow, String thumbnailUrl,
            int readTime, PolarRegion region, ResearchArea area) {

        LearningResource res = new LearningResource();
        res.setTitle(title);
        res.setCategory(category);
        res.setLevel(level);
        res.setSummary(summary);
        res.setFullContent(fullContent);
        res.setKeyPoints(keyPoints);
        res.setDidYouKnow(didYouKnow);
        res.setThumbnailUrl(thumbnailUrl);
        res.setReadTimeMinutes(readTime);
        res.setRegion(region);
        res.setResearchArea(area);
        res.setViewsCount((long) (Math.random() * 1200 + 300));
        return res;
    }
}
