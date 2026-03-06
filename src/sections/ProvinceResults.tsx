import { useState } from 'react';
import { MapPin, ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { ProvinceResult } from '@/types/election';

interface ProvinceResultsProps {
  provinces: ProvinceResult[];
}

export function ProvinceResults({ provinces }: ProvinceResultsProps) {
  const [expandedProvince, setExpandedProvince] = useState<string | null>('Bagmati');

  const toggleProvince = (name: string) => {
    setExpandedProvince(expandedProvince === name ? null : name);
  };

  return (
    <section className="py-6 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Results by Province
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {provinces.map((province) => {
            const isExpanded = expandedProvince === province.name;
            const totalLeads = province.parties.reduce((sum, p) => sum + p.leads, 0);
            const leadingParty = province.parties.reduce((max, p) => p.total > max.total ? p : max, province.parties[0]);

            return (
              <Card 
                key={province.name} 
                className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'shadow-lg ring-2 ring-blue-500/20' : 'shadow hover:shadow-md'
                }`}
              >
                <CardHeader 
                  className="p-4 cursor-pointer bg-white hover:bg-slate-50 transition-colors"
                  onClick={() => toggleProvince(province.name)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                        {province.name.charAt(0)}
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold text-slate-900">
                          {province.name} Province
                        </CardTitle>
                        <div className="flex items-center gap-3 text-sm text-slate-500 mt-0.5">
                          <span>{province.districts} Districts</span>
                          <span>•</span>
                          <span>{province.seats} Seats</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {leadingParty && leadingParty.total > 0 && (
                        <Badge 
                          variant="outline" 
                          className="hidden sm:flex items-center gap-1.5"
                          style={{ borderColor: leadingParty.color, color: leadingParty.color }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full" 
                            style={{ backgroundColor: leadingParty.color }}
                          />
                          Leading: {leadingParty.name}
                        </Badge>
                      )}
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                {isExpanded && (
                  <CardContent className="p-4 bg-slate-50 border-t border-slate-100">
                    <div className="space-y-3">
                      {province.parties
                        .sort((a, b) => b.total - a.total)
                        .filter(p => p.total > 0 || province.parties.filter(x => x.total > 0).length < 3)
                        .slice(0, 6)
                        .map((party) => (
                          <div key={party.id} className="space-y-1.5">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <div 
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: party.color }}
                                />
                                <span className="font-medium text-slate-700">{party.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                {party.wins > 0 && (
                                  <Badge variant="default" className="bg-green-600 text-white text-xs">
                                    {party.wins} W
                                  </Badge>
                                )}
                                {party.leads > 0 && (
                                  <Badge variant="default" className="bg-amber-500 text-white text-xs">
                                    {party.leads} L
                                  </Badge>
                                )}
                                <span className="font-bold text-slate-900 w-8 text-right">
                                  {party.total}
                                </span>
                              </div>
                            </div>
                            <Progress 
                              value={(party.total / province.seats) * 100} 
                              className="h-1.5"
                            />
                          </div>
                        ))}

                      {totalLeads === 0 && (
                        <div className="text-center py-4 text-slate-500">
                          <BarChart3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No results available yet</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
