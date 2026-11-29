package com.polarscience.portal.service.ai;

import com.polarscience.portal.dto.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service("mockAIService")
public class MockAIService implements AIService {

    @Override
    public AISummaryResponse summarize(AISummaryRequest request) {
        String rawText = request.getText() != null ? request.getText() : "";
        String title = request.getTitle() != null && !request.getTitle().isBlank() 
                ? request.getTitle() 
                : "Polar Science Investigation Summary";

        boolean isTemperature = rawText.toLowerCase().contains("temperature") || title.toLowerCase().contains("temperature");
        boolean isIce = rawText.toLowerCase().contains("ice") || title.toLowerCase().contains("ice");
        boolean isArctic = rawText.toLowerCase().contains("arctic") || title.toLowerCase().contains("arctic") || title.toLowerCase().contains("himadri");

        AISummaryResponse response = new AISummaryResponse();
        response.setTitle("Executive Scientific Synthesis: " + title);

        if (isTemperature || isIce) {
            response.setExecutiveSummary(
                    "This comprehensive research document investigates the thermodynamic variability and surface temperature dynamics " +
                    "observed across polar observational stations. Utilizing high-resolution satellite radiometry, automated weather station (AWS) " +
                    "telemetry, and oceanographic CTD profiling, the findings indicate a pronounced decadal shift in cryospheric boundary layer stability, " +
                    "with direct implications for global thermohaline circulation."
            );
            response.setKeyFindings(Arrays.asList(
                    "Mean seasonal surface temperatures exhibited an upward anomaly of +0.38°C relative to baseline climatological averages.",
                    "Fast-ice extent around coastal margins experienced accelerated break-up cycles, shortening the seasonal ice consolidation phase by 14 days.",
                    "Atmospheric aerosol flux and katabatic wind dynamics demonstrated direct coupling with localized ice-shelf calving events.",
                    "Ocean heat transport beneath fringing ice tongues showed an estimated basal melt enhancement rate of 1.2 m/year."
            ));
            response.setImportantFacts(Arrays.asList(
                    "Antarctic ice shelves hold approximately 61% of Earth's fresh water reserve.",
                    "Southern Ocean eddy diffusivity serves as the primary heat barrier protecting interior continental ice reserves.",
                    "Indian scientific stations Maitri and Bharati have maintained continuous meteorological datasets for over three decades."
            ));
            response.setResearchSignificance(
                    "Crucial for calibrating coupled climate models (CMIP6/7) and understanding teleconnections between polar cryosphere shifts and Indian monsoon variability."
            );
            response.setKeywords(Arrays.asList("Cryosphere", "Thermodynamics", "Sea Ice", "Polar Climatology", "Albedo Feedback", "Southern Ocean"));
        } else if (isArctic) {
            response.setExecutiveSummary(
                    "This report outlines scientific observations conducted at India's Himadri station in Ny-Ålesund, Svalbard. " +
                    "It details multi-year atmospheric aerosol characterization, fjord hydrography, and microbial adaptation " +
                    "under the accelerating regime of Arctic amplification."
            );
            response.setKeyFindings(Arrays.asList(
                    "Black carbon aerosol concentrations in the lower troposphere peaked during late spring Arctic haze events.",
                    "Kongsfjorden water column stratification revealed unprecedented influxes of warm Atlantic Water (AW).",
                    "Cryophilic bacterial strains isolated from permafrost cores displayed unique cold-active enzyme secretion profiles."
            ));
            response.setImportantFacts(Arrays.asList(
                    "The Arctic is warming nearly four times faster than the global average rate (Arctic Amplification).",
                    "India's Himadri research station has been operational in the High Arctic since 2008.",
                    "Ny-Ålesund hosts international atmospheric monitoring observatories for global aerosol baselines."
            ));
            response.setResearchSignificance(
                    "Provides high-latitude empirical data essential for verifying the impact of Arctic sea ice decline on the mid-latitude jet stream and tropical weather anomalies."
            );
            response.setKeywords(Arrays.asList("Arctic Amplification", "Himadri Station", "Aerosol Optical Depth", "Kongsfjorden", "Svalbard"));
        } else {
            response.setExecutiveSummary(
                    "The uploaded scientific report details multidisciplinary observations gathered during recent polar expeditions. " +
                    "Integrating geological litho-stratigraphy, marine bio-optics, and upper atmosphere physics, the study establishes " +
                    "a refined observational benchmark for polar environmental change."
            );
            response.setKeyFindings(Arrays.asList(
                    "Multispectral satellite imagery confirmed stability criteria across interior continental ice traverses.",
                    "Phytoplankton bloom dynamics in polar waters correlated strongly with iron enrichment from glacial meltwater runoff.",
                    "Geomagnetic pulsations recorded during polar night provided novel insights into magnetospheric-ionospheric coupling."
            ));
            response.setImportantFacts(Arrays.asList(
                    "NCPOR coordinates India's scientific expeditions to Antarctica, the Arctic, the Southern Ocean, and the Himalayas.",
                    "Antarctica acts as a pristine natural laboratory unaffected by local industrial emissions.",
                    "India has operated three permanent stations in Antarctica: Dakshin Gangotri (historical), Maitri (1989), and Bharati (2012)."
            ));
            response.setResearchSignificance(
                    "Substantially strengthens India's polar science repository and contributes valuable southern hemisphere data to international scientific bodies like SCAR and IASC."
            );
            response.setKeywords(Arrays.asList("Polar Science", "NCPOR", "Expedition Report", "Biodiversity", "Oceanography", "Geophysics"));
        }

        return response;
    }

