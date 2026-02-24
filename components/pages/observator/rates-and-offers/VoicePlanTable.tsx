import React from 'react';

interface VoicePlan {
  price: string;
  voiceVolume: string;
  smsVolume: string;
  validity: string;
}

interface VoicePlanTableProps {
  plans?: VoicePlan[];
}

const defaultPlans: VoicePlan[] = [
  { price: '100 FCFA', voiceVolume: '30 min', smsVolume: '30 SMS', validity: '3 jours' },
  { price: '200 FCFA', voiceVolume: '50 min', smsVolume: '50 SMS', validity: '7 jours' },
  { price: '500 FCFA', voiceVolume: '150 min', smsVolume: '150 SMS', validity: '15 jours' },
  { price: '1000 FCFA', voiceVolume: '300 min', smsVolume: '300 SMS', validity: '30 jours' },
  { price: '2000 FCFA', voiceVolume: '700 min', smsVolume: '700 SMS', validity: '30 jours' },
];

export const VoicePlanTable: React.FC<VoicePlanTableProps> = ({
  plans = defaultPlans
}) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4" style={{ color: '#00667E' }}>
        Forfaits Voix
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ backgroundColor: '#00667E' }}>
              <th className="text-left text-white py-3 px-4 font-medium">Forfaits (FCFA)</th>
              <th className="text-left text-white py-3 px-4 font-medium">Volume de Min</th>
              <th className="text-left text-white py-3 px-4 font-medium">Volume SMS</th>
              <th className="text-left text-white py-3 px-4 font-medium">Validité</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {plans.map((plan, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="py-3 px-4">
                  <button
                    className="text-sm font-medium hover:underline"
                    style={{ color: '#00A5D4' }}
                  >
                    {plan.price}
                  </button>
                </td>
                <td className="py-3 px-4 text-sm" style={{ color: '#4A5565' }}>
                  {plan.voiceVolume}
                </td>
                <td className="py-3 px-4 text-sm" style={{ color: '#4A5565' }}>
                  {plan.smsVolume}
                </td>
                <td className="py-3 px-4 text-sm" style={{ color: '#4A5565' }}>
                  {plan.validity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
