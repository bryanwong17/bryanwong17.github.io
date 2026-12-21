// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-graduated-one-year-early-with-a-b-s-in-computer-science-from-ntust-taiwan",
          title: 'Graduated one year early with a B.S. in Computer Science from NTUST :taiwan:...',
          description: "",
          section: "News",handler: () => {
                window.open("https://www.ntust.edu.tw/?Lang=en", "_blank");
              },},{id: "news-started-the-m-s-program-at-the-graduate-school-of-data-science-gsds-kaist",
          title: 'Started the M.S. program at the Graduate School of Data Science (GSDS), KAIST....',
          description: "",
          section: "News",handler: () => {
                window.open("https://gsds.kaist.ac.kr/eng", "_blank");
              },},{id: "news-a-paper-on-gender-pay-gap-analysis-has-been-accepted-at-ic2s2-2022-and-kcc-2022",
          title: 'A paper on gender pay-gap analysis has been accepted at IC2S2 2022 and...',
          description: "",
          section: "News",handler: () => {
                window.open("https://boothuchicagocaai.wixsite.com/website-2/", "_blank");
              },},{id: "news-successfully-defended-my-master-s-thesis",
          title: 'Successfully defended my Master’s thesis.',
          description: "",
          section: "News",},{id: "news-started-the-ph-d-program-at-the-graduate-school-of-data-science-gsds-kaist",
          title: 'Started the Ph.D. program at the Graduate School of Data Science (GSDS), KAIST....',
          description: "",
          section: "News",handler: () => {
                window.open("https://gsds.kaist.ac.kr/eng", "_blank");
              },},{id: "news-a-paper-on-predicted-loss-active-learning-has-been-accepted-at-bmc-medical-imaging",
          title: 'A paper on predicted-loss active learning has been accepted at BMC Medical Imaging....',
          description: "",
          section: "News",handler: () => {
                window.open("https://bmcmedimaging.biomedcentral.com/", "_blank");
              },},{id: "news-two-papers-rethinking-mil-fe-and-time-series-mil-have-been-accepted-at-ieee-isbi-2025",
          title: 'Two papers (Rethinking MIL FE and Time Series MIL) have been accepted at...',
          description: "",
          section: "News",handler: () => {
                window.open("https://doi.org/10.1109/ISBI60581.2025.10981015", "_blank");
              },},{id: "news-one-paper-rmts-has-been-accepted-at-naacl-2025-findings",
          title: 'One paper (RMTS) has been accepted at NAACL 2025 Findings.',
          description: "",
          section: "News",handler: () => {
                window.open("https://aclanthology.org/2025.findings-naacl.322/", "_blank");
              },},{id: "news-new-preprint-few-shot-learning-from-gigapixel-images-via-hierarchical-vision-language-alignment-and-modeling",
          title: 'New preprint: Few-Shot Learning from Gigapixel Images via Hierarchical Vision-Language Alignment and Modeling....',
          description: "",
          section: "News",handler: () => {
                window.open("https://arxiv.org/abs/2505.17982", "_blank");
              },},{id: "news-one-paper-micromil-has-been-accepted-at-miccai-2025",
          title: 'One paper (MicroMIL) has been accepted at MICCAI 2025.',
          description: "",
          section: "News",handler: () => {
                window.open("https://papers.miccai.org/miccai-2025/0566-Paper0707.html", "_blank");
              },},{id: "news-selected-as-a-student-volunteer-at-miccai-2025-held-in-daejeon-south-korea-from-sept-23-to-27-2025",
          title: 'Selected as a student volunteer at MICCAI 2025, held in Daejeon, South Korea,...',
          description: "",
          section: "News",handler: () => {
                window.open("https://conferences.miccai.org/2025/en/default.asp", "_blank");
              },},{id: "news-one-paper-mf2vec-has-been-accepted-at-cikm-2025",
          title: 'One paper (MF2Vec) has been accepted at CIKM 2025.',
          description: "",
          section: "News",handler: () => {
                window.open("https://doi.org/10.1145/3746252.3761099", "_blank");
              },},{id: "news-one-paper-lokt-has-been-accepted-at-emnlp-2025-findings",
          title: 'One paper (LOKT) has been accepted at EMNLP 2025 Findings.',
          description: "",
          section: "News",handler: () => {
                window.open("https://aclanthology.org/2025.findings-emnlp.874/", "_blank");
              },},{id: "news-presented-micromil-at-miccai-2025-in-daejeon-south-korea-kr",
          title: 'Presented MicroMIL at MICCAI 2025 in Daejeon, South Korea :kr:',
          description: "",
          section: "News",handler: () => {
                window.open("https://papers.miccai.org/miccai-2025/0566-Paper0707.html", "_blank");
              },},{id: "news-one-paper-hive-mil-has-been-accepted-at-neurips-2025",
          title: 'One paper (HiVE-MIL) has been accepted at NeurIPS 2025.',
          description: "",
          section: "News",handler: () => {
                window.open("https://papers.nips.cc/paper_files/paper/2025/hash/675dc71676eb3bec5326824365a9bac2-Abstract-Conference.html", "_blank");
              },},{id: "news-awarded-the-daewoong-foundation-global-scholarship-program-nov-2025-feb-2026-supporting-outstanding-international-students-in-south-korea",
          title: 'Awarded the Daewoong Foundation Global Scholarship Program (Nov. 2025 – Feb. 2026), supporting...',
          description: "",
          section: "News",handler: () => {
                window.open("https://www.studykoreanews.com/news/articleView.html?idxno=1602", "_blank");
              },},{id: "news-presented-hive-mil-at-neurips-2025-in-san-diego-california-usa-us",
          title: 'Presented HiVE-MIL at NeurIPS 2025 in San Diego, California, USA :us:',
          description: "",
          section: "News",handler: () => {
                window.open("https://papers.nips.cc/paper_files/paper/2025/hash/675dc71676eb3bec5326824365a9bac2-Abstract-Conference.html", "_blank");
              },},{id: "news-awarded-the-outstanding-award-best-runner-up-from-the-graduate-school-of-data-science-gsds-kaist-based-on-the-2025-annual-research-performance-evaluation",
          title: 'Awarded the Outstanding Award (Best Runner-up) from the Graduate School of Data Science...',
          description: "",
          section: "News",},{id: "news-awarded-the-a-star-research-attachment-programme-arap-fellowship-for-visiting-ph-d-research-at-a-star-iaic-june-2026-aug-2027-supervised-by-dr-xun-xu",
          title: 'Awarded the A*STAR Research Attachment Programme (ARAP) fellowship for visiting Ph.D. research at...',
          description: "",
          section: "News",handler: () => {
                window.open("https://www.a-star.edu.sg/scholarships/home/international-awards/astar-research-attachment-programme-arap", "_blank");
              },},{id: "news-one-paper-reasoning-trace-divergence-an-empirical-signal-for-trustworthy-black-box-mllms-in-histopathology-classification-has-been-accepted-at-miccai-2026",
          title: 'One paper (Reasoning Trace Divergence: An Empirical Signal for Trustworthy Black-Box MLLMs in...',
          description: "",
          section: "News",handler: () => {
                window.open("https://papers.miccai.org/miccai-2026/0865-Paper6450.html", "_blank");
              },},{id: "news-moved-to-singapore-to-start-my-research-visit-at-a-star-iaic-singapore",
          title: 'Moved to Singapore to start my research visit at A*STAR IAIC :singapore:',
          description: "",
          section: "News",},{id: "news-new-preprint-beyond-relevance-bayesian-evidence-acquisition-for-agentic-whole-slide-image-reasoning",
          title: 'New preprint: Beyond Relevance: Bayesian Evidence Acquisition for Agentic Whole-Slide Image Reasoning.',
          description: "",
          section: "News",handler: () => {
                window.open("https://arxiv.org/abs/2608.05757", "_blank");
              },},{id: "news-new-preprint-bayespath-reliability-aware-bayesian-reasoning-for-whole-slide-pathology-agents",
          title: 'New preprint: BayesPath: Reliability-Aware Bayesian Reasoning for Whole-Slide Pathology Agents.',
          description: "",
          section: "News",handler: () => {
                window.open("https://arxiv.org/abs/2611.33935", "_blank");
              },},{id: "publications-analyzing-gender-pay-gap-in-stem-fields-by-life-trajectory",
          title: 'Analyzing Gender Pay Gap in STEM Fields by Life Trajectory',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/gender-pay-gap/";
            },},{id: "publications-a-predicted-loss-based-active-learning-approach-for-robust-cancer-pathology-image-analysis-in-the-workplace",
          title: 'A Predicted-Loss Based Active Learning Approach for Robust Cancer Pathology Image Analysis in...',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/predicted-loss-active-learning/";
            },},{id: "publications-premix-label-efficient-multiple-instance-learning-via-non-contrastive-pre-training-and-feature-mixing",
          title: 'PreMix: Label-Efficient Multiple Instance Learning via Non-Contrastive Pre-Training and Feature Mixing',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/premix/";
            },},{id: "publications-towards-classifying-histopathological-microscope-images-as-time-series-data",
          title: 'Towards Classifying Histopathological Microscope Images as Time Series Data',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/microscope-images-as-time-series/";
            },},{id: "publications-rethinking-pre-trained-feature-extractor-selection-in-multiple-instance-learning-for-whole-slide-image-classification",
          title: 'Rethinking Pre-Trained Feature Extractor Selection in Multiple Instance Learning for Whole Slide Image...',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/feature-extractor-selection/";
            },},{id: "publications-rationale-behind-essay-scores-enhancing-s-llm-39-s-multi-trait-essay-scoring-with-rationale-generated-by-llms",
          title: 'Rationale Behind Essay Scores: Enhancing S-LLM&amp;#39;s Multi-Trait Essay Scoring with Rationale Generated by...',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/rmts/";
            },},{id: "publications-leveraging-spatial-context-for-positive-pair-sampling-in-histopathology-image-representation-learning",
          title: 'Leveraging Spatial Context for Positive Pair Sampling in Histopathology Image Representation Learning',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/spatial-positive-pairs/";
            },},{id: "publications-micromil-graph-based-multiple-instance-learning-for-context-aware-diagnosis-with-microscopic-images",
          title: 'MicroMIL: Graph-Based Multiple Instance Learning for Context-Aware Diagnosis with Microscopic Images',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/micromil/";
            },},{id: "publications-leveraging-multi-facet-paths-for-heterogeneous-graph-representation-learning",
          title: 'Leveraging Multi-Facet Paths for Heterogeneous Graph Representation Learning',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/mf2vec/";
            },},{id: "publications-not-all-options-are-created-equal-textual-option-weighting-for-token-efficient-llm-based-knowledge-tracing",
          title: 'Not All Options Are Created Equal: Textual Option Weighting for Token-Efficient LLM-Based Knowledge...',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/lokt/";
            },},{id: "publications-few-shot-learning-from-gigapixel-images-via-hierarchical-vision-language-alignment-and-modeling",
          title: 'Few-Shot Learning from Gigapixel Images via Hierarchical Vision-Language Alignment and Modeling',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/hive-mil/";
            },},{id: "publications-reasoning-trace-divergence-an-empirical-signal-for-trustworthy-black-box-mllms-in-histopathology-classification",
          title: 'Reasoning Trace Divergence: An Empirical Signal for Trustworthy Black-Box MLLMs in Histopathology Classification...',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/reasoning-trace-divergence/";
            },},{id: "publications-beyond-relevance-bayesian-evidence-acquisition-for-agentic-whole-slide-image-reasoning",
          title: 'Beyond Relevance: Bayesian Evidence Acquisition for Agentic Whole-Slide Image Reasoning',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/beacon/";
            },},{id: "publications-bayespath-reliability-aware-bayesian-reasoning-for-whole-slide-pathology-agents",
          title: 'BayesPath: Reliability-Aware Bayesian Reasoning for Whole-Slide Pathology Agents',
          description: "",
          section: "Publications",handler: () => {
              window.location.href = "/publications/bayespath/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%62%72%79%61%6E.%77%6F%6E%67@%6B%61%69%73%74.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/bryanwong17", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/bryanwongg", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=4RmNmQcAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
