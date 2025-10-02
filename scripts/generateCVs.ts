/**
 * CV Generation Script
 * Generates 100 diverse CVs in multiple languages with various tech skills
 * Uses template-based generation (no API keys required)
 */

import fs from 'fs';
import path from 'path';

interface CVData {
  id: string;
  name: string;
  language: string;
  content: string;
  category: string; // mobile, backend, frontend, fullstack, devops, data, etc.
}

const languages = ['en', 'es', 'fr', 'de'];

// Skills categorized by domain - intentionally avoiding direct job titles
const skillCategories = {
  mobile: {
    platforms: ['iOS', 'Android', 'React Native', 'Flutter', 'Xamarin', 'Ionic', 'SwiftUI', 'Jetpack Compose'],
    languages: ['Swift', 'Kotlin', 'Objective-C', 'Java', 'Dart'],
    tools: ['Xcode', 'Android Studio', 'Firebase', 'TestFlight', 'Fastlane', 'CocoaPods', 'Gradle'],
    concepts: ['Mobile UI/UX', 'App Store deployment', 'Push notifications', 'In-app purchases', 'Offline-first', 'ARKit', 'Core Data', 'Room Database']
  },
  backend: {
    languages: ['Node.js', 'Python', 'Java', 'Go', 'Ruby', 'PHP', 'C#', 'Rust'],
    frameworks: ['Express', 'Django', 'Spring Boot', 'FastAPI', 'Rails', 'Laravel', '.NET Core', 'Actix'],
    databases: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Cassandra', 'DynamoDB'],
    tools: ['Docker', 'Kubernetes', 'Microservices', 'REST APIs', 'GraphQL', 'gRPC', 'Message Queues']
  },
  frontend: {
    frameworks: ['React', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 'Remix'],
    languages: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Sass', 'Less'],
    tools: ['Webpack', 'Vite', 'Tailwind CSS', 'Material UI', 'Storybook', 'Jest', 'Cypress'],
    concepts: ['Responsive design', 'Web accessibility', 'Performance optimization', 'PWA']
  },
  devops: {
    tools: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'CircleCI', 'Terraform', 'Ansible', 'Prometheus', 'Grafana'],
    platforms: ['AWS', 'Azure', 'GCP', 'DigitalOcean', 'Heroku'],
    concepts: ['CI/CD', 'Infrastructure as Code', 'Monitoring', 'Container orchestration', 'Cloud architecture']
  },
  data: {
    languages: ['Python', 'R', 'SQL', 'Scala', 'Julia'],
    tools: ['Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Spark', 'Hadoop', 'Airflow'],
    concepts: ['Machine Learning', 'Data visualization', 'ETL pipelines', 'Big Data', 'Statistical analysis']
  }
};

// Translations for common CV terms
const translations = {
  en: {
    experience: 'Professional Experience',
    skills: 'Technical Skills',
    education: 'Education',
    projects: 'Projects',
    years: 'years',
    summary: 'Professional Summary',
  },
  es: {
    experience: 'Experiencia Profesional',
    skills: 'Habilidades Técnicas',
    education: 'Educación',
    projects: 'Proyectos',
    years: 'años',
    summary: 'Resumen Profesional',
  },
  fr: {
    experience: 'Expérience Professionnelle',
    skills: 'Compétences Techniques',
    education: 'Formation',
    projects: 'Projets',
    years: 'ans',
    summary: 'Résumé Professionnel',
  },
  de: {
    experience: 'Berufserfahrung',
    skills: 'Technische Fähigkeiten',
    education: 'Ausbildung',
    projects: 'Projekte',
    years: 'Jahre',
    summary: 'Berufliche Zusammenfassung',
  }
};

const firstNames = ['Alex', 'Maria', 'John', 'Sophie', 'David', 'Emma', 'Michael', 'Lisa', 'Carlos', 'Anna',
                    'Thomas', 'Julia', 'Daniel', 'Sarah', 'Robert', 'Laura', 'Pierre', 'Elena', 'Hans', 'Isabel'];

const lastNames = ['Smith', 'García', 'Müller', 'Dubois', 'Johnson', 'Martínez', 'Schmidt', 'Bernard',
                   'Williams', 'López', 'Fischer', 'Petit', 'Brown', 'González', 'Weber', 'Durand', 'Jones'];

