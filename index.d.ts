export type CitySlug = 'bangkok' | 'chiang-mai' | 'phuket' | 'pattaya' | 'hua-hin' | 'koh-samui';
export type LifestyleTier = 'budget' | 'standard' | 'comfort';

export interface MonthlyCosts {
  rent?: number;
  utilities_internet?: number;
  food?: number;
  transport?: number;
  other?: number;
}

export interface CityBaseline {
  city: CitySlug;
  name: string;
  tier: LifestyleTier;
  rent: number;
  utilities_internet: number;
  food: number;
  transport: number;
  other: number;
  monthly_total_thb: number;
  daily_avg_30_thb: number;
}

export interface MonthlyBudgetResult {
  monthlyTotalThb: number;
  dailyAverage30Thb: number;
  annualTotalThb: number;
  shares: {
    rent: number;
    utilities_internet: number;
    food: number;
    transport: number;
    other: number;
  };
}

export interface CityComparison {
  cityA: CityBaseline;
  cityB: CityBaseline;
  monthlyDiffThb: number;
  annualDiffThb: number;
  percentDiff: number;
}

export declare const cityBaselines: ReadonlyArray<CityBaseline>;
export declare function getCityBaseline(city: CitySlug | string, tier?: LifestyleTier | string): CityBaseline | null;
export declare function monthlyBudget(costs: MonthlyCosts): MonthlyBudgetResult;
export declare function compareCities(cityA: CitySlug | string, cityB: CitySlug | string, tier?: LifestyleTier | string): CityComparison;
