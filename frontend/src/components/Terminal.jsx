import { useState, useEffect, useRef, useMemo } from 'react'

// Structure de données du portfolio
const portfolioData = {
  root: {
    name: 'MaxenceFeriau',
    type: 'directory',
    description: 'Racine du portfolio',
    children: {
      'About': {
        name: 'About',
        type: 'directory',
        description: 'À propos de moi',
        content: `
╔════════════════════════════════════════════════════════════╗
║                    À PROPOS DE MOI                         ║
╚════════════════════════════════════════════════════════════╝

👤 MAXENCE FERIAU
   Développeur Concepteur d'Applications Web & Mobile

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎓 FORMATION
   • Développeur Web et Mobile (Bac+2)
   • Concepteur Développeur d'Applications (Bac+3)
   • En cours : Formation DevOps (CI/CD, Kubernetes, Cloud)

💼 EXPÉRIENCE PROFESSIONNELLE
   • 8 mois de stage chez AKKODIS France
   • Développement d'applications professionnelles
   • Projets personnels et formations continues

🎯 OBJECTIF
   Passionné par le développement full-stack et en transition
   vers le DevOps pour maîtriser l'ensemble du cycle de vie
   des applications modernes.

💡 PHILOSOPHIE
   "Transformer les idées en applications performantes"
   
   Je privilégie :
   • Code propre et maintenable
   • Architecture modulaire
   • Approche méthodique et réfléchie
   • Apprentissage continu
        `
      },
      'Competences': {
        name: 'Competences',
        type: 'directory',
        description: 'Compétences techniques',
        children: {
          'Frontend': {
            name: 'Frontend',
            type: 'directory',
            description: 'Technologies frontend',
            content: `
╔════════════════════════════════════════════════════════════╗
║                  COMPÉTENCES FRONTEND                      ║
╚════════════════════════════════════════════════════════════╝

✓ React           Framework moderne
✓ React Native    Mobile multiplateforme
✓ Vue.js          Framework progressif
✓ Angular         Framework complet
✓ JavaScript      ES6+
✓ TypeScript      Typage statique
✓ HTML5           Sémantique
✓ CSS3            Moderne
✓ Tailwind CSS    Utility-first CSS
✓ Bootstrap       Framework CSS
            `
          },
          'Backend': {
            name: 'Backend',
            type: 'directory',
            description: 'Technologies backend',
            content: `
╔════════════════════════════════════════════════════════════╗
║                  COMPÉTENCES BACKEND                       ║
╚════════════════════════════════════════════════════════════╝

✓ Node.js         Runtime JavaScript
✓ Express         Framework Node.js
✓ Java            Langage robuste
✓ Spring Boot     Framework Java
✓ PHP             Scripting serveur
✓ Symfony         Framework PHP
✓ Maven           Gestion de projet Java
            `
          },
          'Database': {
            name: 'Database',
            type: 'directory',
            description: 'Bases de données',
            content: `
╔════════════════════════════════════════════════════════════╗
║                  BASES DE DONNÉES                          ║
╚════════════════════════════════════════════════════════════╝

✓ MongoDB         NoSQL Document
✓ PostgreSQL      SQL avancé
✓ MySQL           SQL classique
✓ DBeaver         Client universel
            `
          },
          'DevOps': {
            name: 'DevOps',
            type: 'directory',
            description: 'DevOps & Outils',
            content: `
╔════════════════════════════════════════════════════════════╗
║                  DEVOPS & OUTILS                           ║
╚════════════════════════════════════════════════════════════╝

CONTAINERISATION & VIRTUALISATION
✓ Docker          Containers
✓ Portainer       Gestion Docker
✓ Proxmox         Virtualisation

VERSIONING & CI/CD
✓ Git             Versioning
✓ GitHub          Collaboration
✓ Azure DevOps    CI/CD pipelines

OUTILS DE DÉVELOPPEMENT
✓ VS Code         IDE principal
✓ IntelliJ IDEA   IDE Java
✓ Postman         Tests API
✓ Linux           Administration système

INTELLIGENCE ARTIFICIELLE
✓ Claude AI       Assistant IA
            `
          }
        }
      },
      'Projets': {
        name: 'Projets',
        type: 'directory',
        description: 'Mes réalisations',
        content: `
╔════════════════════════════════════════════════════════════╗
║                    MES PROJETS                             ║
╚════════════════════════════════════════════════════════════╝

🔒 CV DYNAMIQUE                          [Stage AKKODIS]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Application de création de CV dynamiques via formulaire
pour l'association Entreprendre Ensemble.
Stack : React • Java • Spring Boot • PostgreSQL

🔒 MATERLAIT                             [Stage AKKODIS]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Application de gestion pour entreprise laitière.
Interface moderne avec tableau de bord.
Stack : React • Java • Spring Boot • MySQL

💼 S4PY DASHBOARD ADMIN                  [Projet Professionnel]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Plateforme complète de gestion d'entreprise avec :
• Système de pointage en temps réel
• Gestion des congés avec validation multi-niveaux
• Messagerie instantanée
• Gestion collaborative des tâches avec priorités
• Planning dynamique
• Interface adaptative (Admin/Manager/Employee)
• Authentification JWT sécurisée
Stack : React • Spring Boot • Maven • PostgreSQL • JWT • Spring Security

🍳 CUISINE PARTAGÉE                      [Projet Personnel]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Application mobile de partage de recettes.
Stack : React Native • Express • Node.js • MongoDB

🏍️ MOTORHEAD                            [Projet Formation]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Site vitrine pour entreprise automobile.
Stack : React • PHP • MySQL • Tailwind CSS

🎮 GAMEZONE                              [Projet Formation]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Site vitrine jeux vidéo avec système de notation.
Stack : Angular • PHP • MySQL • Bootstrap

💼 PORTFOLIO                             [Projet Personnel]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Ce portfolio avec terminal interactif PowerShell !
Stack : React • Node.js • Tailwind CSS • Express
        `
      },
      'Contact': {
        name: 'Contact',
        type: 'directory',
        description: 'Me contacter',
        content: `
╔════════════════════════════════════════════════════════════╗
║                    CONTACT                                 ║
╚════════════════════════════════════════════════════════════╝

📧 EMAIL
   maxence.feriau@gmail.com

💻 GITHUB
   github.com/MaxenceFeriau01

💼 LINKEDIN
   linkedin.com/in/maxence-feriau-a7090a336

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Intéressé par mon profil ? N'hésitez pas à me contacter !

💡 Astuce : Utilisez le bouton "Mode Classique" en haut
   pour voir le portfolio avec interface graphique.
        `
      },
      // 🔐 DOSSIER SECRET - Non visible dans ls - Protégé par mot de passe
      'Marion': {
        name: 'Marion',
        type: 'directory',
        description: '',
        hidden: true,
        requiresPassword: true,
        password: 'STAR',
        photos: [
          {
            name: 'photo1.jpeg',
            title: '✨ Ce sourire légendaire',
            description: 'Oui oui, celui-là même qui illumine les pièces (et accessoirement mon existence) 😄'
          },
          {
            name: 'photo2.jpeg',
            title: '👑 La classe incarnée',
            description: 'Spoiler alert : même en jogging, elle reste plus stylée que nous en costume 🎭'
          },
          {
            name: 'photo3.jpeg',
            title: '💫 Ce regard qui tue',
            description: 'Attention danger : peut captiver n\'importe qui en 0.5 secondes chrono ⚡'
          },
          {
            name: 'photo4.jpeg',
            title: '🌟 L\'original, la vraie',
            description: 'Édition limitée, pièce unique, aucun clone n\'égalera jamais l\'authentique 🎨 ( La prochaine fois hesite pas à la prendre encore plus basse MDR)'
          }
        ]
      }
    }
  }
}

