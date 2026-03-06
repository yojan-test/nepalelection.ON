import { Trophy, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { PartyResult } from '@/types/election';

interface PartyResultsProps {
  parties: PartyResult[];
  totalSeats: number;
}

export function PartyResults({ parties, totalSeats }: PartyResultsProps) {
  // Sort by total (wins + leads) descending
  const sortedParties = [...parties].sort((a, b) => b.total - a.total);
  const maxTotal = Math.max(...sortedParties.map(p => p.total), 1);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 1:
        return <Trophy className="w-5 h-5 text-slate-400" />;
      case 2:
        return <Trophy className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-medium text-slate-500">{index + 1}</span>;
    }
  };

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200';
      case 1:
        return 'bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200';
      case 2:
        return 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200';
      default:
        return 'bg-white border-slate-100 hover:bg-slate-50';
    }
  };

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <Card className="shadow-lg border-slate-200">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl md:text-2xl font-bold text-slate-900">
                  Party-wise Results
                </CardTitle>
                <p className="text-sm text-slate-500 mt-1">
                  National standings based on wins and leads
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-600">Wins</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-slate-600">Leads</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 text-slate-600 text-sm uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Rank</th>
                    <th className="px-4 py-3 text-left font-semibold">Party</th>
                    <th className="px-4 py-3 text-center font-semibold">Wins</th>
                    <th className="px-4 py-3 text-center font-semibold">Leads</th>
                    <th className="px-4 py-3 text-center font-semibold">Total</th>
                    <th className="px-4 py-3 text-left font-semibold hidden md:table-cell">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedParties.map((party, index) => (
                    <tr 
                      key={party.id} 
                      className={`transition-colors border-l-4 ${getRankStyle(index)}`}
                      style={{ borderLeftColor: party.color }}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center w-8 h-8">
                          {getRankIcon(index)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full shadow-sm"
                            style={{ backgroundColor: party.color }}
                          />
                          <span className="font-semibold text-slate-900">{party.name}</span>
                          {index === 0 && party.total > 0 && (
                            <Badge variant="default" className="bg-green-600 text-white text-xs">
                              Leading
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center min-w-[2rem] px-2 py-1 bg-green-100 text-green-700 rounded-full font-bold">
                          {party.wins}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center min-w-[2rem] px-2 py-1 bg-amber-100 text-amber-700 rounded-full font-bold">
                          {party.leads}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-lg font-bold text-slate-900">{party.total}</span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <div className="flex items-center gap-3">
                          <Progress 
                            value={(party.total / maxTotal) * 100} 
                            className="h-2 w-32"
                          />
                          <span className="text-xs text-slate-500">
                            {((party.total / totalSeats) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Visual Bar Chart */}
        <Card className="mt-6 shadow-lg border-slate-200">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
            <CardTitle className="text-lg font-bold text-slate-900">
              Seat Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {sortedParties.slice(0, 8).map((party) => (
                <div key={party.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: party.color }}
                      />
                      <span className="font-medium text-slate-700">{party.name}</span>
                    </div>
                    <span className="font-bold text-slate-900">{party.total} seats</span>
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-2"
                      style={{ 
                        width: `${(party.total / maxTotal) * 100}%`,
                        backgroundColor: party.color,
                        minWidth: party.total > 0 ? '2%' : '0%'
                      }}
                    >
                      {party.total > 5 && (
                        <span className="text-xs text-white font-medium">
                          {party.total}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
