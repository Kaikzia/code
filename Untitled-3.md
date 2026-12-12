Eto ang buong paliwanag ng **`lab1_results.ts`** code na ipinaste mo—kung paano gumagana ang bawat bahagi at ano ang purpose nito sa Lab 1.

---

### **1. `randomIds(n)` — Paggawa at Pagbalasa ng Test Input**

* **Purpose:** Gumagawa ng array na may `n` na unique numbers (`0` hanggang `n - 1`) at hinahalo nang random para magkaroon ng parehong test data na walang duplicate.
* **Paano ito gumagana:**
* Gumagawa muna ng array na may haba na `n` gamit ang `Array.from({ length: n }, (_, i) => i)`, kaya ang laman ay `0, 1, 2, ..., n - 1`.
* Nag-i-loop mula sa huling index (`i = n - 1`) pababa (`i > 0`), pumipili ng random index `j` mula `0` hanggang `i`, at pinagpapalit ang pwesto gamit ang `[a[i], a[j]] = [a[j], a[i]]` (array destructuring swap).
* Dahil distinct ang lahat ng numbers sa simula at na-shuffle lang, walang maagang duplicate na mahahanap—kaya napipilitan ang bawat function na magtrabaho nang husto (malapit sa worst-case para sa duplicate search).



### **2. `timeIt(fn, n)` — Pagsukat ng Execution Time**

* **Purpose:** Sinusukat kung ilang milliseconds (`ms`) tinatagal ng function `fn` sa array na may `n` elements nang hindi nadadaya ng biglaang CPU lag o background spike.
* **Paano ito gumagana:**
* Umuulit ng **5 beses** (`r = 0` hanggang `4`). Sa bawat ulit, gumagawa ng bagong `randomIds(n)`, kinukuha ang `performance.now()` bago at pagkatapos tumakbo ang `fn(a)`, at nilalagay sa `times`.
* Sino-sort ang `times` mula pinakamababa hanggang pinakamataas at kinukuha ang `[2]` (ang **median** ng 5 runs) para mas stable ang resulta kaysa sa average.



### **3. Ang Apat na Duplicate-Checking Functions**

* **Purpose:** Ipakita kung paano nakakaapekto ang algorithm at data structure sa bilis habang lumalaki ang `n`.
* **Paano gumagana:**
* **`hasDuplicatePairs` ($\Theta(n^2)$):** May nested loop (`i` at `j = i + 1`) na nagkukumpara ng bawat pares ng numbers. Kapag nadoble ang `n`, umaabot sa $\approx 4\times$ ang dami ng comparisons.
* **`hasDuplicateSorted` ($\Theta(n \log n)$):** Kinokopya muna ang array gamit ang `[...a]`, sino-sort numerically (`(x, y) => x - y`), at tinitignan lang kung magkapareho ang magkatabing elements (`copy[i] === copy[i + 1]`).
* **`hasDuplicateSet` ($\Theta(n)$):** Gumagamit ng `Set<number>()` para itala ang nakitang numbers (`seen.add(x)`) at i-check (`seen.has(x)`) nang mabilis (average $O(1)$ lookup).
* **`hasDuplicateIncludes` ($\Theta(n^2)$):** Katulad ng logic ng `Set`, pero `number[]` ang ginamit at `.includes()` ang pang-check. Dahil nag-i-scan paisa-isa sa array sa bawat item, bumabagal din ito nang quadratic habang dumadami ang laman ng `seen`.



### **4. `ratio(curr, prev)` — Doubling Ratio Helper**

* **Purpose:** Kinukwenta kung ilang beses tumaas ang oras (`curr / prev`) kumpara sa nakaraang `n` para makita kung anong complexity class ang tugma sa data.
* **Paano gumagana:** Kapag may nakaraang oras (`prev > 0`), ibinabalik nito ang `(curr / prev).toFixed(2)`; sa unang row na walang `prev`, `"—"` ang lumalabas.

### **5. `generateReport()` — Pag-run ng Tests at Predictions**

* **Purpose:** Pinapatakbo ang buong benchmark at ini-print ang mga numerong kailangan sa Lab 1 results sheet.
* **Paano gumagana:**
* **Small sizes (`2000`–`32000`):** Sinusukat ang `hasDuplicatePairs` at `hasDuplicateIncludes` dahil mabagal sila sa malalaking input. Sine-save ang huling oras ng Pairs sa `lastP`.
* **Large sizes (`250000`–`4000000`):** Sinusukat ang `hasDuplicateSorted` at `hasDuplicateSet` dahil kaya nilang tapusin ang milyon-milyong elements nang mabilis. Sine-save ang huling oras nila sa `lastS` at `lastSet`.
* **Predictions (`n = 10,000,000`):** Nag-e-estimate ng oras base sa growth rate ng bawat algorithm:
* `predPairsMin`: Quadratic scaling (`(10,000,000 / 32,000)^2`), kino-convert sa minuto (`/ 1000 / 60`).
* `predSortedMs`: Linearithmic scaling (`(n / base) * (log2(n) / log2(base))`).
* `predSetMs`: Linear scaling (`n / base`).
* Pagkatapos ay ini-print kung pasok ba sa 1 minuto (`Within 1 min?`).





May partikular na linya o formula ba rito na gusto mo pang ipaliwanag nang mas simple?