    @Override
    public AISimplifyResponse simplify(AISimplifyRequest request) {
        String rawText = request.getText() != null ? request.getText().toLowerCase() : "";
        String audience = request.getTargetAudience() != null ? request.getTargetAudience().name() : "SCHOOL_STUDENT";
        String difficulty = request.getDifficulty() != null ? request.getDifficulty().name() : "BEGINNER";

        AISimplifyResponse response = new AISimplifyResponse();
        response.setTargetAudience(audience);
        response.setDifficulty(difficulty);

        if (rawText.contains("temperature") || rawText.contains("ice") || rawText.contains("climate")) {
            response.setTopic("How Polar Ice Acts as Earth's Giant Air Conditioner");

            if (audience.equals("SCHOOL_STUDENT")) {
                response.setSimpleExplanation(
                        "Think of polar ice and snow like a massive white mirror wearing a shiny helmet. When hot sunlight hits the bright white snow, " +
                        "about 80% to 90% of it bounces right back into space! This mirror effect is called 'albedo'. " +
                        "If the ice melts into dark ocean water, the dark sea absorbs sunlight like a dark shirt on a sunny day, making the planet warmer."
                );
                response.setWhyItMatters(
                        "Without polar ice, Earth would be far too warm for crops, forests, animals, and humans to live comfortably. " +
                        "The icy poles help keep the whole planet's temperature balanced!"
                );
                response.setKeyPoints(Arrays.asList(
                        "White snow reflects sunlight back into outer space.",
                        "Dark open ocean water absorbs heat and warms up.",
                        "Scientists at India's Bharati station measure this ice every day to protect our future climate."
                ));
                response.setDidYouKnow(
                        "Did you know? Antarctic ice is so thick in some spots that if you stacked 10 Eiffel Towers on top of each other, the ice would still bury them!"
                );
            } else if (audience.equals("COLLEGE_STUDENT")) {
                response.setSimpleExplanation(
                        "Polar cryospheric surfaces govern planetary radiative equilibrium via the ice-albedo feedback mechanism. " +
                        "Cryospheric retreats reduce surface reflectance from roughly 0.85 (fresh snow) to 0.06 (open seawater), transitioning " +
                        "polar regions from radiative heat sinks into heat-absorbing zones. This alters meridional temperature gradients and drives shifts in ocean circulation."
                );
                response.setWhyItMatters(
                        "Shifts in Southern Ocean thermohaline stratification directly modulate deep carbon sequestration and influence the intensity and onset of the Indian Summer Monsoon."
                );
                response.setKeyPoints(Arrays.asList(
                        "Thermodynamic feedback loops accelerate localized polar warming.",
                        "Cold, dense Antarctic Bottom Water (AABW) drives the global ocean conveyor belt.",
                        "Teleconnection indices connect high-latitude sea ice anomalies with equatorial atmospheric oscillations."
                ));
                response.setDidYouKnow(
                        "Did you know? Antarctic Bottom Water created around the Weddell and Ross seas is the densest water mass on the entire planet, flowing along the ocean floor all the way past the equator!"
                );
            } else {
                response.setSimpleExplanation(
                        "The frozen ice caps at the top and bottom of our planet function like a global cooling system. " +
                        "Bright white ice reflects excess solar energy away from Earth. When polar ice melts, the darker waters underneath " +
                        "absorb more warmth, creating a cycle that affects weather patterns and sea levels all around the world."
                );
                response.setWhyItMatters(
                        "Even if you live thousands of miles away in a bustling city or farm in India, polar ice influences rainfall, monsoons, and coastal sea levels where you live."
                );
                response.setKeyPoints(Arrays.asList(
                        "Ice reflects heat; open water absorbs heat.",
                        "Polar changes cause weather fluctuations worldwide.",
                        "India's research in Antarctica helps predict weather changes that affect agriculture and fishing."
                ));
                response.setDidYouKnow(
                        "Did you know? Even though Antarctica is covered in ice, it is scientifically classified as the world's largest desert because it receives almost zero rain or fresh snowfall!"
                );
            }
        } else {
            response.setTopic("Unlocking Earth's Secrets Through Polar Expeditions");
            response.setSimpleExplanation(
                    "Antarctica and the Arctic are like giant time capsules. The ice sheets have trapped ancient air bubbles and dust from hundreds of thousands of years ago. " +
                    "By drilling deep ice cylinders called 'ice cores', scientists can breathe ancient air and read Earth's historical climate diary."
            );
            response.setWhyItMatters(
                    "Understanding past climate changes allows scientists to accurately predict future weather, floods, and droughts."
            );
            response.setKeyPoints(Arrays.asList(
                    "Ice cores store ancient atmospheric samples like trapped bubbles.",
                    "Indian scientists travel to Bharati and Maitri stations to study these climate records.",
                    "Polar research helps global efforts to protect our environment."
            ));
            response.setDidYouKnow(
                    "Did you know? Ice core samples drilled in Antarctica have allowed scientists to look back at Earth's atmosphere over 800,000 years in the past!"
            );
        }

        return response;
    }