// Message de bienvenue initial
const initialHistory = [
  { type: 'system', content: '╔════════════════════════════════════════════════════════════╗' },
  { type: 'system', content: '║   PowerShell Portfolio - Maxence Feriau v2.0              ║' },
  { type: 'system', content: '║   Développeur Concepteur Web & Mobile                     ║' },
  { type: 'system', content: '╚════════════════════════════════════════════════════════════╝' },
  { type: 'system', content: '' },
  { type: 'info', content: '"Transformer les idées en applications performantes."' },
  { type: 'system', content: '' },
  { type: 'output', content: 'Bienvenue dans mon portfolio interactif !' },
  { type: 'output', content: '' },
  { type: 'output', content: 'Commandes rapides :' },
  { type: 'output', content: '  ls           → Voir les sections disponibles' },
  { type: 'output', content: '  cd Projets   → Voir mes projets' },
  { type: 'output', content: '  whoami       → En savoir plus sur moi' },
  { type: 'output', content: '  Get-Help     → Toutes les commandes' },
  { type: 'system', content: '' }
]

function Terminal() {
  const [history, setHistory] = useState(initialHistory)
  const [currentPath, setCurrentPath] = useState(['MaxenceFeriau'])
  const [input, setInput] = useState('')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [marionMode, setMarionMode] = useState(false)
  const [passwordPrompt, setPasswordPrompt] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  const bottomRef = useRef(null)

  // Générer les étoiles une seule fois avec useMemo pour éviter l'erreur ESLint
  const stars = useMemo(() => 
    Array.from({ length: 50 }, () => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.7 + 0.3
    })),
    []
  )

  useEffect(() => {
    inputRef.current?.focus()
  }, [passwordPrompt])

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history, marionMode])

  const getCurrentDirectory = () => {
    let current = portfolioData.root
    for (let i = 1; i < currentPath.length; i++) {
      if (current.children && current.children[currentPath[i]]) {
        current = current.children[currentPath[i]]
      }
    }
    return current
  }

  const getPrompt = () => {
    return `PS C:\\Portfolio\\${currentPath.join('\\')}>`
  }

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    setHistory(prev => [...prev, { type: 'command', content: `${getPrompt()} ${trimmedCmd}` }])
    setCommandHistory(prev => [...prev, trimmedCmd])
    setHistoryIndex(-1)

    const [command, ...args] = trimmedCmd.split(' ')
    const arg = args.join(' ')

    switch (command.toLowerCase()) {
      case 'ls':
      case 'dir':
        handleLs()
        break
      case 'cd':
        handleCd(arg)
        break
      case 'clear':
      case 'cls':
        handleClear()
        break
      case 'get-help':
      case 'help':
      case '?':
        handleHelp()
        break
      case 'whoami':
        handleWhoami()
        break
      case 'cat':
      case 'type':
        handleCat(arg)
        break
      case 'pwd':
        handlePwd()
        break
      default:
        setHistory(prev => [...prev, {
          type: 'error',
          content: `'${command}' n'est pas reconnu en tant que commande. Tapez 'Get-Help' pour voir les commandes disponibles.`
        }])
    }

    setInput('')
  }

  const handlePasswordSubmit = () => {
    const marionData = portfolioData.root.children['Marion']
    
    if (passwordInput === marionData.password) {
      setHistory(prev => [...prev, 
        { type: 'system', content: '' },
        { type: 'info', content: '✅ Mot de passe correct !' },
        { type: 'info', content: '🔓 Accès autorisé...' },
        { type: 'info', content: '✨ Bienvenue dans un espace privilégié ✨' },
        { type: 'system', content: '' }
      ])
      setCurrentPath(['MaxenceFeriau', 'Marion'])
      setMarionMode(true)
      setPasswordPrompt(false)
      setPasswordInput('')
    } else {
      setHistory(prev => [...prev, 
        { type: 'error', content: '❌ Mot de passe incorrect.' },
        { type: 'error', content: 'Accès refusé.' }
      ])
      setPasswordPrompt(false)
      setPasswordInput('')
    }
  }

  const handleLs = () => {
    const current = getCurrentDirectory()

    if (current.content && !current.children) {
      setHistory(prev => [...prev, { type: 'output', content: current.content }])
      return
    }

    if (current.children) {
      const output = [
        '',
        `    Directory: C:\\Portfolio\\${currentPath.join('\\')}`,
        '',
        'Mode         Name                   Description',
        '----         ----                   -----------'
      ]

      Object.values(current.children).forEach(item => {
        if (!item.hidden) {
          const mode = item.type === 'directory' ? 'd----' : '-a---'
          const name = item.name.padEnd(22)
          output.push(`${mode}        ${name} ${item.description || ''}`)
        }
      })

      output.push('')
      setHistory(prev => [...prev, ...output.map(line => ({ type: 'output', content: line }))])
    }
  }

  const handleCd = (target) => {
    if (!target) {
      setHistory(prev => [...prev, { type: 'output', content: `C:\\Portfolio\\${currentPath.join('\\')}` }])
      return
    }

    if (target === '..' || target === '../') {
      if (currentPath.length > 1) {
        setCurrentPath(prev => prev.slice(0, -1))
        if (marionMode) {
          setMarionMode(false)
        }
      }
      return
    }

    if (target === '~' || target === '\\' || target === '/') {
      setCurrentPath(['MaxenceFeriau'])
      setMarionMode(false)
      return
    }

    const current = getCurrentDirectory()
    
    if (current.children && current.children[target]) {
      const targetDir = current.children[target]
      
      if (targetDir.requiresPassword && !marionMode) {
        setHistory(prev => [...prev,
          { type: 'system', content: '' },
          { type: 'info', content: '🔐 Ce dossier est protégé par mot de passe.' },
          { type: 'info', content: 'Veuillez entrer le mot de passe pour continuer...' },
          { type: 'system', content: '' }
        ])
        setPasswordPrompt(true)
        return
      }
      
      setCurrentPath(prev => [...prev, target])
      
      if (target === 'Marion') {
        setMarionMode(true)
      }
    } else {
      setHistory(prev => [...prev, {
        type: 'error',
        content: `cd : Impossible de trouver le chemin 'C:\\Portfolio\\${currentPath.join('\\')}\\${target}'.`
      }])
    }
  }

  const exitMarionMode = () => {
    setMarionMode(false)
    setCurrentPath(['MaxenceFeriau'])
    setHistory(prev => [...prev,
      { type: 'system', content: '' },
      { type: 'info', content: '👋 Retour au portfolio principal...' },
      { type: 'system', content: '' }
    ])
  }

  const handleClear = () => {
    setHistory([])
  }

  const handleHelp = () => {
    const helpText = `
╔════════════════════════════════════════════════════════════╗
║                  COMMANDES DISPONIBLES                     ║
╚════════════════════════════════════════════════════════════╝

NAVIGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ls, dir          Liste le contenu du répertoire actuel
  cd [nom]         Entre dans un dossier
  cd ..            Remonte d'un niveau
  cd ~ ou cd \\     Retour à la racine
  pwd              Affiche le chemin actuel

AFFICHAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  cat [nom]        Affiche le contenu d'un élément
  clear, cls       Efface l'écran

INFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  whoami           Affiche des informations sur moi
  Get-Help, help   Affiche cette aide

ASTUCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ↑ ↓              Parcourir l'historique des commandes

Commencez par 'ls' pour voir les sections disponibles !
    `
    setHistory(prev => [...prev, { type: 'info', content: helpText }])
  }

  const handleWhoami = () => {
    const whoamiText = `
╔════════════════════════════════════════════════════════════╗
║                    MAXENCE FERIAU                          ║
║         Développeur Concepteur d'Applications              ║
╚════════════════════════════════════════════════════════════╝

🎓 DIPLÔMES
   • Développeur Web et Mobile (Bac+2)
   • Concepteur Développeur d'Applications (Bac+3)

💼 EXPÉRIENCE
   • 8 mois de stage chez AKKODIS France
   • Développement d'applications professionnelles
   • Stack : React, Java, Spring Boot, PostgreSQL, MySQL

🚀 EN COURS
   • Formation DevOps (CI/CD, Kubernetes, Cloud)
   • Transition vers l'automatisation et l'infrastructure

💻 STACK TECHNIQUE
   Frontend  : React, Vue.js, Angular, React Native
   Backend   : Node.js, Java/Spring Boot, PHP/Symfony
   Database  : MongoDB, PostgreSQL, MySQL
   DevOps    : Docker, Git, Proxmox, Azure DevOps
   Tools     : VS Code, IntelliJ IDEA, Postman

💡 PHILOSOPHIE
   "Transformer les idées en applications performantes"
   
   • Code propre et maintenable
   • Architecture modulaire
   • Approche méthodique
   • Apprentissage continu

📍 LOCALISATION
   Lille, Hauts-de-France, France

Pour en savoir plus : cd About
    `
    setHistory(prev => [...prev, { type: 'info', content: whoamiText }])
  }

  const handleCat = (target) => {
    if (!target) {
      setHistory(prev => [...prev, { type: 'error', content: "cat : Veuillez spécifier un élément à afficher." }])
      return
    }

    const current = getCurrentDirectory()
    if (current.children && current.children[target]) {
      const item = current.children[target]
      if (item.content) {
        setHistory(prev => [...prev, { type: 'output', content: item.content }])
      } else {
        setHistory(prev => [...prev, { type: 'error', content: `cat : '${target}' est un répertoire. Utilisez 'cd ${target}' puis 'ls'.` }])
      }
    } else {
      setHistory(prev => [...prev, { type: 'error', content: `cat : Impossible de trouver '${target}'.` }])
    }
  }

  const handlePwd = () => {
    setHistory(prev => [...prev, { type: 'output', content: `C:\\Portfolio\\${currentPath.join('\\')}` }])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(commandHistory[newIndex])
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
    } else if (e.key === 'Enter') {
      executeCommand(input)
    }
  }

  const handlePasswordKeyDown = (e) => {
    if (e.key === 'Enter') {
      handlePasswordSubmit()
    } else if (e.key === 'Escape') {
      setPasswordPrompt(false)
      setPasswordInput('')
      setHistory(prev => [...prev, { type: 'error', content: 'Accès annulé.' }])
    }
  }

  const getLineColor = (type) => {
    switch (type) {
      case 'command': return 'text-white'
      case 'output': return 'text-gray-300'
      case 'error': return 'text-red-400'
      case 'info': return 'text-cyan-400'
      case 'system': return 'text-teal-400'
      default: return 'text-gray-300'
    }
  }

  // Mode Marion - Page dédiée (SANS terminal visible)
  if (marionMode) {
    const marionData = portfolioData.root.children['Marion']
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 flex flex-col relative overflow-hidden">
        {/* Animated background stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                animationDelay: `${star.delay}s`,
                opacity: star.opacity
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-block">
              <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 mb-4 animate-pulse">
                ✨ Marion ✨
              </h1>
              <p className="text-2xl text-pink-200 italic">
                La STAR (oui, c'était aussi le mot de passe, subtil non ? 😏)
              </p>
              <div className="mt-4 h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-pink-400 to-transparent"></div>
            </div>
          </div>

          {/* Quote */}
          <div className="text-center mb-12">
            <p className="text-xl text-purple-200 italic max-w-2xl mx-auto">
              "Bon allez, respirons un coup... On va parler sérieusement deux minutes"
            </p>
          </div>

          {/* Photo Gallery */}
          <div className="max-w-6xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {marionData.photos.map((photo, index) => (
                <div 
                  key={index} 
                  className="group bg-white/10 backdrop-blur-md border-2 border-pink-300/30 rounded-2xl overflow-hidden hover:border-pink-300/60 hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-pink-500/50"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="relative overflow-hidden h-70">
                    <img 
                      src={`${import.meta.env.BASE_URL}marion/${photo.name}`}
                      alt={photo.title}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                    <div 
                      className="hidden w-full h-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 items-center justify-center"
                    >
                      <div className="text-center text-white">
                        <div className="text-6xl mb-4">📸</div>
                        <div className="text-sm">Image à venir</div>
                        <div className="text-xs text-gray-300 mt-2">{photo.name}</div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-pink-900/50 to-purple-900/50">
                    <h3 className="text-2xl font-bold text-pink-200 mb-3">{photo.title}</h3>
                    <p className="text-purple-100 leading-relaxed">{photo.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description sections avec ironie et encouragement */}
          <div className="max-w-4xl mx-auto space-y-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md border border-pink-300/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-pink-300 mb-4 flex items-center gap-3">
                <span>😎</span> Rappel Important
              </h2>
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                Alors déjà, on va mettre les choses au clair : OUI, tu es magnifique. Et non, ce n'est PAS négociable. J'accepte pas les débats là-dessus, désolé !
              </p>
              <p className="text-pink-200 leading-relaxed text-lg">
                Cette beauté que tu vois (ou que tu refuses de voir parce que tu es têtue 😏), elle est bien réelle. Arrête de douter, c'est fatigant ! 💪 ✨✨ The STAR ✨✨
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-purple-300/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-purple-300 mb-4 flex items-center gap-3">
                <span>💎</span> La Confiance, Ça Se Trouve Pas Sur Amazon
              </h2>
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                Je sais, j'ai vérifié. Prime membership inclus, toujours rien. Mais devine quoi ? Elle est déjà là, en toi ! (Ouais je sais, ça fait très film Disney, mais c'est vrai 🎬)
              </p>
              <p className="text-pink-200 leading-relaxed text-lg">
                T'es unique, authentique, et franchement ? Le monde a besoin de plus de Marion et moins de doutes débiles. Alors respire un coup et reprends confiance, parce que tu DÉCHIRES ! 🔥
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-indigo-300/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-indigo-300 mb-4 flex items-center gap-3">
                <span>🎭</span> Ta Personnalité 
              </h2>
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                Tu sais ce qui est marrant ? C'est que t'es probablement en train de rougir en lisant ça. Mais bon, c'est normal, t'es pas habituée à ce qu'on te dise la vérité en face 😅
              </p>
              <p className="text-pink-200 leading-relaxed text-lg">
                T'es drôle (même quand tu crois pas l'être), t'es intelligente (oui oui, même le lundi matin), et t'as ce petit truc qui fait que les gens se sentent bien avec toi. C'est un super-pouvoir ça ! 🦸‍♀️
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-pink-300/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-pink-300 mb-4 flex items-center gap-3">
                <span>💪</span> Le Pep-Talk Final
              </h2>
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                Écoute-moi bien maintenant (non sérieux, ÉCOUTE) : arrête de te comparer aux autres. T'es pas "les autres", t'es TOI. Et franchement ? C'est largement mieux ! 
              </p>
              <p className="text-pink-200 leading-relaxed text-lg mb-4">
                Tous ces moments où tu te sens pas à la hauteur ? C'est juste ton cerveau qui fait des bêtises. La réalité ? T'es incroyable, point barre. 
              </p>
              <p className="text-yellow-200 leading-relaxed text-lg font-bold">
                Alors s'il te plaît, reprends confiance en toi. Pas parce que je te le demande, mais parce que tu le MÉRITES. 💝
              </p>
            </div>
          </div>

          {/* Final Quote with humor */}
          <div className="text-center mb-12">
            <p className="text-2xl text-purple-200 italic max-w-3xl mx-auto mb-6">
              "N'oublie jamais : t'es une édition limitée, pas un produit de masse. Et ça, ça n'a pas de prix !"
            </p>
            <p className="text-xl text-pink-300 font-bold mb-2">
              💝 Marion la STAR 💫
            </p>
            <p className="text-lg text-purple-200">
              (Et si tu continues à douter, je vais devoir refaire une page encore plus longue ! 😤)
            </p>
          </div>

          {/* Signature with humor */}
          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 backdrop-blur-md border border-pink-300/30 rounded-full px-8 py-4">
              <p className="text-pink-200 text-lg">
                ✨ Crois en toi, ou je vais devoir insister encore ! ✨
              </p>
            </div>
          </div>
        </div>

        {/* Exit Button */}
        <div className="sticky bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent backdrop-blur-sm z-20">
          <div className="max-w-4xl mx-auto flex justify-center">
            <button
              onClick={exitMarionMode}
              className="group flex items-center gap-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105"
            >
              <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Sortir (mais reviens vite hein ! 😊)</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Terminal normal
  return (
    <div className="min-h-screen bg-[#012456] flex flex-col font-mono">
      <div
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-6 space-y-1"
        onClick={() => !passwordPrompt && inputRef.current?.focus()}
      >
        {history.map((line, index) => (
          <div key={index} className={`${getLineColor(line.type)} whitespace-pre-wrap break-words`}>
            {line.content}
          </div>
        ))}

        {/* Password Prompt */}
        {passwordPrompt ? (
          <div className="mt-4">
            <div className="text-cyan-400 mb-2">Mot de passe : </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-300">🔐</span>
              <input
                ref={inputRef}
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={handlePasswordKeyDown}
                className="flex-1 bg-transparent outline-none text-white caret-white border-b border-cyan-500/50 focus:border-cyan-500 pb-1"
                autoFocus
                placeholder="Entrez le mot de passe..."
              />
            </div>
            <div className="text-gray-500 text-sm mt-2">
              Appuyez sur Entrée pour valider • Échap pour annuler
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-yellow-300">{getPrompt()}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-white caret-white"
              autoFocus
              spellCheck={false}
            />
          </div>
        )}
        
        <div ref={bottomRef} />
      </div>

      <div className="bg-[#001a3d] border-t border-cyan-500/30 px-6 py-2 text-xs text-gray-400 flex justify-between">
        <span>PowerShell Portfolio v2.0 - Maxence Feriau</span>
        <span>Tapez "Get-Help" pour l'aide • ↑↓ Historique</span>
      </div>
    </div>
  )
}

export default Terminal