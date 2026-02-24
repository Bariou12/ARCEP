import React from 'react';

interface MixedPlan {
  price: string;
  dataVolume: string;
  voiceVolume: string;
  smsVolume: string;
  validity: string;
}

interface MixedPlanTableProps {
  plans?: MixedPlan[];
}

const defaultPlans: MixedPlan[] = [
  { price: '50 FCFA', dataVolume: '10 Mo', voiceVolume: '10 min', smsVolume: '10 SMS', validity: '1 jour' },
  { price: '100 FCFA', dataVolume: '20 Mo', voiceVolume: '15 min', smsVolume: '15 SMS', validity: '1 jour' },
  { price: '200 FCFA', dataVolume: '50 Mo', voiceVolume: '25 min', smsVolume: '25 SMS', validity: '3 jours' },
  { price: '500 FCFA', dataVolume: '150 Mo', voiceVolume: '50 min', smsVolume: '50 SMS', validity: '7 jours' },
  { price: '1000 FCFA', dataVolume: '500 Mo', voiceVolume: '100 min', smsVolume: '100 SMS', validity: '30 jours' },
  { price: '2000 FCFA', dataVolume: '1.5 Go', voiceVolume: '200 min', smsVolume: '200 SMS', validity: '30 jours' },
  { price: '3000 FCFA', dataVolume: '3 Go', voiceVolume: '300 min', smsVolume: '300 SMS', validity: '30 jours' },
  { price: '5000 FCFA', dataVolume: '7 Go', voiceVolume: '500 min', smsVolume: '500 SMS', validity: '30 jours' },
  { price: '8000 FCFA', dataVolume: '15 Go', voiceVolume: '800 min', smsVolume: '800 SMS', validity: '30 jours' },
  { price: '10000 FCFA', dataVolume: '25 Go', voiceVolume: '1000 min', smsVolume: '1000 SMS', validity: '30 jours' },
  { price: '15000 FCFA', dataVolume: '40 Go', voiceVolume: 'Illimité', smsVolume: 'Illimité', validity: '30 jours' },
  { price: '20000 FCFA', dataVolume: '60 Go', voiceVolume: 'Illimité', smsVolume: 'Illimité', validity: '30 jours' },
];

export const MixedPlanTable: React.FC<MixedPlanTableProps> = ({
  plans = defaultPlans
}) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4" style={{ color: '#00667E' }}>
        Forfaits Mixtes
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ backgroundColor: '#00667E' }}>
              <th className="text-left text-white py-3 px-4 font-medium">Forfaits (FCFA)</th>
              <th className="text-left text-white py-3 px-4 font-medium">Volume de Mo</th>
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
                  {plan.dataVolume}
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
