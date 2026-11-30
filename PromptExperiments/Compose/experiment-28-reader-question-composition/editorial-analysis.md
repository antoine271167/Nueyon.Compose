# Editorial analysis

| Holdout criterion | A | B | Paired B−A |
|---|---:|---:|---:|
| Acceptance among valid reviews | 9/24 (37.5%) | 12/22 (54.5%) | +16.7 pp |
| Weighted quality | 3.577 | 3.664 | +0.090 |
| Opening | 3.208 | 3.500 | +0.278 |
| Development | 2.583 | 2.591 | 0.000 |
| Readability | 4.708 | 4.727 | +0.042 |
| Focus | 4.708 | 4.773 | +0.069 |
| Ending | 2.750 | 2.727 | −0.014 |

The paired 95% resampling intervals are +0.011 to +0.165 for quality, +0.153 to +0.403 for opening, −0.250 to +0.250 for development, −0.181 to +0.153 for ending, and +4.2 to +33.3 percentage points for acceptance. Subject clusters, not individual generations, are the sampling units. Six purposively chosen subjects limit precision and transfer. Arm means use available scores, so an arm mean difference can differ from the mean of equally weighted subject differences.

Two B editorial replies returned score objects rather than integers. The frozen primary analysis treats them as missing. If both would have passed editorial acceptance, the full planned B denominator gives 14/24, or +20.8 points over A. Even assigning both weighted scores of 5 gives an overall gain of about +0.20, below +0.30. The results include all valid reviews of Articles containing a nested JSON string. The supplementary clean-content comparison gives 3.598 versus 3.657. Counting nested JSON as a delivery failure gives observed acceptance of 9/24 versus 11/22 on scored deliveries. [Raw audit](audit.json)

| Subject | Quality Δ | Development Δ | Resolution Δ | D2 per Article Δ | Quality SD A / B |
|---|---:|---:|---:|---:|---:|
| Hubble optics | −0.050 | −0.250 | 0.000 | −0.500 | 0.323 / 0.206 |
| Cylinder recording | −0.013 | −0.500 | 0.000 | 0.000 | 0.193 / 0.500 |
| 1752 calendar | +0.150 | 0.000 | 0.000 | 0.000 | 0.328 / 0.417 |
| HTTP preconditions | +0.233 | +0.500 | 0.000 | −0.500 | 0.122 / 0.115 |
| Kilogram realization | +0.079 | 0.000 | +0.500 | +0.500 | 0.250 / 0.144 |
| Leap second | +0.137 | +0.250 | 0.000 | +0.250 | 0.275 / 0.000 |

B averaged 74.5 words versus 70.4 for A. The descriptive within-subject length-adjusted quality difference was +0.101. The opening signal survives the broad pattern of slightly longer text, while the development gain and length-normalized D2 requirement fail. Four subjects improved on mean quality, with gains in two of four rich subjects and both constrained subjects. The rich group gained about +0.08 on paired quality and the constrained group about +0.11. This comparison has just two constrained clusters. [Metrics](metrics.json)
