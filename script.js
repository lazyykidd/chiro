// Language System
let currentLang = 'en';

const translations = {
    en: {
        langButton: 'ខ្មែរ',
        recipeScaling: 'Recipe Scaling',
        costPerDrink: 'Cost Per Drink',
        pricingProfit: 'Pricing & Profit',
        inventory: 'Inventory',
        batchPrep: 'Batch Prep',
        wasteLoss: 'Waste & Loss',
        revenue: 'Revenue',
        backButton: '← Back to Calculators',
        calculate: 'Calculate'
    },
    km: {
        langButton: 'ENG',
        recipeScaling: 'គណនាកម្រិតរូបមន្ត',
        costPerDrink: 'តម្លៃក្នុងមួយកែវ',
        pricingProfit: 'តម្លៃ & ប្រាក់ចំណេញ',
        inventory: 'សារពើភ័ណ្ឌ',
        batchPrep: 'រៀបចំបរិមាណ',
        wasteLoss: 'សារ & ការខាតបង់',
        revenue: 'ប្រាក់ចំណូល',
        backButton: '← ត្រលប់ទៅម៉ាស៊ីនគណនា',
        calculate: 'គណនា'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'km' : 'en';

    // Toggle body class for font switching
    if (currentLang === 'km') {
        document.body.classList.add('km');
    } else {
        document.body.classList.remove('km');
    }

    updateLanguage();
}

function updateLanguage() {
    const t = translations[currentLang];

    // Update calculator card titles
    const calculators = [
        { id: 'recipe-scaling', key: 'recipeScaling' },
        { id: 'cost-per-drink', key: 'costPerDrink' },
        { id: 'pricing-profit', key: 'pricingProfit' },
        { id: 'inventory', key: 'inventory' },
        { id: 'batch-prep', key: 'batchPrep' },
        { id: 'waste-loss', key: 'wasteLoss' },
        { id: 'revenue', key: 'revenue' }
    ];

    // Update home screen cards
    document.querySelectorAll('#home .calculator-card').forEach((card, index) => {
        const h3 = card.querySelector('h3');
        if (h3 && calculators[index]) {
            h3.textContent = t[calculators[index].key];
        }
    });

    // Update back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.textContent = t.backButton;
    });

    // Update calculate buttons
    document.querySelectorAll('.calc-btn').forEach(btn => {
        btn.textContent = t.calculate;
    });
}

