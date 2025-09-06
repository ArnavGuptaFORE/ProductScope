interface StepHeaderProps {
  step: number
  title: string
  subtitle?: string
  description?: string
}

export default function StepHeader({ step, title, subtitle, description }: StepHeaderProps) {
  return (
    <div className="px-4 py-6 text-center">
      <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-white font-bold text-lg">{step}</span>
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {title}
      </h2>
      
      {subtitle && (
        <h3 className="text-lg text-gray-700 mb-3">
          {subtitle}
        </h3>
      )}
      
      {description && (
        <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

