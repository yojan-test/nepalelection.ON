import { Users, TrendingUp, MapPin, Vote } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ConstituencyResult } from '@/types/election';

interface KeyRacesProps {
  races: ConstituencyResult[];
}

export function KeyRaces({ races }: KeyRacesProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-600 text-white">Completed</Badge>;
      case 'counting':
        return <Badge className="bg-amber-500 text-white animate-pulse">Counting</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  const getPartyColor = (partyName: string) => {
    const colors: Record<string, string> = {
      'Rastriya Swatantra Party': '#E6B800',
      'CPN-UML': '#DC143C',
      'Nepali Congress': '#228B22',
      'Nepali Communist Party': '#FF4500',
      'Nepal Communist Party (Maoist)': '#8B0000',
      'Rastriya Prajatantra Party': '#FFD700',
      'Janata Samjbadi Party-Nepal': '#FF6347',
      'Ujaylo Nepal Party': '#00CED1'
    };
    return colors[partyName] || '#808080';
  };

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Key Races
          </h2>
          <Badge variant="outline" className="ml-2">
            {races.length} Constituencies
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {races.map((race) => {
            const totalVotes = race.candidates.reduce((sum, c) => sum + c.votes, 0);
            const maxVotes = Math.max(...race.candidates.map(c => c.votes), 1);
            const sortedCandidates = [...race.candidates].sort((a, b) => b.votes - a.votes);

            return (
              <Card key={race.id} className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="p-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500">{race.province}</span>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-900">
                        {race.name}
                      </CardTitle>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {getStatusBadge(race.status)}
                      {totalVotes > 0 && (
                        <span className="text-xs text-slate-500">
                          {totalVotes.toLocaleString()} votes counted
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {sortedCandidates.map((candidate) => {
                      const votePercentage = totalVotes > 0 ? (candidate.votes / totalVotes) * 100 : 0;
                      const barWidth = maxVotes > 0 ? (candidate.votes / maxVotes) * 100 : 0;

                      return (
                        <div key={candidate.id} className="relative">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: getPartyColor(candidate.party) }}
                              />
                              <span className={`font-medium ${
                                candidate.isLeading ? 'text-slate-900' : 'text-slate-600'
                              }`}>
                                {candidate.name}
                              </span>
                              {candidate.isLeading && (
                                <Badge variant="default" className="bg-green-600 text-white text-xs">
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                  Leading
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-slate-900">
                                {candidate.votes.toLocaleString()}
                              </span>
                              <span className="text-xs text-slate-500 w-12 text-right">
                                {votePercentage.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-500"
                              style={{ 
                                width: `${barWidth}%`,
                                backgroundColor: getPartyColor(candidate.party),
                                opacity: candidate.isLeading ? 1 : 0.6
                              }}
                            />
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {candidate.party}
                          </div>
                        </div>
                      );
                    })}

                    {sortedCandidates.length === 0 && (
                      <div className="text-center py-4 text-slate-500">
                        <Vote className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No vote data available</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
