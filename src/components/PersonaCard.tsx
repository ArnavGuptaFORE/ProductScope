interface PersonaCardProps {
  persona: {
    id: string
    name: string
    role: string
    age: number
    location: string
    bio: string
    image: string
    pains: string[]
    jobsToBeDone: string[]
    goals: string[]
    frustrations: string[]
  }
}

export default function PersonaCard({ persona }: PersonaCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-6 h-full">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-900 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
            {persona.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{persona.name}</h3>
            <p className="text-gray-600 text-sm font-medium">{persona.role}</p>
            <p className="text-gray-500 text-sm">{persona.age} years old • {persona.location}</p>
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-700 mb-6 leading-relaxed">{persona.bio}</p>

        {/* Key Sections */}
        <div className="space-y-6 flex-1">
          {/* Goals */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Goals
            </h4>
            <ul className="space-y-2">
              {persona.goals.slice(0, 3).map((goal, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pain Points */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Pain Points
            </h4>
            <ul className="space-y-2">
              {persona.pains.slice(0, 3).map((pain, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Jobs to be Done */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
              Jobs to be Done
            </h4>
            <ul className="space-y-2">
              {persona.jobsToBeDone.slice(0, 3).map((job, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-teal-500 mt-1">•</span>
                  <span>{job}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Tags */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
              {persona.age}y old
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-teal-100 text-teal-700 rounded-full">
              {persona.location.split(' ')[0]}
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-full">
              {persona.role.split(' ')[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
