# Operational cost

| Condition | Calls | Valid | Call mean ms | Call p50 ms | Call p95 ms | Effective mean ms | Effective p95 ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 36 | 36 | 3464 | 3296 | 4660 | 3464 | 4660 |
| B | 36 | 36 | 6817 | 6480 | 8496 | 6817 | 8496 |
| C | 36 | 36 | 7083 | 7072 | 9148 | 10547 | 13478 |

C effective latency includes its paired production draft call and its revision. CLI wall time includes local overhead. Provider token counts, billed cost and separated processing overhead are unavailable.
