Narito ang malinaw at madaling sundan na paliwanag kung paano gumagana ang pinaikling `lab1_results.ts` code at ang purpose ng bawat bahagi nito.

---

### **1. `randomIds(n)` — Paggawa at Pagbalasa ng Test Data**

* **Purpose:** Gumagawa ng array na may `n` na unique numbers (`0` hanggang `n - 1`) at binabalasa nang random para magkaroon ng parehong test input na walang duplicate.
* **Paano gumagana:**
* Gumagawa muna ng sunod-sunod na array gamit ang `Array.from({ length: n }, (_, i) => i)`.
* Binabalasa ito mula dulo pabalik (`i` mula `n - 1` pababa) gamit ang random index `j`, at pinagpapalit ang pwesto gamit ang `[a[i], a[j]] = [a[j], a[i]]`.
* Dahil walang duplicate sa simula at na-shuffle lang, napipilitan ang mga algorithm na i-check nang matagal ang input (worst-case style test para sa duplicate detection).



### **2. `timeIt(fn, n)` — Patas na Pagsukat ng Oras**

* **Purpose:** Kinukuha ang execution time (sa milliseconds) ng isang algorithm `fn` sa input size `n` nang hindi nadadaya ng biglaang CPU lag o background spike.
* **Paano gumagana:**
* Umuulit ng **5 beses**, gumagawa ng bagong `randomIds(n)` kada run, at kinukuha ang oras gamit ang `performance.now()`.
* Pagkatapos, sino-sort ang 5 timings at kinukuha ang **`[2]`** (ang *wda*median**), dahil mas stable ito kaysa sa average kapag may isang biglang bumagal na run.



### **3. Ang Apat na Duplicate-Checking Functions**

* **Purpose:** Ipakita kung paano nakakaapekto ang algorithm design at data structure sa bilis habang lumalaki ang `n`.
* **Paano gumagana:**
* **`hasDuplicatePairs` ($\Theta(n^2)$):** May dalawang loop na nagkukumpara ng bawat pares (`a[i]` vs `a[j]`). Habang lumalaki ang `n`, mabilis dumami ang comparisons.
* **`hasDuplicateSorted` ($\Theta(n \log n)$):** Kinokopya muna ang array (`[...a]`), sino-sort nang numeric (`(x, y) => x - y`), at tinitignan lang kung magkapareho ang magkatabing elements.
* **`hasDuplicateSet` ($\Theta(n)$):** Gumagamit ng `Set` para itala ang nakitang numbers (`seen.add(x)`) at i-check (`seen.has(x)`) nang mabilis.
* **`hasDuplicateIncludes` ($\Theta(n^2)$):** Katulad ng logic ng `Set`, pero `number[]` ang ginamit at `.includes()` ang pang-check—na nag-i-scan paisa-isa sa array sa bawat item kaya bumabagal din nang quadratic.



### **4. `ratio(curr, prev)` — Pagkuha ng Doubling Ratio**

* **Purpose:** Kinukwenta kung ilang beses tumaas ang oras kumpara sa nakaraang input size (`curr / prev`), para makita kung anong complexity class ang tugma sa resulta.
* **Paano gumagana:** Kung `prev > 0`, ibinabalik nito ang `(curr / prev).toFixed(2)`; kung unang run pa lang (`0`), `"—"` ang lumalabas.

### **5. `generateReport()` — Pag-run ng Tests, Table Output, at Predictions**

* **Purpose:** Pinapatakbo ang buong experiment at ini-print ang mga numerong kailangan sa Lab 1 results sheet (small sizes, large sizes, at prediction sa `n = 10,000,000`).
* **Paano gumagana:**
* **Small sizes (`2000`–`32000`):** Sinusukat ang `hasDuplicatePairs` at `hasDuplicateIncludes` dahil mabagal sila at mapupuno/tatagal kung isasabak sa milyon-milyong elements. Sine-save ang huling oras ng Pairs sa `lastP`.
* **Large sizes (`250000`–`4000000`):** Sinusukat ang `hasDuplicateSorted` at `hasDuplicateSet` dahil kaya nilang tapusin ang malalaking input sa ilang milliseconds lang. Sine-save ang huling oras nila sa `lastS` at `lastSet`.
* **Predictions (`n = 10,000,000`):** Nag-e-estimate ng oras gamit ang scaling factor ng bawat complexity class—quadratic (`^2`) para sa Pairs, `(n/base) * (log2(n)/log2(base))` para sa Sorted, at linear (`n/base`) para sa Set—tapos chine-check kung pasok ba sa 1 minuto (`60,000 ms`).



---

Kung gusto mo, pwede nating i-practice nang mabilis kung paano mo ito sasagutin kung sakaling magtanong ang instructor mo sa recitation.