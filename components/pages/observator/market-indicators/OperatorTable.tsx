import React from 'react';

interface Operator {
  name: string;
  subscribers: string;
  marketShare: string;
  voiceTraffic: string;
  dataTraffic: string;
}

interface OperatorTableProps {
  operators?: Operator[];
}

const defaultOperators: Operator[] = [
  {
    name: 'Togocom',
    subscribers: '3.5M',
    marketShare: '42.7%',
    dataTraffic: '1.2B min',
    voiceTraffic: '120TB'
  },
  {
    name: 'Moov Africa',
    subscribers: '4.1M',
    marketShare: '49.8%',
    dataTraffic: '1.5B min',
    voiceTraffic: '142TB'
  }
];

export const OperatorTable: React.FC<OperatorTableProps> = ({
  operators = defaultOperators
}) => {
  return (
    <div id="operateurs-tableau" className="w-full overflow-x-auto bg-[#D6F1F3]">
      <table className="w-full border-collapse bg-[#D6F1F3]">
        <thead>
          <tr className="bg-primary">
            <th className="text-left text-white py-3 px-4 font-medium">Opérateur</th>
            <th className="text-left text-white py-3 px-4 font-medium">Abonnés</th>
            <th className="text-left text-white py-3 px-4 font-medium">Part de marché</th>
            <th className="text-left text-white py-3 px-4 font-medium">Trafic Voix</th>
            <th className="text-left text-white py-3 px-4 font-medium">Trafic Data</th>
          </tr>
        </thead>
        <tbody>
          {operators.map((operator, index) => (
            <tr
              key={operator.name}
              className={index % 2 === 0 ? 'bg-[#D6F1F3]' : 'bg-[#D6F1F3]'}
            >
              <td className="py-3 px-4 font-medium text-primary">
                {operator.name}
              </td>
              <td className="py-3 px-4 text-tertiary">
                {operator.subscribers}
              </td>
              <td className="py-3 px-4 text-tertiary" >
                {operator.marketShare}
              </td>
              <td className="py-3 px-4 text-tertiary" >
                {operator.voiceTraffic}
              </td>
              <td className="py-3 px-4 text-tertiary" >
                {operator.dataTraffic}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
