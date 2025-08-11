'use client';

import Logo from './Logo';
// Using emoji icons instead of lucide-react for simplicity

const teamMembers = [
  {
    id: 1,
    name: 'Aquila, Rhyta',
    studentId: '2729328',
    role: 'Chef de Projet & Développeur Full-Stack',
    photo: '/rhyta photo.webp',
    contributions: [
      'Architecture de la base de données',
      'Développement du frontend React/Next.js',
      'Intégration des APIs de visualisation',
      'Coordination de l\'équipe et gestion du projet'
    ],
    skills: ['React', 'Next.js', 'SQL Server', 'Azure', 'Project Management'],
    github: 'https://github.com/aquila-rhyta',
    linkedin: 'https://linkedin.com/in/aquila-rhyta',
    email: 'aquila.rhyta@example.com'
  },
  {
    id: 2,
    name: 'Efoya, Eliezer Likonga',
    studentId: '2720783',
    role: 'Architecte Base de Données',
    photo: '/Eliezer Likonga Efoya.webp',
    contributions: [
      'Conception du schéma de base de données',
      'Développement des procédures stockées',
      'Optimisation des requêtes complexes',
      'Mise en place des déclencheurs'
    ],
    skills: ['SQL Server', 'T-SQL', 'Database Design', 'Performance Tuning', 'Azure SQL'],
    github: 'https://github.com/eliezer-efoya',
    linkedin: 'https://linkedin.com/in/eliezer-efoya',
    email: 'eliezer.efoya@example.com'
  },
  {
    id: 3,
    name: 'Elbaoui, Houssam',
    studentId: '2727730',
    role: 'Analyste de Données & Visualisation',
    photo: '/Houssem Elbaoui.webp',
    contributions: [
      'Analyse des données environnementales',
      'Création des tableaux de bord interactifs',
      'Développement des graphiques avec Chart.js',
      'Validation et nettoyage des données'
    ],
    skills: ['Python', 'Chart.js', 'Tableau', 'Data Analysis', 'Statistics'],
    github: 'https://github.com/houssam-elbaoui',
    linkedin: 'https://linkedin.com/in/houssam-elbaoui',
    email: 'houssam.elbaoui@example.com'
  },
  {
    id: 4,
    name: 'Iggui, Kousseila',
    studentId: '2724273',
    role: 'Développeur Backend & DevOps',
    photo: '/Kousseila IGGUI.webp',
    contributions: [
      'APIs REST pour l\'accès aux données',
      'Configuration Azure et déploiement',
      'Intégration continue et tests',
      'Sécurisation de l\'application'
    ],
    skills: ['Node.js', 'Azure', 'Docker', 'CI/CD', 'API Development'],
    github: 'https://github.com/kousseila-iggui',
    linkedin: 'https://linkedin.com/in/kousseila-iggui',
    email: 'kousseila.iggui@example.com'
  }
];

const projectStats = {
  tablesCreated: 15,
  proceduresWritten: 12,
  hoursWorked: 40
};

const TeamMemberCard = ({ member }) => (
  <div className="card p-6 hover:shadow-xl transition-shadow">
    <div className="text-center mb-6">
             <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
        <img 
          src={member.photo} 
          alt={member.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center" style={{display: 'none'}}>
          <span className="text-white text-2xl font-bold">
            {member.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
      <p className="text-blue-600 font-medium">{member.role}</p>
      <p className="text-gray-500 text-sm mt-1">ID: {member.studentId}</p>
    </div>

         <div className="space-y-4">
       <div>
         <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
           <span className="text-lg mr-2">💻</span>
           Contributions
         </h4>
         <ul className="text-sm text-gray-600 space-y-1">
           {member.contributions.map((contribution, index) => (
             <li key={index} className="flex items-start">
               <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
               {contribution}
             </li>
           ))}
         </ul>
       </div>
     </div>
  </div>
);

export default function TeamPage() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
            <span className="text-4xl text-white">👥</span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Notre Équipe
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Notre équipe multidisciplinaire combine expertise technique, analyse de données 
          et design pour créer des solutions innovantes d'analyse environnementale.
        </p>
      </div>

      {/* Project Logo and Description */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-12 text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-white p-6 rounded-full shadow-lg">
            <Logo size="large" />
          </div>
        </div>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          Plateforme d'analyse et de visualisation des données environnementales canadiennes. 
          Notre mission est de rendre les données complexes accessibles et compréhensibles 
          pour faciliter la prise de décision en matière environnementale.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">
            Analyse Environnementale
          </span>
          <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">
            Visualisation Interactive
          </span>
          <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">
            Base de Données Avancée
          </span>
        </div>
      </div>

      {/* Project Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">{projectStats.tablesCreated}</div>
          <div className="text-sm text-gray-600">Tables Créées</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-orange-600 mb-2">{projectStats.proceduresWritten}</div>
          <div className="text-sm text-gray-600">Procédures SQL</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-red-600 mb-2">{projectStats.hoursWorked}</div>
          <div className="text-sm text-gray-600">Heures Travaillées</div>
        </div>
      </div>

      {/* Team Members */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Membres de l'Équipe
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>

      {/* Technologies Used */}
      <div className="card p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Technologies Utilisées
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-xl mr-2">💻</span>
              Frontend
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• React 19 & Next.js 15</li>
              <li>• Tailwind CSS</li>
              <li>• Chart.js & Recharts</li>
              <li>• Lucide React Icons</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-xl mr-2">🗄️</span>
              Backend & Database
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• SQL Server / Azure SQL</li>
              <li>• Procédures Stockées T-SQL</li>
              <li>• API REST Node.js</li>
              <li>• Connexions sécurisées</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-xl mr-2">📊</span>
              Visualisation & Analytics
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Tableaux de bord interactifs</li>
              <li>• Graphiques temps réel</li>
              <li>• Filtrage dynamique</li>
              <li>• Export des données</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

