import { Users, MapPin, Award, BarChart3 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { ElectionSummary } from '@/types/election';

interface SummaryStatsProps {
  summary: ElectionSummary;
  totalWins: number;
  totalLeads: number;
}

export function SummaryStats({ summary, totalLeads }: SummaryStatsProps) {
  const stats = [
    {
      label: 'Total Seats',
      value: summary.totalSeats,
      icon: Award,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      label: 'Results Declared',
      value: summary.declaredSeats,
      icon: BarChart3,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      label: 'Total Leads',
      value: totalLeads,
      icon: BarChart3,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20'
    },
    {
      label: 'Parties Contesting',
      value: summary.totalParties,
      icon: Users,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      label: 'Constituencies',
      value: summary.totalConstituencies,
      icon: MapPin,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/20'
    }
  ];

  return (
    <section className="py-6 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className={`border ${stat.borderColor} ${stat.bgColor} hover:shadow-md transition-shadow`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                    <p className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
                      {stat.value.toLocaleString()}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
