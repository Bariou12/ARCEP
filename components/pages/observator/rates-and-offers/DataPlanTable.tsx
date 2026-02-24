import React from 'react';

interface DataPlan {
  price: string;
  volume: string;
  validity: string;
}

interface DataPlanTableProps {
  plans?: DataPlan[];
}

const defaultPlans: DataPlan[] = [
  { price: '50 FCFA', volume: '5 Mo', validity: '1 jour' },
  { price: '100 FCFA', volume: '10 Mo', validity: '1 jour' },
  { price: '200 FCFA', volume: '25 Mo', validity: '3 jours' },
  { price: '500 FCFA', volume: '100 Mo', validity: '7 jours' },
  { price: '1000 FCFA', volume: '500 Mo', validity: '30 jours' },
  { price: '2000 FCFA', volume: '1.5 Go', validity: '30 jours' },
  { price: '3000 FCFA', volume: '3 Go', validity: '30 jours' },
  { price: '5000 FCFA', volume: '7 Go', validity: '30 jours' },
  { price: '10000 FCFA', volume: '20 Go', validity: '30 jours' },
  { price: '15000 FCFA', volume: '35 Go', validity: '30 jours' },
  { price: '20000 FCFA', volume: '50 Go', validity: '30 jours' },
  { price: '25000 FCFA', volume: '75 Go', validity: '30 jours' },
];

export const DataPlanTable: React.FC<DataPlanTableProps> = ({
  plans = defaultPlans
}) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4" style={{ color: '#00667E' }}>
        Forfaits Data
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ backgroundColor: '#00667E' }}>
              <th className="text-left text-white py-3 px-4 font-medium">Forfaits (FCFA)</th>
              <th className="text-left text-white py-3 px-4 font-medium">Volume de Mo</th>
              <th className="text-left text-white py-3 px-4 font-medium">Validité (Nombre de jours)</th>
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
                  {plan.volume}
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
