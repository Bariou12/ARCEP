"use client"
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

// Données fictives pour chaque opérateur et le seuil
const dates = [
  '02/01/2025', '03/01/2025', '04/01/2025', '05/01/2025',
  '06/01/2025', '07/01/2025', '08/01/2025', '09/01/2025'
]

// Données Moov Africa (courbe violette avec variations)
const moovData = [
  { date: '02/01/2025', value: 0.55 },
  { date: '03/01/2025', value: 0.51 },
  { date: '04/01/2025', value: 0.53 },
  { date: '05/01/2025', value: 0.53 },
  { date: '06/01/2025', value: 0.54 },
  { date: '07/01/2025', value: 0.55 },
  { date: '08/01/2025', value: 0.57 },
  { date: '09/01/2025', value: 0.60 }
]

// Données Togocom (courbe verte avec variations similaires mais valeurs plus élevées)
const togocomData = [
  { date: '02/01/2025', value: 0.62 },
  { date: '03/01/2025', value: 0.58 },
  { date: '04/01/2025', value: 0.60 },
  { date: '05/01/2025', value: 0.61 },
  { date: '06/01/2025', value: 0.63 },
  { date: '07/01/2025', value: 0.65 },
  { date: '08/01/2025', value: 0.67 },
  { date: '09/01/2025', value: 0.70 }
]

// Seuil fixe à 0.75
const seuilData = dates.map(date => ({
  date,
  value: 0.75
}))

interface DataPoint {
  date: string
  value: number
}