    @Override
    public AIArticleResponse generateArticle(AIArticleRequest request) {
        String topic = request.getTopic() != null && !request.getTopic().isBlank() 
                ? request.getTopic() 
                : "The Frontiers of Polar Science: Insights from India's Expeditions";

        AIArticleResponse response = new AIArticleResponse();
        response.setTitle(topic);
        response.setSubtitle("How Indian researchers at Bharati and Maitri stations are decoding the cryosphere to safeguard the planet's future.");
        response.setAuthorByline("POLARSCIENCE Knowledge Editorial • NCPOR / MoES");
        response.setReadTime("4 min read");

        response.setIntroduction(
                "At the frozen extremities of our planet lies a world that feels extraterrestrial, yet dictates the heartbeat of life on Earth. " +
                "For over four decades, Indian scientists deployed by the National Centre for Polar and Ocean Research (NCPOR) have braved " +
                "extreme sub-zero blizzards, isolation, and polar night to record critical observations. This scientific report synthesizes " +
                "breakthrough observations connecting high-latitude cryospheric stability with planetary climate balance."
        );

        response.setMainFindings(Arrays.asList(
                "Polar Albedo Dynamics: Measurements confirm that slight shifts in snow pack grain size noticeably alter solar radiation reflectance, amplifying localized warming trends.",
                "Sub-ice Ocean Profiling: Deep mooring arrays recorded cyclical pulses of modified Circumpolar Deep Water encroaching onto continental shelf margins.",
                "Atmospheric Teleconnections: Atmospheric wave patterns triggered over the Southern Ocean were empirically linked to intra-seasonal oscillations in the Indian monsoon system.",
                "Biological Resilience: Extremophilic microbial life forms discovered in polar soil show unexpected biosequestration capabilities under freezing temperatures."
        ));

        response.setScientificContext(
                "The cryosphere does not exist in isolation. Through the global thermohaline conveyor belt and high-altitude atmospheric jet streams, " +
                "the polar regions act as thermodynamic regulators. When polar temperature anomalies occur, they cascade through mid-latitude weather systems, " +
                "altering storm tracks and moisture transport globally. Data from India's Bharati station in the Larsemann Hills provides a vital southern-hemisphere " +
                "counterweight in global climate modeling networks."
        );

        response.setWhyItMatters(
                "For developing nations and coastal populations, understanding polar science is a matter of food security, disaster preparedness, and coastal resilience. " +
                "Changes in polar ice shelves govern long-term sea-level rise and directly affect seasonal rainfall patterns that sustain hundreds of millions of livelihoods."
        );

        response.setConclusion(
                "As India continues its pioneering 43rd and 44th scientific expeditions, the synthesis of research into accessible knowledge represents a decisive leap forward. " +
                "By transforming dense expedition reports into actionable insights, PolarScience empowers researchers, students, and citizens to collaborate in safeguarding " +
                "our fragile polar frontiers."
        );

        return response;
    }

