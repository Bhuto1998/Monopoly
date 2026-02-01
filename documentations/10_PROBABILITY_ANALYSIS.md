# Monopoly Probability Analysis

## Dice Roll Probabilities

When rolling two six-sided dice, the probabilities are:

| Roll | Combinations | Probability | Cumulative |
|------|--------------|-------------|------------|
| 2 | (1,1) | 2.78% | 2.78% |
| 3 | (1,2), (2,1) | 5.56% | 8.33% |
| 4 | (1,3), (2,2), (3,1) | 8.33% | 16.67% |
| 5 | (1,4), (2,3), (3,2), (4,1) | 11.11% | 27.78% |
| 6 | (1,5), (2,4), (3,3), (4,2), (5,1) | 13.89% | 41.67% |
| **7** | **(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)** | **16.67%** | 58.33% |
| 8 | (2,6), (3,5), (4,4), (5,3), (6,2) | 13.89% | 72.22% |
| 9 | (3,6), (4,5), (5,4), (6,3) | 11.11% | 83.33% |
| 10 | (4,6), (5,5), (6,4) | 8.33% | 91.67% |
| 11 | (5,6), (6,5) | 5.56% | 97.22% |
| 12 | (6,6) | 2.78% | 100.00% |

**Key Insight**: 7 is the most likely roll, and rolls of 5-9 account for 67% of all outcomes.

## Doubles Probability

| Event | Probability |
|-------|-------------|
| Rolling doubles | 16.67% (1 in 6) |
| Not rolling doubles | 83.33% (5 in 6) |
| Rolling doubles twice in a row | 2.78% (1 in 36) |
| Rolling doubles three times (going to jail) | 0.46% (1 in 216) |

## Most Landed-On Spaces

Based on probability simulations (accounting for Chance/Community Chest cards and Jail):

### Top 10 Most Visited Spaces

| Rank | Space | Approximate Visit % |
|------|-------|---------------------|
| 1 | Jail (Just Visiting) | ~6.0% |
| 2 | Illinois Avenue (Red) | ~3.2% |
| 3 | GO | ~3.1% |
| 4 | B&O Railroad | ~3.1% |
| 5 | Free Parking | ~3.0% |
| 6 | Tennessee Avenue (Orange) | ~3.0% |
| 7 | New York Avenue (Orange) | ~3.0% |
| 8 | Reading Railroad | ~2.9% |
| 9 | St. James Place (Orange) | ~2.9% |
| 10 | Water Works | ~2.8% |

### Why Jail Matters

Jail is disproportionately visited because:
- "Go to Jail" space sends you there
- Two "Go to Jail" cards (Chance and Community Chest)
- Rolling three doubles sends you there
- ~6% of all positions end up at Jail

This makes the Orange properties (positions 16, 18, 19) extremely valuable since they're 6-9 spaces from Jail.

## Landing Probability by Color Group

| Color Group | Average Landing % | Relative Value |
|-------------|-------------------|----------------|
| Orange | 2.97% | Highest |
| Red | 2.88% | Very High |
| Yellow | 2.70% | High |
| Green | 2.65% | Medium-High |
| Light Blue | 2.63% | Medium |
| Pink | 2.55% | Medium |
| Dark Blue | 2.52% | Medium |
| Brown | 2.38% | Lowest |

## Railroad Analysis

| Railroad | Landing % | Notes |
|----------|-----------|-------|
| B&O Railroad | ~3.1% | High - receives Chance card traffic |
| Reading Railroad | ~2.9% | High - receives Chance card traffic |
| Pennsylvania Railroad | ~2.5% | Medium |
| Short Line | ~2.4% | Medium |

**Combined**: Owning all 4 railroads gives ~11% coverage of opponent moves.

## Expected Rent Income Analysis

### Per Trip Around the Board (Assuming All Monopolies Built with 3 Houses)

| Color Group | Avg Rent (3 houses) | Landing Prob | Expected Income per Circuit |
|-------------|---------------------|--------------|----------------------------|
| Orange | $567 | 8.9% | $50 |
| Red | $717 | 8.6% | $62 |
| Yellow | $817 | 8.1% | $66 |
| Green | $933 | 7.9% | $74 |
| Dark Blue | $1,250 | 5.0% | $63 |
| Light Blue | $280 | 7.9% | $22 |
| Pink | $467 | 7.7% | $36 |
| Brown | $135 | 4.8% | $6 |

**Key Insight**: Green has the highest expected income per circuit, but Orange has better ROI due to lower building costs.

## Return on Investment (ROI)

### Time to Recoup Investment (3 Houses Each)

| Color | Total Investment | Expected Income/Circuit | Circuits to Break Even |
|-------|------------------|------------------------|------------------------|
| Brown | $420 | $6 | 70 |
| Light Blue | $770 | $22 | 35 |
| Pink | $1,340 | $36 | 37 |
| **Orange** | **$1,460** | **$50** | **29** |
| Red | $2,030 | $62 | 33 |
| Yellow | $2,150 | $66 | 33 |
| Green | $2,720 | $74 | 37 |
| Dark Blue | $1,950 | $63 | 31 |

**Winner**: Orange properties provide the fastest return on investment.

## Probability of Bankruptcy Events

### Dangerous Spaces (with Hotels)

| Property | Hotel Rent | Chance of Landing (from any position) |
|----------|------------|--------------------------------------|
| Boardwalk | $2,000 | ~2.5% |
| Park Place | $1,500 | ~2.5% |
| Pennsylvania Ave | $1,400 | ~2.7% |
| Pacific Ave | $1,275 | ~2.7% |
| North Carolina Ave | $1,275 | ~2.7% |

### Survival Probability

The probability of circling the board without landing on any developed monopoly depends on board state, but typically:

- With 1 monopoly developed: ~70-80% safe passage
- With 2 monopolies developed: ~50-60% safe passage
- With 3+ monopolies developed: ~30-40% safe passage

## Card Probability Effects

### Chance Cards (16 total)
- Movement cards: 10/16 (62.5%)
- Money gain: 3/16 (18.75%)
- Money loss: 2/16 (12.5%)
- Get out of jail: 1/16 (6.25%)

### Community Chest Cards (16 total)
- Money gain: 11/16 (68.75%)
- Money loss: 4/16 (25%)
- Get out of jail: 1/16 (6.25%)

**Note**: Community Chest is generally more favorable than Chance.

## Strategic Implications

1. **Prioritize Orange**: Best combination of landing probability and ROI
2. **Railroads are valuable**: High combined probability, consistent income
3. **Dark Blue is overrated**: Low landing probability despite high rent
4. **Brown is a trap**: Lowest landing probability, minimal rent
5. **Stay in Jail late game**: Avoid the ~60% chance of hitting a developed property
6. **Build 3 houses first**: Optimal rent/cost ratio across all properties
