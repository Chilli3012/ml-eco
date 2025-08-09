// ml-footprint.js
(function () {
    // Utility to find inputs by placeholder/label text contained in your page
    function byLabelContains(text) {
      // Try input[placeholder], then label+input association
      const inputs = Array.from(document.querySelectorAll('input, textarea'));
      // Match by placeholder first
      let el = inputs.find(i => (i.placeholder || '').toLowerCase().includes(text.toLowerCase()));
      if (el) return el;
  
      // Try labels that contain the text
      const labels = Array.from(document.querySelectorAll('label'));
      for (const lbl of labels) {
        if ((lbl.textContent || '').toLowerCase().includes(text.toLowerCase())) {
          const forId = lbl.getAttribute('for');
          if (forId) {
            const candidate = document.getElementById(forId);
            if (candidate) return candidate;
          }
          // else try nearest input sibling
          const candidate = lbl.parentElement && lbl.parentElement.querySelector('input, textarea');
          if (candidate) return candidate;
        }
      }
      // Finally, look for inputs near headings with the text
      const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div'));
      const h = headings.find(h => (h.textContent || '').toLowerCase().includes(text.toLowerCase()));
      if (h) {
        const candidate = h.parentElement && h.parentElement.querySelector('input, textarea');
        if (candidate) return candidate;
      }
      return null;
    }
  
    // Attempt to detect the calculator inputs using the exact labels provided
    const energyEl = byLabelContains('Annual Energy Consumption');
    const fuelEl = byLabelContains('Annual Fuel Consumption');
    const empEl = byLabelContains('Number of Employees');
    const travelEl = byLabelContains('Annual Business Travel');
    const wasteEl = byLabelContains('Annual Waste Generated');
  
    // Create a non-intrusive UI block for results, without altering existing elements
    const resultBlock = document.createElement('div');
    resultBlock.style.marginTop = '12px';
    resultBlock.style.padding = '10px';
    resultBlock.style.border = '1px solid #e3e3e3';
    resultBlock.style.borderRadius = '6px';
    resultBlock.style.background = '#fafafa';
  
    const resultTitle = document.createElement('div');
    resultTitle.textContent = 'AI-Powered Carbon Footprint (ML)';
    resultTitle.style.fontWeight = '600';
    resultTitle.style.marginBottom = '6px';
    resultBlock.appendChild(resultTitle);
  
    const resultText = document.createElement('div');
    resultText.textContent = 'Enter values and click Calculate.';
    resultBlock.appendChild(resultText);
  
    // Button
    const btn = document.createElement('button');
    btn.textContent = 'Calculate Carbon Footprint (ML)';
    btn.style.marginTop = '8px';
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', async () => {
      // Gather values safely; if an input is missing, treat as 0
      const payload = {
        annualEnergyKWh: energyEl ? energyEl.value : 0,
        annualFuelLiters: fuelEl ? fuelEl.value : 0,
        numEmployees: empEl ? empEl.value : 0,
        annualTravelKm: travelEl ? travelEl.value : 0,
        annualWasteTons: wasteEl ? wasteEl.value : 0
      };
  
      // POST to backend
      try {
        const res = await fetch('/api/footprint', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok) {
          resultText.textContent =
            `Estimated footprint: ${data.tCO2e.toFixed(3)} tCO2e (${data.kgCO2e.toFixed(0)} kgCO2e)`;
        } else {
          resultText.textContent = 'Calculation error.';
        }
      } catch (e) {
        resultText.textContent = 'Network error while calculating.';
      }
    });
    resultBlock.appendChild(btn);
  
    // Append result block near the calculator if possible, else at page end
    const container =
      (energyEl && energyEl.closest('section')) ||
      (fuelEl && fuelEl.closest('section')) ||
      document.querySelector('section') ||
      document.body;
  
    container.appendChild(resultBlock);
  })();
  