    @Override
    public AIQuizResponse generateQuiz(AIQuizRequest request) {
        int count = request.getQuestionCount() > 0 ? request.getQuestionCount() : 5;
        String type = request.getQuestionType() != null ? request.getQuestionType() : "MCQ";
        String diff = request.getDifficulty() != null ? request.getDifficulty().name() : "BEGINNER";

        AIQuizResponse response = new AIQuizResponse();
        response.setQuizTitle("Polar Science Knowledge Check: Cryosphere & Expeditions");
        response.setTopic("Polar Climate, Research Stations & Oceanography");
        response.setDifficulty(diff);

        List<AIQuizResponse.AIQuizQuestionDto> questions = new ArrayList<>();

        if ("TRUE_FALSE".equalsIgnoreCase(type)) {
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "Antarctica is scientifically classified as the largest desert on Earth.",
                    Arrays.asList("True", "False"),
                    "True",
                    "Antarctica receives very little annual precipitation, qualifying it meteorologically as a cold desert.",
                    "TRUE_FALSE"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "India's first permanent research station in Antarctica was named Bharati.",
                    Arrays.asList("True", "False"),
                    "False",
                    "India's first permanent Antarctic base was Dakshin Gangotri (1983). Bharati was constructed later in 2012.",
                    "TRUE_FALSE"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "Sea ice is formed directly from freezing salty ocean water.",
                    Arrays.asList("True", "False"),
                    "True",
                    "Sea ice forms when seawater reaches approximately -1.8°C, expelling salt into brine pockets.",
                    "TRUE_FALSE"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "The Arctic ice cap rests directly on land, while Antarctica is an ocean surrounded by continents.",
                    Arrays.asList("True", "False"),
                    "False",
                    "It is the opposite: the Arctic is an ocean covered by sea ice surrounded by land, while Antarctica is a continent covered by an ice sheet surrounded by oceans.",
                    "TRUE_FALSE"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "India operates an Arctic research station named Himadri in Ny-Ålesund, Norway.",
                    Arrays.asList("True", "False"),
                    "True",
                    "Himadri was dedicated to the nation in 2008 and is situated in the international research settlement of Ny-Ålesund, Svalbard.",
                    "TRUE_FALSE"
            ));
            if (count > 5) {
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Fresh snow has an albedo of over 80%, meaning it reflects most incoming solar radiation.",
                        Arrays.asList("True", "False"),
                        "True",
                        "Fresh, dry snow reflects between 80% to 90% of solar radiation back into space.",
                        "TRUE_FALSE"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Polar bears and penguins inhabit the exact same geographical polar regions.",
                        Arrays.asList("True", "False"),
                        "False",
                        "Polar bears live exclusively in the Arctic (North Pole), while wild penguins live in the Southern Hemisphere, predominantly Antarctica.",
                        "TRUE_FALSE"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Antarctic Bottom Water (AABW) is the warmest water mass in the world oceans.",
                        Arrays.asList("True", "False"),
                        "False",
                        "AABW is the coldest, saltiest, and densest water mass on Earth, sinking to the ocean abyss.",
                        "TRUE_FALSE"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "The Antarctic Treaty preserves the continent exclusively for peaceful scientific research.",
                        Arrays.asList("True", "False"),
                        "True",
                        "Signed in 1959, the Antarctic Treaty prohibits military activity, mineral mining, and nuclear testing.",
                        "TRUE_FALSE"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Ice cores drilled in Antarctica contain air bubbles trapped hundreds of thousands of years ago.",
                        Arrays.asList("True", "False"),
                        "True",
                        "As snow compacts into glacial ice, atmospheric air is hermetically sealed in microscopic bubbles.",
                        "TRUE_FALSE"
                ));
            }
        } else {
            // MCQ questions
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "What is India's operational Antarctic research station situated in the Larsemann Hills called?",
                    Arrays.asList("Dakshin Gangotri", "Bharati", "Himadri", "Maitri"),
                    "Bharati",
                    "Bharati was commissioned in 2012 at Larsemann Hills, Antarctica, providing state-of-the-art laboratory facilities.",
                    "MCQ"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "What scientific property causes polar ice to reflect the vast majority of incoming solar radiation back into space?",
                    Arrays.asList("Cryo-absorption", "Albedo effect", "Thermal radiation", "Refraction index"),
                    "Albedo effect",
                    "Albedo measures surface reflectivity. Fresh snow reflects up to 90% of incoming sunlight.",
                    "MCQ"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "In which archipelago is India's Arctic research station 'Himadri' located?",
                    Arrays.asList("Svalbard (Norway)", "Greenland (Denmark)", "Novaya Zemlya (Russia)", "Baffin Island (Canada)"),
                    "Svalbard (Norway)",
                    "Himadri is situated at Ny-Ålesund in the Svalbard archipelago of Norway, dedicated in 2008.",
                    "MCQ"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "Which Indian nodal agency coordinates polar expeditions under the Ministry of Earth Sciences?",
                    Arrays.asList("ISRO", "NCPOR (Goa)", "DRDO", "CSIR-NIO"),
                    "NCPOR (Goa)",
                    "The National Centre for Polar and Ocean Research (NCPOR), located in Vasco da Gama, Goa, manages India's Antarctic, Arctic, and Southern Ocean programs.",
                    "MCQ"
            ));
            questions.add(new AIQuizResponse.AIQuizQuestionDto(
                    "How do scientists extract historical atmospheric and temperature records spanning hundreds of thousands of years from Antarctica?",
                    Arrays.asList("Deep sea dredging", "Ice core drilling", "Seismic radar reflection", "Magnetic anomaly mapping"),
                    "Ice core drilling",
                    "Cylindrical ice cores drilled from continental ice sheets trap atmospheric air bubbles preserved over thousands of centuries.",
                    "MCQ"
            ));

            if (count > 5) {
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "What is the densest and coldest water mass in the global ocean, formed around Antarctic coastal margins?",
                        Arrays.asList("North Atlantic Deep Water", "Antarctic Bottom Water (AABW)", "Mediterranean Outflow", "Indian Ocean Central Water"),
                        "Antarctic Bottom Water (AABW)",
                        "AABW is formed through intense brine rejection during sea ice freezing, driving the global thermohaline conveyor belt.",
                        "MCQ"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Which year did India launch its first scientific expedition to Antarctica?",
                        Arrays.asList("1971", "1981", "1991", "2001"),
                        "1981",
                        "India's first Antarctic expedition departed on December 6, 1981, landing on the icy continent in January 1982.",
                        "MCQ"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "Which ocean surrounds the entire Antarctic continent in an unbroken eastward current ring?",
                        Arrays.asList("Arctic Ocean", "Southern Ocean", "Atlantic Ocean", "Pacific Ocean"),
                        "Southern Ocean",
                        "The Southern Ocean is dominated by the Antarctic Circumpolar Current (ACC), the strongest ocean current on Earth.",
                        "MCQ"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "What natural phenomenon displays shimmering curtains of light in polar night skies due to solar wind collisions?",
                        Arrays.asList("Aurora Borealis & Australis", "Halos & Sun Dogs", "Mirage Fata Morgana", "Crepuscular Rays"),
                        "Aurora Borealis & Australis",
                        "Charged solar wind particles colliding with oxygen and nitrogen molecules in the upper atmosphere generate the polar auroras.",
                        "MCQ"
                ));
                questions.add(new AIQuizResponse.AIQuizQuestionDto(
                        "What is the primary food source for baleen whales, seals, and penguins in the Southern Ocean food web?",
                        Arrays.asList("Antarctic Krill", "Jellyfish", "Kelp", "Polar Cod"),
                        "Antarctic Krill",
                        "Antarctic krill (Euphausia superba) form the cornerstone keystone species of the polar marine ecosystem.",
                        "MCQ"
                ));
            }
        }

        // Limit to requested count
        if (questions.size() > count) {
            questions = questions.subList(0, count);
        }

        response.setQuestions(questions);
        return response;
    }

    @Override
    public AISocialResponse generateSocial(AISocialRequest request) {
        String platform = request.getPlatform() != null ? request.getPlatform() : "Instagram";
        String rawText = request.getText() != null ? request.getText() : "";
        String tone = request.getTone() != null ? request.getTone() : "Engaging";

        AISocialResponse response = new AISocialResponse();
        response.setPlatform(platform);

        if ("Instagram".equalsIgnoreCase(platform)) {
            response.setCaption(
                    "❄️ Did you know that polar ice acts as Earth's giant thermal shield? 🛡️\n\n" +
                    "Indian scientists deployed at Bharati & Maitri stations in Antarctica are recording critical data " +
                    "on cryospheric albedo and ocean currents. When bright white polar ice reflects solar radiation back into space, " +
                    "it directly stabilizes temperatures around the world — including our Indian monsoon cycles! 🌏🌊\n\n" +
                    "Swipe to discover how polar ice cores unlock 800,000 years of Earth's climate history! 🔍🧊\n\n" +
                    "🔗 Explore full expedition datasets on PolarScience portal (Link in bio!)\n\n" +
                    "#PolarScience #Antarctica #NCPOR #MoES #BharatiStation #ClimateAction #Cryosphere #IndiaInAntarctica #SmartEducation"
            );
            response.setShortDescription("Discover how polar ice reflects solar heat and regulates global climate cycles.");
            response.setHashtags(Arrays.asList("#PolarScience", "#Antarctica", "#NCPOR", "#MoES", "#BharatiStation", "#ClimateScience", "#SIH2026"));
            response.setCallToAction("Double tap if you support scientific climate research! Save for later study 📌");

            // Social Card Visual preview metadata
            response.setCardTitle("Earth's Giant Ice Shield");
            response.setCardSubtitle("How Antarctica Regulates Planetary Climate");
            response.setCardFact("Antarctic ice reflects up to 90% of solar radiation directly back into space!");
            response.setCardBadge("NCPOR • MoES India");
            response.setCardThemeColor("#0284c7");

        } else if ("LinkedIn".equalsIgnoreCase(platform)) {
            response.setCaption(
                    "Decoupling Polar Cryospheric Dynamics: A National Imperative for Climate Resilience 🇮🇳🔬\n\n" +
                    "The National Centre for Polar and Ocean Research (NCPOR), Ministry of Earth Sciences, continues to advance " +
                    "India's leadership in high-latitude scientific inquiry across Antarctica, the Arctic, and the Southern Ocean.\n\n" +
                    "Key takeaways from our latest synthesis:\n" +
                    "🔹 Cryosphere-Monsoon Teleconnections: High-resolution telemetry from Bharati Station reveals strong coupling between Southern Ocean heat flux and tropical precipitation anomalies.\n" +
                    "🔹 Long-Term Monitoring: Over 35 years of unbroken meteorological records from Maitri Station provide benchmark datasets for global CMIP climate models.\n" +
                    "🔹 Open Science & Dissemination: Archiving expedition reports and opening scientific datasets fosters collaboration between academia, educators, and the next generation of researchers.\n\n" +
                    "Access the complete repository of expedition reports, datasets, and AI-assisted educational modules at the official PolarScience Portal.\n\n" +
                    "#PolarResearch #ClimatePolicy #NationalCentreForPolarAndOceanResearch #MoES #Sustainability #Geosciences #Oceanography"
            );
            response.setShortDescription("Scientific overview of India's polar research program and its implications for climate policy.");
            response.setHashtags(Arrays.asList("#PolarResearch", "#NCPOR", "#MoES", "#ClimateScience", "#DataScience", "#IndiaInAntarctica"));
            response.setCallToAction("Read the full peer-reviewed expedition report on the PolarScience portal.");
            response.setCardTitle("India's Polar Science Repository");
            response.setCardSubtitle("MoES / NCPOR Research Dissemination");
            response.setCardFact("Over 40 years of continuous scientific expeditions to Antarctica & the Arctic.");
            response.setCardBadge("Scientific Briefing");
            response.setCardThemeColor("#0f172a");

        } else if ("Twitter".equalsIgnoreCase(platform) || "X".equalsIgnoreCase(platform)) {
            response.setCaption(
                    "Did you know? Antarctic sea ice plays an indispensable role in regulating Earth's climate & driving deep ocean currents. 🧊🌊\n\n" +
                    "Explore 40+ years of Indian expedition reports, open datasets & AI learning tools on #PolarScience!\n\n" +
                    "📍 @NCPOR_Goa @MoesGoI\n" +
                    "#Antarctica #ClimateScience #MoES"
            );
            response.setShortDescription("Quick bite on Antarctic sea ice importance and open expedition datasets.");
            response.setHashtags(Arrays.asList("#PolarScience", "#Antarctica", "#NCPOR", "#MoES", "#ClimateScience"));
            response.setCallToAction("Explore datasets: https://polarscience.moes.gov.in");
            response.setCardTitle("Antarctic Sea Ice & Global Climate");
            response.setCardSubtitle("Real-time telemetry from Bharati Station");
            response.setCardFact("Antarctica holds 61% of Earth's freshwater reserves.");
            response.setCardBadge("MoES Polar Portal");
            response.setCardThemeColor("#0369a1");

        } else { // Facebook
            response.setCaption(
                    "Discover the wonders of India's polar research stations! 🇮🇳❄️\n\n" +
                    "From the blizzard-swept plains of Antarctica to the frozen fjords of the Arctic, Indian researchers at Bharati, " +
                    "Maitri, and Himadri are studying how glaciers, ocean currents, and wildlife respond to global change.\n\n" +
                    "Visit the new PolarScience portal to explore photographs, expedition films, scientific datasets, and interactive quizzes for students!\n\n" +
                    "#PolarScience #NCPOR #MoES #Antarctica #ScienceForEveryone"
            );
            response.setShortDescription("Engaging public outreach post celebrating Indian polar stations and student learning resources.");
            response.setHashtags(Arrays.asList("#PolarScience", "#NCPOR", "#MoES", "#Antarctica", "#Arctic", "#SmartIndiaHackathon"));
            response.setCallToAction("Click below to start exploring the Knowledge Repository!");
            response.setCardTitle("Journey to the Ends of the Earth");
            response.setCardSubtitle("Explore India's Polar Science Portal");
            response.setCardFact("Over 10,000 scientists and logistics personnel have participated in Indian polar expeditions.");
            response.setCardBadge("National Outreach");
            response.setCardThemeColor("#1e40af");
        }

        return response;
    }
}
