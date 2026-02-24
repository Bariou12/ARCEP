interface ProcessStep {
  number: number
  title: string
  description: string
}

interface ProcessStepsProps {
  steps: ProcessStep[]
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {steps.map((step) => (
        <div key={step.number} className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#00A5D4] text-white flex items-center justify-center font-bold text-lg shrink-0">
            {step.number}
          </div>
          <div>
            <h4 className="font-bold text-primary mb-2">{step.title}</h4>
            <p className="text-sm leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