const companies = ['TechCorp', 'InnoSoft', 'DataFlow', 'CloudWorks', 'AppVentures', 'CodeFactory',
                   'ByteLabs', 'PixelForge', 'NexGen Solutions', 'Digital Innovations'];

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomChoices<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function generateCV(id: number): CVData {
  const category = randomChoice(['mobile', 'mobile', 'backend', 'frontend', 'fullstack', 'devops', 'data']);
  const language = randomChoice(languages);
  const name = `${randomChoice(firstNames)} ${randomChoice(lastNames)}`;
  const yearsExp = Math.floor(Math.random() * 10) + 1;

  const t = translations[language as keyof typeof translations];

  // Select skills based on category
  let primarySkills: string[] = [];
  let secondarySkills: string[] = [];

  if (category === 'mobile') {
    primarySkills = [
      ...randomChoices(skillCategories.mobile.platforms, 2),
      ...randomChoices(skillCategories.mobile.languages, 2),
      ...randomChoices(skillCategories.mobile.tools, 3),
      ...randomChoices(skillCategories.mobile.concepts, 2)
    ];
    secondarySkills = randomChoices(skillCategories.backend.languages, 1);
  } else if (category === 'backend') {
    primarySkills = [
      ...randomChoices(skillCategories.backend.languages, 2),
      ...randomChoices(skillCategories.backend.frameworks, 2),
      ...randomChoices(skillCategories.backend.databases, 2),
      ...randomChoices(skillCategories.backend.tools, 2)
    ];
  } else if (category === 'frontend') {
    primarySkills = [
      ...randomChoices(skillCategories.frontend.frameworks, 2),
      ...randomChoices(skillCategories.frontend.languages, 3),
      ...randomChoices(skillCategories.frontend.tools, 2),
      ...randomChoices(skillCategories.frontend.concepts, 2)
    ];
  } else if (category === 'fullstack') {
    primarySkills = [
      ...randomChoices(skillCategories.frontend.frameworks, 1),
      ...randomChoices(skillCategories.backend.languages, 1),
      ...randomChoices(skillCategories.backend.databases, 1),
      ...randomChoices(skillCategories.frontend.tools, 1)
    ];
  } else if (category === 'devops') {
    primarySkills = [
      ...randomChoices(skillCategories.devops.tools, 3),
      ...randomChoices(skillCategories.devops.platforms, 2),
      ...randomChoices(skillCategories.devops.concepts, 2)
    ];
  } else if (category === 'data') {
    primarySkills = [
      ...randomChoices(skillCategories.data.languages, 2),
      ...randomChoices(skillCategories.data.tools, 3),
      ...randomChoices(skillCategories.data.concepts, 2)
    ];
  }

  const allSkills = [...primarySkills, ...secondarySkills];

  // Generate CV content
  const content = `${name}

${t.summary}
${generateSummary(category, yearsExp, language)}

${t.skills}
${allSkills.map(skill => `• ${skill}`).join('\n')}

${t.experience}
${generateExperience(category, yearsExp, language, allSkills)}

${t.education}
${generateEducation(language)}

${t.projects}
${generateProjects(category, allSkills, language)}
`;

  return {
    id: `cv_${String(id).padStart(3, '0')}`,
    name,
    language,
    content,
    category
  };
}

function generateSummary(category: string, years: number, lang: string): string {
  const summaries = {
    en: {
      mobile: `Experienced professional with ${years} years building high-performance applications for iOS and Android platforms. Passionate about creating intuitive user experiences and scalable solutions.`,
      backend: `Skilled engineer with ${years} years designing and implementing robust server-side solutions. Expert in building scalable APIs and distributed systems.`,
      frontend: `Creative technologist with ${years} years crafting responsive and accessible web interfaces. Strong focus on performance and user experience.`,
      fullstack: `Versatile engineer with ${years} years working across the entire technology stack. Experienced in both client and server-side development.`,
      devops: `Infrastructure specialist with ${years} years automating deployment pipelines and managing cloud infrastructure. Passionate about reliability and efficiency.`,
      data: `Analytical professional with ${years} years extracting insights from complex datasets. Experienced in building ML models and data pipelines.`
    },
    es: {
      mobile: `Profesional experimentado con ${years} años desarrollando aplicaciones de alto rendimiento para plataformas iOS y Android. Apasionado por crear experiencias de usuario intuitivas.`,
      backend: `Ingeniero capacitado con ${years} años diseñando soluciones robustas del lado del servidor. Experto en construir APIs escalables.`,
      frontend: `Tecnólogo creativo con ${years} años creando interfaces web responsivas y accesibles. Fuerte enfoque en rendimiento.`,
      fullstack: `Ingeniero versátil con ${years} años trabajando en todo el stack tecnológico.`,
      devops: `Especialista en infraestructura con ${years} años automatizando pipelines de despliegue.`,
      data: `Profesional analítico con ${years} años extrayendo información de conjuntos de datos complejos.`
    },
    fr: {
      mobile: `Professionnel expérimenté avec ${years} ans de développement d'applications haute performance pour iOS et Android. Passionné par la création d'expériences utilisateur intuitives.`,
      backend: `Ingénieur qualifié avec ${years} ans de conception de solutions serveur robustes. Expert en APIs évolutives.`,
      frontend: `Technologue créatif avec ${years} ans de création d'interfaces web réactives et accessibles.`,
      fullstack: `Ingénieur polyvalent avec ${years} ans de travail sur toute la pile technologique.`,
      devops: `Spécialiste infrastructure avec ${years} ans d'automatisation des pipelines de déploiement.`,
      data: `Professionnel analytique avec ${years} ans d'extraction d'insights à partir de données complexes.`
    },
    de: {
      mobile: `Erfahrener Fachmann mit ${years} Jahren Entwicklung leistungsstarker Anwendungen für iOS und Android. Leidenschaftlich für intuitive Benutzererfahrungen.`,
      backend: `Qualifizierter Ingenieur mit ${years} Jahren Gestaltung robuster serverseitiger Lösungen. Experte für skalierbare APIs.`,
      frontend: `Kreativer Technologe mit ${years} Jahren Erstellung responsiver und barrierefreier Web-Schnittstellen.`,
      fullstack: `Vielseitiger Ingenieur mit ${years} Jahren Arbeit am gesamten Technologie-Stack.`,
      devops: `Infrastruktur-Spezialist mit ${years} Jahren Automatisierung von Deployment-Pipelines.`,
      data: `Analytischer Fachmann mit ${years} Jahren Extraktion von Erkenntnissen aus komplexen Datensätzen.`
    }
  };

  return summaries[lang as keyof typeof summaries][category as keyof typeof summaries['en']];
}

