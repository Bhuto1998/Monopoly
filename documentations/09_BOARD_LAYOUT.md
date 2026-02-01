# Monopoly Board Layout

## Board Overview

The Monopoly board is a square with 40 spaces arranged around the perimeter. Players move clockwise starting from GO.

## Complete Board Layout

```
                    FREE           KENTUCKY      CHANCE       INDIANA       ILLINOIS      B&O          ATLANTIC      VENTNOR       WATER         MARVIN
                    PARKING        AVENUE        [?]          AVENUE        AVENUE        RAILROAD     AVENUE        AVENUE        WORKS         GARDENS
                    [Corner]       [Red]                      [Red]         [Red]         [RR]         [Yellow]      [Yellow]      [Utility]     [Yellow]
                    ↑              $220                       $220          $240          $200         $260          $260          $150          $280
                    |
    +---------------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+
    |               |       |       |       |       |       |       |       |       |       |       |
    | NEW YORK      | 21    | 22    | 23    | 24    | 25    | 26    | 27    | 28    | 29    | 30    | GO TO
    | AVENUE        |       |       |       |       |       |       |       |       |       |       | JAIL
    | [Orange]      +-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+
    | $200          |                                                                               |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | TENNESSEE     | 20                                                                        31  | PACIFIC       |
    | AVENUE        |                                                                               | AVENUE        |
    | [Orange]      |                                                                               | [Green]       |
    | $180          |                                                                               | $300          |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | COMMUNITY     | 19                                                                        32  | NORTH         |
    | CHEST         |                                                                               | CAROLINA AVE  |
    | [Card]        |                              M O N O P O L Y                                  | [Green]       |
    |               |                                                                               | $300          |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | ST. JAMES     | 18                                                                        33  | COMMUNITY     |
    | PLACE         |                                                                               | CHEST         |
    | [Orange]      |                                                                               | [Card]        |
    | $180          |                                                                               |               |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | PENNSYLVANIA  | 17                                                                        34  | PENNSYLVANIA  |
    | RAILROAD      |                                                                               | AVENUE        |
    | [RR] $200     |                                                                               | [Green]       |
    |               |                                                                               | $320          |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | VIRGINIA      | 16                                                                        35  | SHORT LINE    |
    | AVENUE        |                                                                               | RAILROAD      |
    | [Pink]        |                                                                               | [RR] $200     |
    | $160          |                                                                               |               |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | STATES        | 15                                                                        36  | CHANCE        |
    | AVENUE        |                                                                               | [Card]        |
    | [Pink]        |                                                                               |               |
    | $140          |                                                                               |               |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | ELECTRIC      | 14                                                                        37  | PARK          |
    | COMPANY       |                                                                               | PLACE         |
    | [Utility]     |                                                                               | [Dark Blue]   |
    | $150          |                                                                               | $350          |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | ST. CHARLES   | 13                                                                        38  | LUXURY        |
    | PLACE         |                                                                               | TAX           |
    | [Pink]        |                                                                               | Pay $100      |
    | $140          |                                                                               |               |
    +---------------+                                                                               +---------------+
    |               |                                                                               |               |
    | JAIL /        | 11    | 12    | 13    | 14    | 15    | 16    | 17    | 18    | 19    | 39    | BOARDWALK     |
    | JUST VISITING |       |       |       |       |       |       |       |       |       |       | [Dark Blue]   |
    | [Corner]      +-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+ $400          |
    |               |       |       |       |       |       |       |       |       |       |       |               |
    +---------------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+---------------+
                    ↓
                    CONNECTICUT   VERMONT       CHANCE       ORIENTAL      READING       INCOME        BALTIC        COMMUNITY     MEDITERRANEAN  GO
                    AVENUE        AVENUE        [?]          AVENUE        RAILROAD      TAX           AVENUE        CHEST         AVENUE         →
                    [Lt Blue]     [Lt Blue]                  [Lt Blue]     [RR]          $200          [Brown]       [Card]        [Brown]        Collect
                    $120          $100                       $100          $200                        $60                         $60            $200
```

## Spaces by Position Number

