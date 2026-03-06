export interface PartyResult {
  id: number;
  name: string;
  symbol?: string;
  color: string;
  wins: number;
  leads: number;
  total: number;
}

export interface Candidate {
  id: number;
  name: string;
  party: string;
  partyId: number;
  votes: number;
  isLeading?: boolean;
  isWinner?: boolean;
}

export interface ConstituencyResult {
  id: string;
  name: string;
  province: string;
  district: string;
  candidates: Candidate[];
  totalVotes: number;
  countedVotes: number;
  status: 'counting' | 'completed' | 'pending';
}

export interface ProvinceResult {
  name: string;
  districts: number;
  seats: number;
  parties: PartyResult[];
}

export interface ElectionSummary {
  totalSeats: number;
  declaredSeats: number;
  totalParties: number;
  totalConstituencies: number;
  lastUpdated: string;
}

export interface ElectionData {
  summary: ElectionSummary;
  nationalResults: PartyResult[];
  provinceResults: ProvinceResult[];
  keyRaces: ConstituencyResult[];
  popularCandidates: Candidate[];
}