const LineChart = ({ data, color, label, opacity = 1 }: { data: DataPoint[], color: string, label: string, opacity?: number }) => {
  const width = 600
  const height = 300
  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const minValue = 0.50
  const maxValue = 1.05
  const valueRange = maxValue - minValue

  const xScale = (index: number) => padding.left + (index / (data.length - 1)) * chartWidth
  const yScale = (value: number) => padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight

  const pathData = data.map((point, index) => {
    const x = xScale(index)
    const y = yScale(point.value)
    return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`
  }).join(' ')

  return (
    <g opacity={opacity}>
      <path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((point, index) => {
        const x = xScale(index)
        const y = yScale(point.value)
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="4"
            fill={color}
            stroke="white"
            strokeWidth="2"
          />
        )
      })}
    </g>
  )
}

export default function NetworkTest() {
  const [selectedOperator, setSelectedOperator] = useState<'moov' | 'togocom' | 'seuil'>('moov')

  const width = 600
  const height = 300
  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const minValue = 0.50
  const maxValue = 1.05
  const valueRange = maxValue - minValue

  const yTicks = []
  for (let i = 0.50; i <= 1.05; i += 0.05) {
    yTicks.push(i)
  }

  return (
    <section className="min-h-screen bg-[linear-gradient(to_bottom,#0E5663_0%,#2F7F8A_45%,#EFEDE8_100%)] relative overflow-hidden">
      <div className='container mx-auto px-4 py-8 md:py-16'>
        <div className="flex flex-col justify-center items-center">
          <div className="text-white text-center mt-16 max-w-4xl">
            <p className="text-4xl md:text-6xl font-bold mb-4">
              Votre réseau, testé pour vous
            </p>
            <p className="mb-6 text-base md:text-lg">
              L'ARCEP œuvre pour un environnement numérique responsable, où chaque utilisateur peut agir, s'informer et participer à l'amélioration des services de communication au Togo.
            </p>
            <Button size="lg" className=" bg-white text-black mb-4">
              Telecharger le rapport <Download />
            </Button>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto mt-8 w-full">
            {/* Labels 2G, 3G, 4G, 5G */}
            <div className="flex justify-between gap-4 mb-6 md:mx-16">
              {['2G', '3G', '4G', '5G'].map((tech, index) => (
                <div key={tech} className="flex items-center gap-2">
                  <img src="/images/group.png" alt="" />
                  <span className="text-sm font-medium text-gray-700">{tech}</span>
                </div>
              ))}
            </div>

            {/* Graphique */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 overflow-visible">
              <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-auto"
              >
                {/* Grille horizontale */}
                {yTicks.map((tick) => {
                  const y = padding.top + chartHeight - ((tick - minValue) / valueRange) * chartHeight
                  return (
                    <g key={tick}>
                      <line
                        x1={padding.left}
                        y1={y}
                        x2={width - padding.right}
                        y2={y}
                        stroke="#E5E7EB"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                      />
                    </g>
                  )
                })}

                {/* Axe Y */}
                <line
                  x1={padding.left}
                  y1={padding.top}
                  x2={padding.left}
                  y2={height - padding.bottom}
                  stroke="#374151"
                  strokeWidth="2"
                />
                {yTicks.map((tick) => {
                  const y = padding.top + chartHeight - ((tick - minValue) / valueRange) * chartHeight
                  return (
                    <g key={tick}>
                      <text
                        x={padding.left - 10}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill="#6B7280"
                      >
                        {tick.toFixed(2)}
                      </text>
                    </g>
                  )
                })}
                <text
                  x={padding.left - 30}
                  y={padding.top - 5}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#6B7280"
                  transform={`rotate(-90, ${padding.left - 30}, ${padding.top - 5})`}
                >
                  LOG
                </text>

                {/* Axe X */}
                <line
                  x1={padding.left}
                  y1={height - padding.bottom}
                  x2={width - padding.right}
                  y2={height - padding.bottom}
                  stroke="#374151"
                  strokeWidth="2"
                />
                {dates.map((date, index) => {
                  const x = padding.left + (index / (dates.length - 1)) * chartWidth
                  return (
                    <text
                      key={index}
                      x={x}
                      y={height - padding.bottom + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#6B7280"
                    >
                      {date}
                    </text>
                  )
                })}

                {/* Courbes - Afficher toutes avec opacité selon sélection */}
                <LineChart
                  data={moovData}
                  color="#9333EA"
                  label="Moov Africa"
                  opacity={selectedOperator === 'moov' ? 1 : 0.3}
                />
                <LineChart
                  data={togocomData}
                  color="#10B981"
                  label="Togocom"
                  opacity={selectedOperator === 'togocom' ? 1 : 0.3}
                />
                <LineChart
                  data={seuilData}
                  color="#F59E0B"
                  label="Seuil"
                  opacity={selectedOperator === 'seuil' ? 1 : 0.3}
                />
              </svg>
            </div>

            {/* Sélecteurs d'opérateurs */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-8">
              {/* Moov Africa */}
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="operator"
                  value="moov"
                  checked={selectedOperator === 'moov'}
                  onChange={() => setSelectedOperator('moov')}
                  className="w-4 h-4 md:w-5 md:h-5 text-primary focus:ring-primary cursor-pointer"
                />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 md:w-12 md:h-12 relative">
                    <Image src="/images/moov.png" alt="Moov Africa" fill className="object-contain" />
                  </div>
                  <span className="text-xs md:text-lg font-semibold text-gray-800">Moov Africa</span>
                </div>
              </label>

              {/* Togocom */}
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="operator"
                  value="togocom"
                  checked={selectedOperator === 'togocom'}
                  onChange={() => setSelectedOperator('togocom')}
                  className="w-4 h-4 md:w-5 md:h-5 text-primary focus:ring-primary cursor-pointer"
                />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 md:w-12 md:h-12 relative">
                    <Image src="/images/yas.png" alt="Togocom" fill className="object-contain" />
                  </div>
                  <span className="text-xs md:text-lg font-semibold text-gray-800">Togocom</span>
                </div>
              </label>

              {/* Seuil */}
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="operator"
                  value="seuil"
                  checked={selectedOperator === 'seuil'}
                  onChange={() => setSelectedOperator('seuil')}
                  className="w-4 h-4 md:w-5 md:h-5 text-primary focus:ring-primary cursor-pointer"
                />
                <div className="flex items-center gap-2">
                  <span className="text-xs md:text-lg font-bold text-gray-800">Seuil</span>
                </div>
              </label>
            </div>

            {/* Description Seuil - Responsive */}
            {selectedOperator === 'seuil' && (
              <div className="mt-4 p-4 bg-orange-50 rounded-xl border border-orange-100 max-w-2xl mx-auto">
                <p className="text-sm text-gray-600 leading-relaxed">
                  Le Seuil représente le niveau de performance minimal recommandé selon la norme en vigueur pour garantir une qualité de service acceptable.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
    </section>
  )
}
