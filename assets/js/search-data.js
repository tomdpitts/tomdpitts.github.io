// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-mathematics-amp-amp-philosophy-king-s-college-london-first-class-honours",
          title: 'Mathematics &amp;amp;amp; Philosophy, King’s College London - First class Honours',
          description: "",
          section: "News",},{id: "news-software-engineer-net-c-python-swift-java-kotlin-azure-cloud-ci-cd-devops-sql",
          title: 'Software Engineer: .NET/C#, Python, Swift, Java/Kotlin, Azure cloud, CI/CD devops, SQL…',
          description: "",
          section: "News",},{id: "news-chief-product-officer-at-forbes-cloud-100-ai-startup-lumachain-working-alongside-chief-ai-officer-dr-zongjian-zhang",
          title: 'Chief Product Officer at Forbes Cloud 100 AI startup Lumachain, working alongside Chief...',
          description: "",
          section: "News",},{id: "news-industry-professional-fellow-uts-data-science-institute",
          title: 'Industry/Professional Fellow, UTS Data Science Institute',
          description: "",
          section: "News",},{id: "news-stanford-xcs236-deep-generative-models",
          title: 'Stanford XCS236 - Deep Generative Models',
          description: "",
          section: "News",},{id: "news-nvidia-certified-associate-ai-infrastructure-and-operations",
          title: 'NVIDIA-Certified Associate: AI Infrastructure and Operations',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%6F%6D.%64.%70%69%74%74%73@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-cv_pdf',
        title: 'Cv_pdf',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=5Cy1K9cAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-8884-2381", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/tomdpitts", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tomdpitts", "_blank");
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