| Position | Space Name | Type | Cost/Effect |
|----------|------------|------|-------------|
| 0 | GO | Corner | Collect $200 |
| 1 | Mediterranean Avenue | Brown Property | $60 |
| 2 | Community Chest | Card | Draw card |
| 3 | Baltic Avenue | Brown Property | $60 |
| 4 | Income Tax | Tax | Pay $200 |
| 5 | Reading Railroad | Railroad | $200 |
| 6 | Oriental Avenue | Light Blue Property | $100 |
| 7 | Chance | Card | Draw card |
| 8 | Vermont Avenue | Light Blue Property | $100 |
| 9 | Connecticut Avenue | Light Blue Property | $120 |
| 10 | Jail / Just Visiting | Corner | - |
| 11 | St. Charles Place | Pink Property | $140 |
| 12 | Electric Company | Utility | $150 |
| 13 | States Avenue | Pink Property | $140 |
| 14 | Virginia Avenue | Pink Property | $160 |
| 15 | Pennsylvania Railroad | Railroad | $200 |
| 16 | St. James Place | Orange Property | $180 |
| 17 | Community Chest | Card | Draw card |
| 18 | Tennessee Avenue | Orange Property | $180 |
| 19 | New York Avenue | Orange Property | $200 |
| 20 | Free Parking | Corner | Nothing (official) |
| 21 | Kentucky Avenue | Red Property | $220 |
| 22 | Chance | Card | Draw card |
| 23 | Indiana Avenue | Red Property | $220 |
| 24 | Illinois Avenue | Red Property | $240 |
| 25 | B&O Railroad | Railroad | $200 |
| 26 | Atlantic Avenue | Yellow Property | $260 |
| 27 | Ventnor Avenue | Yellow Property | $260 |
| 28 | Water Works | Utility | $150 |
| 29 | Marvin Gardens | Yellow Property | $280 |
| 30 | Go to Jail | Corner | Go to Jail |
| 31 | Pacific Avenue | Green Property | $300 |
| 32 | North Carolina Avenue | Green Property | $300 |
| 33 | Community Chest | Card | Draw card |
| 34 | Pennsylvania Avenue | Green Property | $320 |
| 35 | Short Line Railroad | Railroad | $200 |
| 36 | Chance | Card | Draw card |
| 37 | Park Place | Dark Blue Property | $350 |
| 38 | Luxury Tax | Tax | Pay $100 |
| 39 | Boardwalk | Dark Blue Property | $400 |

## Board Statistics

### Space Count by Type

| Type | Count |
|------|-------|
| Street Properties | 22 |
| Railroads | 4 |
| Utilities | 2 |
| Chance Spaces | 3 |
| Community Chest Spaces | 3 |
| Tax Spaces | 2 |
| Corner Spaces | 4 |
| **Total** | **40** |

### Properties per Side

| Side | Direction | Properties |
|------|-----------|------------|
| Bottom (1-9) | GO → Jail | Brown (2), Light Blue (3), Railroad (1) |
| Left (11-19) | Jail → Free Parking | Pink (3), Orange (3), Railroad (1) |
| Top (21-29) | Free Parking → Go to Jail | Red (3), Yellow (3), Railroad (1) |
| Right (31-39) | Go to Jail → GO | Green (3), Dark Blue (2), Railroad (1) |

## Color Group Locations

| Color | Properties | Board Side |
|-------|------------|------------|
| Brown | Mediterranean, Baltic | Bottom (1, 3) |
| Light Blue | Oriental, Vermont, Connecticut | Bottom (6, 8, 9) |
| Pink | St. Charles, States, Virginia | Left (11, 13, 14) |
| Orange | St. James, Tennessee, New York | Left (16, 18, 19) |
| Red | Kentucky, Indiana, Illinois | Top (21, 23, 24) |
| Yellow | Atlantic, Ventnor, Marvin | Top (26, 27, 29) |
| Green | Pacific, North Carolina, Pennsylvania | Right (31, 32, 34) |
| Dark Blue | Park Place, Boardwalk | Right (37, 39) |

## Distance from Jail

Common dice rolls and their landing spots from Jail (position 10):

| Roll | Landing Position | Space |
|------|------------------|-------|
| 2 | 12 | Electric Company |
| 3 | 13 | States Avenue |
| 4 | 14 | Virginia Avenue |
| 5 | 15 | Pennsylvania Railroad |
| 6 | 16 | **St. James Place** (Orange) |
| 7 | 17 | Community Chest |
| 8 | 18 | **Tennessee Avenue** (Orange) |
| 9 | 19 | **New York Avenue** (Orange) |
| 10 | 20 | Free Parking |
| 11 | 21 | Kentucky Avenue |
| 12 | 22 | Chance |

**Note**: Rolls of 6, 7, 8 are most common (probability peaks at 7), making Orange properties highly valuable.
