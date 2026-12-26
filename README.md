# thailand-living-cost-dataset

Zero-dependency JavaScript/TypeScript monthly cost-of-living calculator (THB) and structured open dataset (`data/cities.csv` & `data/cities.json`) across **6 Thailand expat/nomad cities** (Bangkok, Chiang Mai, Phuket, Pattaya, Hua Hin, Koh Samui) × **3 lifestyle tiers** (`budget`, `standard`, `comfort`).

- **Interactive Cost of Living Calculator (EN / ZH / JA / RU):** [ThaiVisa.net Cost of Living Tool](https://thaivisa.net/tools/cost-of-living/)

## Usage

```js
import { monthlyBudget, compareCities } from 'thailand-living-cost-dataset';

console.log(monthlyBudget({ rent: 24000, utilities_internet: 3500, food: 15000, transport: 4000, other: 8000 }));
// { monthlyTotalThb: 54500, dailyAverage30Thb: 1816.67, annualTotalThb: 654000, shares: ... }

console.log(compareCities('bangkok', 'chiang-mai', 'standard'));
```

## License

MIT © [ThaiVisa.net](https://thaivisa.net/)