// Navigation Functions
function showHome() {
    // Hide all sections
    document.querySelectorAll('.calculator-section, .home-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show home
    document.getElementById('home').classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

function showCalculator(calculatorId) {
    // Hide all sections
    document.querySelectorAll('.calculator-section, .home-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected calculator
    document.getElementById(calculatorId).classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

// Calculator 1: Recipe Scaling
function calculateRecipeScaling() {
    const baseMatcha = parseFloat(document.getElementById('base-matcha').value);
    const baseDrinks = parseFloat(document.getElementById('base-drinks').value);
    const targetDrinks = parseFloat(document.getElementById('target-drinks').value);

    if (!baseMatcha || !baseDrinks || !targetDrinks) {
        alert('Please fill in all fields');
        return;
    }

    const matchaPerDrink = baseMatcha / baseDrinks;
    const targetMatcha = matchaPerDrink * targetDrinks;
    const scalingFactor = targetDrinks / baseDrinks;

    const resultDiv = document.getElementById('recipe-result');
    resultDiv.className = 'result-box show';
    resultDiv.innerHTML = `
        <h3>Recipe Scaling Results</h3>
        <div class="result-highlight">
            You need ${targetMatcha.toFixed(2)} grams of matcha for ${targetDrinks} drinks
        </div>
        <p><strong>Matcha per drink:</strong> ${matchaPerDrink.toFixed(2)} grams</p>
        <p><strong>Scaling factor:</strong> ${scalingFactor.toFixed(2)}x</p>
        <p><strong>Tip:</strong> Scale all other ingredients by ${scalingFactor.toFixed(2)}x as well</p>
    `;
}

// Calculator 2: Cost Per Drink
function calculateCostPerDrink() {
    const matchaCost = parseFloat(document.getElementById('matcha-cost').value) || 0;
    const milkCost = parseFloat(document.getElementById('milk-cost').value) || 0;
    const sweetenerCost = parseFloat(document.getElementById('sweetener-cost').value) || 0;
    const cupCost = parseFloat(document.getElementById('cup-cost').value) || 0;
    const extrasCost = parseFloat(document.getElementById('extras-cost').value) || 0;
    const otherCost = parseFloat(document.getElementById('other-cost').value) || 0;

    const totalCost = matchaCost + milkCost + sweetenerCost + cupCost + extrasCost + otherCost;

    const resultDiv = document.getElementById('cost-result');
    resultDiv.className = 'result-box show';
    resultDiv.innerHTML = `
        <h3>Cost Breakdown</h3>
        <div class="result-highlight">
            Total Cost Per Drink: $${totalCost.toFixed(2)}
        </div>
        <p><strong>Matcha:</strong> $${matchaCost.toFixed(2)} (${((matchaCost/totalCost)*100).toFixed(1)}%)</p>
        <p><strong>Milk:</strong> $${milkCost.toFixed(2)} (${((milkCost/totalCost)*100).toFixed(1)}%)</p>
        <p><strong>Sweetener:</strong> $${sweetenerCost.toFixed(2)} (${((sweetenerCost/totalCost)*100).toFixed(1)}%)</p>
        <p><strong>Cup & Lid:</strong> $${cupCost.toFixed(2)} (${((cupCost/totalCost)*100).toFixed(1)}%)</p>
        <p><strong>Extras:</strong> $${extrasCost.toFixed(2)} (${((extrasCost/totalCost)*100).toFixed(1)}%)</p>
        <p><strong>Other:</strong> $${otherCost.toFixed(2)} (${((otherCost/totalCost)*100).toFixed(1)}%)</p>
    `;
}

// Calculator 3: Pricing & Profit Margin
function calculatePricingProfit() {
    const cost = parseFloat(document.getElementById('pp-cost').value);
    const price = parseFloat(document.getElementById('pp-price').value);

    if (!cost || !price) {
        alert('Please fill in all fields');
        return;
    }

    const profit = price - cost;
    const marginPercent = (profit / price) * 100;
    const markupPercent = (profit / cost) * 100;

    const resultDiv = document.getElementById('pricing-result');
    let resultClass = 'result-box show';
    if (marginPercent < 60) {
        resultClass += ' warning';
    } else {
        resultClass += ' success';
    }

    resultDiv.className = resultClass;
    resultDiv.innerHTML = `
        <h3>Profit Analysis</h3>
        <div class="result-highlight">
            Profit Per Drink: $${profit.toFixed(2)}
        </div>
        <p><strong>Cost:</strong> $${cost.toFixed(2)}</p>
        <p><strong>Selling Price:</strong> $${price.toFixed(2)}</p>
        <p><strong>Profit Margin:</strong> ${marginPercent.toFixed(1)}%</p>
        <p><strong>Markup:</strong> ${markupPercent.toFixed(1)}%</p>
        <p><strong>Recommendation:</strong> ${marginPercent < 60 ? 'Consider increasing price. Industry standard is 60-80% margin.' : 'Great margin! You\'re in the healthy range.'}</p>
    `;
}

// Calculator 4: Custom Order Pricing
function calculateCustomOrder() {
    const basePrice = parseFloat(document.getElementById('co-base').value);
    const sizeMultiplier = parseFloat(document.getElementById('co-size').value);

    if (!basePrice) {
        alert('Please enter a base price');
        return;
    }

    const adjustedPrice = basePrice * sizeMultiplier;

    // Calculate add-ons
    let addonsTotal = 0;
    let addonsList = [];
    const addons = document.querySelectorAll('.addon-check:checked');
    addons.forEach(addon => {
        const price = parseFloat(addon.dataset.price);
        addonsTotal += price;
        addonsList.push(addon.parentElement.textContent.trim());
    });

    const totalPrice = adjustedPrice + addonsTotal;

    const resultDiv = document.getElementById('custom-result');
    resultDiv.className = 'result-box show';

    let addonsHTML = '';
    if (addonsList.length > 0) {
        addonsHTML = '<p><strong>Selected Add-ons:</strong></p><ul>';
        addonsList.forEach(addon => {
            addonsHTML += `<li>${addon}</li>`;
        });
        addonsHTML += '</ul>';
    }

    resultDiv.innerHTML = `
        <h3>Custom Order Total</h3>
        <div class="result-highlight">
            Total Price: $${totalPrice.toFixed(2)}
        </div>
        <p><strong>Base Price:</strong> $${basePrice.toFixed(2)}</p>
        <p><strong>Size-Adjusted Price:</strong> $${adjustedPrice.toFixed(2)}</p>
        <p><strong>Add-ons Total:</strong> $${addonsTotal.toFixed(2)}</p>
        ${addonsHTML}
    `;
}

// Calculator 5: Inventory Management
function calculateInventory() {
    const name = document.getElementById('inv-name').value;
    const currentStock = parseFloat(document.getElementById('inv-current').value);
    const dailyUsage = parseFloat(document.getElementById('inv-usage').value);
    const leadTime = parseFloat(document.getElementById('inv-leadtime').value);
    const buffer = parseFloat(document.getElementById('inv-buffer').value);

    if (!name || !currentStock || !dailyUsage || !leadTime || !buffer) {
        alert('Please fill in all fields');
        return;
    }

    const daysRemaining = currentStock / dailyUsage;
    const reorderPoint = dailyUsage * (leadTime + buffer);
    const shouldReorder = currentStock <= reorderPoint;
    const reorderIn = Math.max(0, (currentStock - reorderPoint) / dailyUsage);

    const resultDiv = document.getElementById('inventory-result');
    let resultClass = 'result-box show';
    if (shouldReorder) {
        resultClass += ' warning';
    } else {
        resultClass += ' success';
    }

    resultDiv.className = resultClass;
    resultDiv.innerHTML = `
        <h3>Inventory Status: ${name}</h3>
        <div class="result-highlight">
            ${shouldReorder ? '⚠️ TIME TO REORDER!' : '✓ Stock Level OK'}
        </div>
        <p><strong>Current Stock:</strong> ${currentStock.toFixed(1)} units</p>
        <p><strong>Days Remaining:</strong> ${daysRemaining.toFixed(1)} days</p>
        <p><strong>Reorder Point:</strong> ${reorderPoint.toFixed(1)} units</p>
        <p><strong>Daily Usage:</strong> ${dailyUsage.toFixed(1)} units/day</p>
        ${shouldReorder ?
            '<p><strong>Action:</strong> Place order NOW to avoid stockout!</p>' :
            `<p><strong>Reorder in:</strong> ${reorderIn.toFixed(1)} days</p>`
        }
    `;
}

// Calculator 6: Break-Even Analysis
function calculateBreakEven() {
    const rent = parseFloat(document.getElementById('be-rent').value) || 0;
    const utilities = parseFloat(document.getElementById('be-utilities').value) || 0;
    const labor = parseFloat(document.getElementById('be-labor').value) || 0;
    const other = parseFloat(document.getElementById('be-other').value) || 0;
    const price = parseFloat(document.getElementById('be-price').value);
    const cost = parseFloat(document.getElementById('be-cost').value);

    if (!price || !cost) {
        alert('Please fill in price and cost per drink');
        return;
    }

    const totalFixedCosts = rent + utilities + labor + other;
    const contributionMargin = price - cost;
    const breakEvenUnits = totalFixedCosts / contributionMargin;
    const breakEvenDaily = breakEvenUnits / 30; // Assuming 30 days per month
    const breakEvenRevenue = breakEvenUnits * price;

    const resultDiv = document.getElementById('breakeven-result');
    resultDiv.className = 'result-box show';
    resultDiv.innerHTML = `
        <h3>Break-Even Analysis</h3>
        <div class="result-highlight">
            Break-Even: ${breakEvenUnits.toFixed(0)} drinks per month
        </div>
        <p><strong>Total Fixed Costs:</strong> $${totalFixedCosts.toFixed(2)}/month</p>
        <p><strong>Contribution Margin:</strong> $${contributionMargin.toFixed(2)} per drink</p>
        <p><strong>Break-Even Units (Monthly):</strong> ${breakEvenUnits.toFixed(0)} drinks</p>
        <p><strong>Break-Even Units (Daily):</strong> ${breakEvenDaily.toFixed(0)} drinks</p>
        <p><strong>Break-Even Revenue:</strong> $${breakEvenRevenue.toFixed(2)}/month</p>
        <p><strong>Tip:</strong> Any sales above ${breakEvenUnits.toFixed(0)} drinks/month is pure profit!</p>
    `;
}

// Calculator 7: Daily Batch Prep
function calculateBatchPrep() {
    const customers = parseFloat(document.getElementById('bp-customers').value);
    const avgDrinks = parseFloat(document.getElementById('bp-avg-drinks').value);
    const matchaPer = parseFloat(document.getElementById('bp-matcha-per').value);
    const milkPer = parseFloat(document.getElementById('bp-milk-per').value);
    const buffer = parseFloat(document.getElementById('bp-buffer').value) || 0;

    if (!customers || !avgDrinks || !matchaPer || !milkPer) {
        alert('Please fill in all fields');
        return;
    }

    const expectedDrinks = customers * avgDrinks;
    const bufferedDrinks = expectedDrinks * (1 + buffer / 100);

    const matchaNeeded = bufferedDrinks * matchaPer;
    const milkNeeded = bufferedDrinks * milkPer;

    const resultDiv = document.getElementById('batch-result');
    resultDiv.className = 'result-box show success';
    resultDiv.innerHTML = `
        <h3>Daily Prep Requirements</h3>
        <div class="result-highlight">
            Prepare for ${bufferedDrinks.toFixed(0)} drinks today
        </div>
        <p><strong>Expected Customers:</strong> ${customers}</p>
        <p><strong>Expected Drinks:</strong> ${expectedDrinks.toFixed(0)} (before buffer)</p>
        <p><strong>With Safety Buffer (${buffer}%):</strong> ${bufferedDrinks.toFixed(0)} drinks</p>
        <hr style="margin: 1rem 0; border: none; border-top: 2px solid #c5e1a5;">
        <p><strong>🍵 Matcha Needed:</strong> ${matchaNeeded.toFixed(1)} grams</p>
        <p><strong>🥛 Milk Needed:</strong> ${(milkNeeded / 1000).toFixed(2)} liters (${milkNeeded.toFixed(0)} ml)</p>
        <p><strong>Tip:</strong> Prep early in the morning for best freshness!</p>
    `;
}

// Calculator 8: Waste & Loss
function calculateWasteLoss() {
    const unsold = parseFloat(document.getElementById('wl-unsold').value) || 0;
    const costPerDrink = parseFloat(document.getElementById('wl-cost').value) || 0;
    const expiredMatcha = parseFloat(document.getElementById('wl-matcha').value) || 0;
    const matchaCostPer = parseFloat(document.getElementById('wl-matcha-cost').value) || 0;
    const otherWaste = parseFloat(document.getElementById('wl-other').value) || 0;
    const period = document.getElementById('wl-period').value;

    const unsoldCost = unsold * costPerDrink;
    const matchaWasteCost = expiredMatcha * matchaCostPer;
    const totalWaste = unsoldCost + matchaWasteCost + otherWaste;

    let periodText = period;
    let annualProjection = 0;
    if (period === 'daily') {
        annualProjection = totalWaste * 365;
        periodText = 'day';
    } else if (period === 'weekly') {
        annualProjection = totalWaste * 52;
        periodText = 'week';
    } else {
        annualProjection = totalWaste * 12;
        periodText = 'month';
    }

    const resultDiv = document.getElementById('waste-result');
    resultDiv.className = 'result-box show warning';
    resultDiv.innerHTML = `
        <h3>Waste & Loss Analysis</h3>
        <div class="result-highlight">
            Total Waste: $${totalWaste.toFixed(2)} per ${periodText}
        </div>
        <p><strong>Unsold Drinks:</strong> ${unsold} drinks = $${unsoldCost.toFixed(2)}</p>
        <p><strong>Expired Matcha:</strong> ${expiredMatcha}g = $${matchaWasteCost.toFixed(2)}</p>
        <p><strong>Other Waste:</strong> $${otherWaste.toFixed(2)}</p>
        <hr style="margin: 1rem 0; border: none; border-top: 2px solid #ff9800;">
        <p><strong>Annual Projection:</strong> $${annualProjection.toFixed(2)}/year</p>
        <p><strong>Tip:</strong> Reducing waste by 20% could save you $${(annualProjection * 0.2).toFixed(2)}/year!</p>
    `;
}

// Calculator 9: Revenue Projection
function calculateRevenue() {
    const dailyDrinks = parseFloat(document.getElementById('rev-daily-drinks').value);
    const price = parseFloat(document.getElementById('rev-price').value);
    const daysPerWeek = parseFloat(document.getElementById('rev-days').value);
    const growthRate = parseFloat(document.getElementById('rev-growth').value) || 0;

    if (!dailyDrinks || !price || !daysPerWeek) {
        alert('Please fill in all required fields');
        return;
    }

    const dailyRevenue = dailyDrinks * price;
    const weeklyRevenue = dailyRevenue * daysPerWeek;
    const monthlyRevenue = weeklyRevenue * 4.33; // Average weeks per month
    const annualRevenue = monthlyRevenue * 12;

    // With growth
    const month3Revenue = monthlyRevenue * Math.pow(1 + growthRate/100, 3);
    const month6Revenue = monthlyRevenue * Math.pow(1 + growthRate/100, 6);
    const month12Revenue = monthlyRevenue * Math.pow(1 + growthRate/100, 12);

    const resultDiv = document.getElementById('revenue-result');
    resultDiv.className = 'result-box show success';

    let growthHTML = '';
    if (growthRate > 0) {
        growthHTML = `
            <hr style="margin: 1rem 0; border: none; border-top: 2px solid #c5e1a5;">
            <p style="font-weight: 700; color: #2e7d32;">With ${growthRate}% Monthly Growth:</p>
            <p><strong>3 Months:</strong> $${month3Revenue.toFixed(2)}/month</p>
            <p><strong>6 Months:</strong> $${month6Revenue.toFixed(2)}/month</p>
            <p><strong>12 Months:</strong> $${month12Revenue.toFixed(2)}/month</p>
        `;
    }

    resultDiv.innerHTML = `
        <h3>Revenue Projections</h3>
        <div class="result-highlight">
            Monthly Revenue: $${monthlyRevenue.toFixed(2)}
        </div>
        <p><strong>Daily Revenue:</strong> $${dailyRevenue.toFixed(2)}</p>
        <p><strong>Weekly Revenue:</strong> $${weeklyRevenue.toFixed(2)}</p>
        <p><strong>Monthly Revenue:</strong> $${monthlyRevenue.toFixed(2)}</p>
        <p><strong>Annual Revenue:</strong> $${annualRevenue.toFixed(2)}</p>
        ${growthHTML}
    `;
}

// Calculator 10: Matcha Freshness Tracker
function calculateFreshness() {
    const type = document.getElementById('fresh-type').value;
    const dateOpened = new Date(document.getElementById('fresh-date').value);
    const originalAmount = parseFloat(document.getElementById('fresh-amount').value);
    const remaining = parseFloat(document.getElementById('fresh-remaining').value);

    if (!document.getElementById('fresh-date').value || !originalAmount || !remaining) {
        alert('Please fill in all fields');
        return;
    }

    const today = new Date();
    const daysOpen = Math.floor((today - dateOpened) / (1000 * 60 * 60 * 24));

    let optimalDays = 30;
    let typeName = 'Ceremonial Grade';
    if (type === 'ceremonial') {
        optimalDays = 30;
        typeName = 'Ceremonial Grade';
    } else if (type === 'premium') {
        optimalDays = 45;
        typeName = 'Premium Grade';
    } else {
        optimalDays = 60;
        typeName = 'Culinary Grade';
    }

    const daysRemaining = optimalDays - daysOpen;
    const usedPercent = ((originalAmount - remaining) / originalAmount * 100);
    const remainingPercent = (remaining / originalAmount * 100);

    let status = '';
    let statusClass = '';
    if (daysOpen > optimalDays) {
        status = '⚠️ PAST OPTIMAL FRESHNESS';
        statusClass = 'warning';
    } else if (daysRemaining <= 7) {
        status = '⚠️ USE SOON';
        statusClass = 'warning';
    } else {
        status = '✓ FRESH';
        statusClass = 'success';
    }

    const resultDiv = document.getElementById('freshness-result');
    resultDiv.className = `result-box show ${statusClass}`;
    resultDiv.innerHTML = `
        <h3>Matcha Freshness Status</h3>
        <div class="result-highlight">
            ${status}
        </div>
        <p><strong>Matcha Type:</strong> ${typeName}</p>
        <p><strong>Days Open:</strong> ${daysOpen} days</p>
        <p><strong>Optimal Window:</strong> ${optimalDays} days</p>
        <p><strong>Days Until Optimal End:</strong> ${daysRemaining > 0 ? daysRemaining : 0} days</p>
        <hr style="margin: 1rem 0; border: none; border-top: 2px solid #c5e1a5;">
        <p><strong>Original Amount:</strong> ${originalAmount}g</p>
        <p><strong>Remaining:</strong> ${remaining}g (${remainingPercent.toFixed(1)}%)</p>
        <p><strong>Used:</strong> ${(originalAmount - remaining).toFixed(1)}g (${usedPercent.toFixed(1)}%)</p>
        ${daysOpen > optimalDays ?
            '<p><strong>Recommendation:</strong> Consider using for culinary purposes instead of premium drinks.</p>' :
            daysRemaining <= 7 ?
            '<p><strong>Recommendation:</strong> Use remaining matcha within the week for best quality.</p>' :
            '<p><strong>Recommendation:</strong> Store in airtight container in cool, dark place.</p>'
        }
    `;
}

// Auto-set today's date for freshness tracker on page load
window.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fresh-date').value = today;
});