function generateExperience(category: string, years: number, lang: string, skills: string[]): string {
  const company1 = randomChoice(companies);
  const company2 = randomChoice(companies.filter(c => c !== company1));
  const t = translations[lang as keyof typeof translations];

  const skill1 = randomChoice(skills);
  const skill2 = randomChoice(skills.filter(s => s !== skill1));

  return `${company1} (${Math.max(1, years - 3)} ${t.years})
• Built scalable solutions using ${skill1} and ${skill2}
• Improved performance and reliability of critical systems
• Collaborated with cross-functional teams

${company2} (${Math.min(3, years)} ${t.years})
• Developed and maintained production applications
• Implemented best practices and code quality standards`;
}

function generateEducation(lang: string): string {
  const degrees = {
    en: 'Bachelor of Science in Computer Science',
    es: 'Licenciatura en Ciencias de la Computación',
    fr: 'Licence en Informatique',
    de: 'Bachelor of Science in Informatik'
  };

  return degrees[lang as keyof typeof degrees];
}

function generateProjects(category: string, skills: string[], lang: string): string {
  const projectTypes = {
    mobile: ['E-commerce app', 'Social networking app', 'Health tracking app'],
    backend: ['REST API service', 'Microservices platform', 'Real-time data processor'],
    frontend: ['Dashboard application', 'E-commerce website', 'Content management system'],
    fullstack: ['Web application', 'SaaS platform', 'Collaboration tool'],
    devops: ['CI/CD pipeline', 'Infrastructure automation', 'Monitoring system'],
    data: ['Analytics platform', 'ML prediction model', 'Data visualization dashboard']
  };

  const projects = projectTypes[category as keyof typeof projectTypes] || projectTypes.backend;
  const project = randomChoice(projects);
  const tech = randomChoices(skills, 3);

  return `${project}
• Technologies: ${tech.join(', ')}
• Successfully delivered to production`;
}

async function main() {
  console.log('Generating 100 CVs...\n');

  const cvs: CVData[] = [];
  const categoryCount: Record<string, number> = {};

  for (let i = 1; i <= 100; i++) {
    const cv = generateCV(i);
    cvs.push(cv);
    categoryCount[cv.category] = (categoryCount[cv.category] || 0) + 1;

    // Save individual CV file
    const cvPath = path.join(process.cwd(), 'data', 'cvs', `${cv.id}.txt`);
    fs.writeFileSync(cvPath, cv.content);

    if (i % 10 === 0) {
      console.log(`Generated ${i}/100 CVs...`);
    }
  }

  // Save metadata
  const metadata = cvs.map(cv => ({
    id: cv.id,
    name: cv.name,
    language: cv.language,
    category: cv.category
  }));

  const metadataPath = path.join(process.cwd(), 'data', 'cvs', 'metadata.json');
  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

  console.log('\n✓ Generated 100 CVs successfully!');
  console.log('\nCategory distribution:');
  Object.entries(categoryCount).forEach(([category, count]) => {
    console.log(`  ${category}: ${count}`);
  });
  console.log('\nCVs saved to: data/cvs/');
  console.log('Metadata saved to: data/cvs/metadata.json');
}

main().catch(console.error);