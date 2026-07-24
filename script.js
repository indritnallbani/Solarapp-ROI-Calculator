// ==================== INITIALIZATION ====================
let currentLanguage = 'en';

const translations = {
    en: {
        title: 'Solar PV ROI Calculator',
        subtitle: 'Calculate your solar investment returns and visualize your 25-year cash flow',
        installationCostMode: 'Installation Cost Mode',
        grossAmount: 'Gross Amount (€)',
        capacityUnitRate: 'Capacity × Unit Rate',
        subsidiesMode: 'Subsidies Mode',
        subsidiesAmount: 'Subsidy Amount (€)',
        subsidiesRate: 'Subsidy Rate (€/kWp)',
        grossCost: 'Gross Installation Cost (€)',
        capacity: 'System Capacity (kWp)',
        unitRate: 'Unit Rate (€/kWp)',
        annualProduction: 'Estimated Annual Solar Production (kWh)',
        annualConsumption: 'Annual Household Consumption (kWh)',
        buyingPrice: 'Electricity Buying Price (€/kWh)',
        sellingPrice: 'Electricity Selling Price / Feed-In Tariff (€/kWh)',
        netUpfrontCost: 'Net Upfront Cost',
        netUpfrontCostLabel: 'Net Upfront Cost',
        annualSavings: 'Annual Savings',
        annualSavingsLabel: 'Annual Savings',
        paybackPeriod: 'Payback Period',
        paybackPeriodLabel: 'Payback Period',
        netProfit25: '25-Year Net Profit',
        netProfit25Label: '25-Year Net Profit',
        downloadReport: '📄 Download PDF Report',
        cashFlowChart: '25-Year Cumulative Cash Flow',
        // PDF Labels
        report: 'Solar PV ROI Report',
        generated: 'Generated',
        investmentSummary: 'Investment Summary',
        financialResults: 'Financial Results',
        investmentAnalysis: 'Investment Analysis',
        breakevenPoint: 'Breakeven Point',
        breakevenText: 'Your investment will break even in approximately',
        years: 'years. After this point, you will start generating net positive returns.',
        neverBreakeven: 'Your annual savings are insufficient to achieve a breakeven point with the current parameters.',
        outlookYears: '25-Year Outlook',
        outlookText: 'Over 25 years, your solar system will generate',
        inTotalSavings: 'in total savings. After deducting the net upfront cost of',
        yourNetProfit: ', your net profit will be',
        averageReturn: 'This represents an average annual return of',
        roi: 'and a return on investment of',
        roiPeriod: 'over the 25-year period.',
        selfConsumption: 'Self-Consumption',
        selfConsumptionText: 'Your system will produce',
        kwhAnnually: 'kWh annually, with',
        consumed: 'consumed directly from your household, saving',
        perYear: 'per year. The remaining',
        willBeExported: 'will be exported to the grid for',
        grossInstallation: 'Gross Installation Cost',
        subsidies: 'Subsidies',
        annualSolarProduction: 'Annual Solar Production',
        annualHouseholdConsumption: 'Annual Household Consumption',
        selfConsumedSolar: 'Self-Consumed Solar',
        exportedSolar: 'Exported Solar',
        buyingPriceLabel: 'Buying Price',
        sellingPriceLabel: 'Selling Price',
        annualSavingsLabel: 'Annual Savings',
        paybackPeriodLabel: 'Payback Period',
        netProfit: '25-Year Net Profit',
        never: 'Never',
        // Footer
        contactInfo: 'Contact Information',
        aboutApp: 'About This Tool',
        aboutText: 'A free solar ROI calculator to help you evaluate the financial benefits of installing a solar PV system.',
        disclaimer: 'Disclaimer',
        disclaimerText: 'This calculator provides estimates for informational purposes only. Consult with a professional for accurate project assessment.',
        copyright: '© 2026 Solar PV ROI Calculator. All rights reserved.'
    },
    fr: {
        title: 'Calculatrice ROI Solaire PV',
        subtitle: 'Calculez votre retour sur investissement solaire et visualisez vos flux de trésorerie sur 25 ans',
        installationCostMode: 'Mode de coût d\'installation',
        grossAmount: 'Montant brut (€)',
        capacityUnitRate: 'Capacité × Taux unitaire',
        subsidiesMode: 'Mode des subventions',
        subsidiesAmount: 'Montant de la subvention (€)',
        subsidiesRate: 'Taux de subvention (€/kWc)',
        grossCost: 'Coût d\'installation brut (€)',
        capacity: 'Capacité du système (kWc)',
        unitRate: 'Taux unitaire (€/kWc)',
        annualProduction: 'Production solaire annuelle estimée (kWh)',
        annualConsumption: 'Consommation annuelle des ménages (kWh)',
        buyingPrice: 'Prix d\'achat de l\'électricité (€/kWh)',
        sellingPrice: 'Prix de vente / Tarif d\'injection (€/kWh)',
        netUpfrontCost: 'Coût net initial',
        netUpfrontCostLabel: 'Coût net initial',
        annualSavings: 'Économies annuelles',
        annualSavingsLabel: 'Économies annuelles',
        paybackPeriod: 'Période d\'amortissement',
        paybackPeriodLabel: 'Période d\'amortissement',
        netProfit25: 'Bénéfice net sur 25 ans',
        netProfit25Label: 'Bénéfice net sur 25 ans',
        downloadReport: '📄 Télécharger le rapport PDF',
        cashFlowChart: 'Flux de trésorerie cumulatif sur 25 ans',
        report: 'Rapport ROI Solaire',
        generated: 'Généré',
        investmentSummary: 'Résumé de l\'investissement',
        financialResults: 'Résultats financiers',
        investmentAnalysis: 'Analyse d\'investissement',
        breakevenPoint: 'Point d\'équilibre',
        breakevenText: 'Votre investissement atteindra l\'équilibre dans environ',
        years: 'ans. Après ce point, vous commencerez à générer des rendements nets positifs.',
        neverBreakeven: 'Vos économies annuelles sont insuffisantes pour atteindre un point d\'équilibre avec les paramètres actuels.',
        outlookYears: 'Perspectives sur 25 ans',
        outlookText: 'Sur 25 ans, votre système solaire générera',
        inTotalSavings: 'en économies totales. Après déduction du coût net initial de',
        yourNetProfit: ', votre bénéfice net sera',
        averageReturn: 'Cela représente un rendement annuel moyen de',
        roi: 'et un retour sur investissement de',
        roiPeriod: 'sur la période de 25 ans.',
        selfConsumption: 'Autoconsommation',
        selfConsumptionText: 'Votre système produira',
        kwhAnnually: 'kWh par an, avec',
        consumed: 'consommés directement par votre ménage, ce qui vous fera économiser',
        perYear: 'par an. Le reste',
        willBeExported: 'sera exporté au réseau pour',
        grossInstallation: 'Coût d\'installation brut',
        subsidies: 'Subventions',
        annualSolarProduction: 'Production solaire annuelle',
        annualHouseholdConsumption: 'Consommation annuelle des ménages',
        selfConsumedSolar: 'Énergie solaire autoconsommée',
        exportedSolar: 'Énergie solaire exportée',
        buyingPriceLabel: 'Prix d\'achat',
        sellingPriceLabel: 'Prix de vente',
        annualSavingsLabel: 'Économies annuelles',
        paybackPeriodLabel: 'Période d\'amortissement',
        netProfit: 'Bénéfice net sur 25 ans',
        never: 'Jamais',
        // Footer
        contactInfo: 'Coordonnées',
        aboutApp: 'À propos de cet outil',
        aboutText: 'Un calculateur ROI solaire gratuit pour vous aider à évaluer les avantages financiers de l\'installation d\'un système PV solaire.',
        disclaimer: 'Avertissement',
        disclaimerText: 'Ce calculateur fournit des estimations à titre informatif uniquement. Consultez un professionnel pour une évaluation précise du projet.',
        copyright: '© 2026 Calculatrice ROI Solaire PV. Tous droits réservés.'
    },
    de: {
        title: 'Solaranlage ROI-Rechner',
        subtitle: 'Berechnen Sie Ihre Solaranlage-Rentabilität und visualisieren Sie Ihren 25-jährigen Cashflow',
        installationCostMode: 'Installationskostenmodus',
        grossAmount: 'Bruttobetrag (€)',
        capacityUnitRate: 'Kapazität × Einheitssatz',
        subsidiesMode: 'Subventionsmodus',
        subsidiesAmount: 'Subventionsbetrag (€)',
        subsidiesRate: 'Subventionssatz (€/kWp)',
        grossCost: 'Brutto-Installationskosten (€)',
        capacity: 'Systemkapazität (kWp)',
        unitRate: 'Einheitssatz (€/kWp)',
        annualProduction: 'Geschätzte jährliche Solarproduktion (kWh)',
        annualConsumption: 'Jährlicher Haushaltsverbrauch (kWh)',
        buyingPrice: 'Stromkaufspreis (€/kWh)',
        sellingPrice: 'Stromverkaufspreis / Einspeisevergütung (€/kWh)',
        netUpfrontCost: 'Netto-Anfangskosten',
        netUpfrontCostLabel: 'Netto-Anfangskosten',
        annualSavings: 'Jährliche Ersparnis',
        annualSavingsLabel: 'Jährliche Ersparnis',
        paybackPeriod: 'Amortisationszeitraum',
        paybackPeriodLabel: 'Amortisationszeitraum',
        netProfit25: 'Nettogewinn 25 Jahre',
        netProfit25Label: 'Nettogewinn 25 Jahre',
        downloadReport: '📄 PDF-Bericht herunterladen',
        cashFlowChart: '25-jähriger kumulativer Cashflow',
        report: 'Solaranlage-ROI-Bericht',
        generated: 'Generiert',
        investmentSummary: 'Investitionsübersicht',
        financialResults: 'Finanzergebnisse',
        investmentAnalysis: 'Investitionsanalyse',
        breakevenPoint: 'Amortisationspunkt',
        breakevenText: 'Ihre Investition amortisiert sich in etwa',
        years: 'Jahren. Danach erzielen Sie positive Nettorenditen.',
        neverBreakeven: 'Ihre jährlichen Ersparnisse reichen nicht aus, um mit den aktuellen Parametern einen Amortisationspunkt zu erreichen.',
        outlookYears: '25-Jahres-Ausblick',
        outlookText: 'In 25 Jahren wird Ihre Solaranlage',
        inTotalSavings: 'Gesamtersparnis generieren. Nach Abzug der Netto-Anfangskosten von',
        yourNetProfit: ', beträgt Ihr Nettogewinn',
        averageReturn: 'Dies stellt eine durchschnittliche jährliche Rendite von',
        roi: 'und eine Kapitalrendite von',
        roiPeriod: 'über den 25-Jahres-Zeitraum dar.',
        selfConsumption: 'Eigenverbrauch',
        selfConsumptionText: 'Ihre Anlage erzeugt',
        kwhAnnually: 'kWh pro Jahr, mit',
        consumed: 'direkt von Ihrem Haushalt verbraucht, was',
        perYear: 'pro Jahr spart. Der Rest',
        willBeExported: 'wird ins Netz gespeist für',
        grossInstallation: 'Brutto-Installationskosten',
        subsidies: 'Subventionen',
        annualSolarProduction: 'Jährliche Solarproduktion',
        annualHouseholdConsumption: 'Jährlicher Haushaltsverbrauch',
        selfConsumedSolar: 'Eigenverbrauchte Solarenergie',
        exportedSolar: 'Exportierte Solarenergie',
        buyingPriceLabel: 'Kaufpreis',
        sellingPriceLabel: 'Verkaufspreis',
        annualSavingsLabel: 'Jährliche Ersparnis',
        paybackPeriodLabel: 'Amortisationszeitraum',
        netProfit: 'Nettogewinn 25 Jahre',
        never: 'Nie',
        // Footer
        contactInfo: 'Kontaktinformation',
        aboutApp: 'Über dieses Tool',
        aboutText: 'Ein kostenloser Solaranlage-ROI-Rechner, um die finanziellen Vorteile der Installation eines Solarphotovoltaiksystems zu bewerten.',
        disclaimer: 'Haftungsausschluss',
        disclaimerText: 'Dieser Rechner bietet Schätzungen nur zu Informationszwecken. Konsultieren Sie einen Fachmann für eine genaue Projektbewertung.',
        copyright: '© 2026 Solaranlage-ROI-Rechner. Alle Rechte vorbehalten.'
    },
    lb: {
        title: 'Solar PV ROI Kalkulator',
        subtitle: 'Berechent Äre Sonneninvestitioun an visualiséiert Är 25-Joer Cashflow',
        installationCostMode: 'Installatiouns Käscht Modus',
        grossAmount: 'Brutto Betrag (€)',
        capacityUnitRate: 'Kapazitéit × Eenheetsquote',
        subsidiesMode: 'Subventiounen Modus',
        subsidiesAmount: 'Subventioun Betrag (€)',
        subsidiesRate: 'Subventioun Quote (€/kWp)',
        grossCost: 'Brutto Installatiouns Käscht (€)',
        capacity: 'System Kapazitéit (kWp)',
        unitRate: 'Eenheetsquote (€/kWp)',
        annualProduction: 'Geschätzte jährliche Sonnenproduktion (kWh)',
        annualConsumption: 'Jährlecher Haushalt Verbrauch (kWh)',
        buyingPrice: 'Stroum Kaaf Präis (€/kWh)',
        sellingPrice: 'Stroum Verkaf Präis / Auspeisung Vergütung (€/kWh)',
        netUpfrontCost: 'Netto Ufank Käscht',
        netUpfrontCostLabel: 'Netto Ufank Käscht',
        annualSavings: 'Jährlechi Spuerbaarkeet',
        annualSavingsLabel: 'Jährlechi Spuerbaarkeet',
        paybackPeriod: 'Remboursement Période',
        paybackPeriodLabel: 'Remboursement Période',
        netProfit25: 'Netto Gewënn 25 Joer',
        netProfit25Label: 'Netto Gewënn 25 Joer',
        downloadReport: '📄 PDF Bericht erof lueden',
        cashFlowChart: '25-Joer Kumulativ Cashflow',
        report: 'Solar PV ROI Bericht',
        generated: 'Generéiert',
        investmentSummary: 'Investitioun Resumé',
        financialResults: 'Finanzielle Resultater',
        investmentAnalysis: 'Investitioun Analyse',
        breakevenPoint: 'Remboursement Punkt',
        breakevenText: 'Är Investitioun remboursert sech an ongeféier',
        years: 'Joer. Duerno erzielt dir positiv Netto Renditen.',
        neverBreakeven: 'Är jährlechi Spuerbaarkeet ass net genuch fir mat de aktuelle Parameteren ee Remboursement Punkt z\'erreechen.',
        outlookYears: '25-Joer Ausbleck',
        outlookText: 'An 25 Joer wärt Är Sonnen Anlage',
        inTotalSavings: 'Gesamtspuerbaarkeet generéieren. Nom Ofzug vun den Netto Ufank Käscht vu',
        yourNetProfit: ', ass Är Netto Gewënn',
        averageReturn: 'Dëst stellt eng Duerchschnëtt jährlechi Rendite vu',
        roi: 'an eng Kapitalrendite vu',
        roiPeriod: 'iwwer de 25-Joer Zäitraum dar.',
        selfConsumption: 'Eigenverbrauch',
        selfConsumptionText: 'Är Anlage produzéiert',
        kwhAnnually: 'kWh pro Joer, mat',
        consumed: 'direkt vu Ärem Haushalt verbraucht, wat',
        perYear: 'pro Joer spuert. De Rescht',
        willBeExported: 'gëtt an d\'Netz agestéck fir',
        grossInstallation: 'Brutto Installatiouns Käscht',
        subsidies: 'Subventiounen',
        annualSolarProduction: 'Jährlechi Sonnen Produktioun',
        annualHouseholdConsumption: 'Jährlecher Haushalt Verbrauch',
        selfConsumedSolar: 'Eigenverbrauchte Sonnen Energie',
        exportedSolar: 'Exportéiert Sonnen Energie',
        buyingPriceLabel: 'Kaaf Präis',
        sellingPriceLabel: 'Verkaf Präis',
        annualSavingsLabel: 'Jährlechi Spuerbaarkeet',
        paybackPeriodLabel: 'Remboursement Période',
        netProfit: 'Netto Gewënn 25 Joer',
        never: 'Ni',
        // Footer
        contactInfo: 'Kontakt Informatiouen',
        aboutApp: 'Iwwer dëse Kalkulator',
        aboutText: 'En gratis Solar ROI Kalkulator fir der ze hëllefen d\'finanziell Virdeeler vun enger Solaranlage z\'evaluéieren.',
        disclaimer: 'Haftungsausschloss',
        disclaimerText: 'Dëse Kalkulator bitt Schätzungen nëmmen fir Informatiouns Zwecker. Konsultéiert e Professionnel fir eng exakt Projekt Bewäertung.',
        copyright: '© 2026 Solar ROI Kalkulator. All Rechter reservéiert.'
    }
};

function t(key) {
    return translations[currentLanguage][key] || translations['en'][key];
}

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    setupLanguageButtons();
    calculateAndDisplay();
});

// Chart instance variable
let cashFlowChart = null;

// ==================== LANGUAGE SETUP ====================
function setupLanguageButtons() {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            currentLanguage = this.getAttribute('data-lang');
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updatePageLanguage();
        });
    });
}

function updatePageLanguage() {
    // Update header
    document.querySelector('h1').textContent = `☀️ ${t('title')}`;
    document.querySelector('header p').textContent = t('subtitle');
    
    // Update input labels
    document.querySelectorAll('label').forEach(label => {
        const key = label.getAttribute('data-key');
        if (key && translations[currentLanguage][key]) {
            label.textContent = t(key);
        }
    });
    
    // Update button labels
    document.querySelectorAll('button[data-label-key]').forEach(btn => {
        const key = btn.getAttribute('data-label-key');
        if (key && translations[currentLanguage][key]) {
            btn.textContent = t(key);
        }
    });

    // Update download button text
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.textContent = t('downloadReport');
    }

    // Update chart header text
    const chartHeader = document.querySelector('.chart-header h3');
    if (chartHeader) {
        chartHeader.textContent = t('cashFlowChart');
    }

    // Update footer text
    document.querySelectorAll('[data-key]').forEach(elem => {
        if (elem.tagName === 'H4' || (elem.tagName === 'P' && elem.classList.contains('footer-bottom'))) {
            const key = elem.getAttribute('data-key');
            if (key && translations[currentLanguage][key]) {
                elem.textContent = t(key);
            }
        }
    });
    
    // Recalculate to update output labels
    calculateAndDisplay();
}

// ==================== EVENT LISTENERS ====================
function initializeEventListeners() {
    // Installation Cost Mode Toggle
    const costModeButtons = document.querySelectorAll('button[data-mode]');
    costModeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const mode = this.getAttribute('data-mode');
            costModeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Toggle visibility
            const grossInputs = document.getElementById('grossCostInputs');
            const capacityInputs = document.getElementById('capacityCostInputs');
            if (mode === 'gross') {
                grossInputs.style.display = 'block';
                capacityInputs.style.display = 'none';
            } else {
                grossInputs.style.display = 'none';
                capacityInputs.style.display = 'block';
            }
            calculateAndDisplay();
        });
    });

    // Subsidy Mode Toggle
    const subsidyModeButtons = document.querySelectorAll('button[data-subsidy-mode]');
    subsidyModeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const mode = this.getAttribute('data-subsidy-mode');
            subsidyModeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Toggle visibility
            const grossInputs = document.getElementById('subsidyGrossInputs');
            const capacityInputs = document.getElementById('subsidyCapacityInputs');
            if (mode === 'gross') {
                grossInputs.style.display = 'block';
                capacityInputs.style.display = 'none';
            } else {
                grossInputs.style.display = 'none';
                capacityInputs.style.display = 'block';
            }
            calculateAndDisplay();
        });
    });

    // All input fields
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('change', calculateAndDisplay);
        input.addEventListener('input', calculateAndDisplay);
    });

    // Download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadPDFReport);
    }
}

// ==================== CALCULATION LOGIC ====================
function getGrossCost() {
    const activeCostMode = document.querySelector('button[data-mode].active');
    const mode = activeCostMode.getAttribute('data-mode');

    if (mode === 'gross') {
        return parseFloat(document.getElementById('grossCost').value) || 0;
    } else {
        const capacity = parseFloat(document.getElementById('capacity').value) || 0;
        const unitRate = parseFloat(document.getElementById('unitRate').value) || 0;
        return capacity * unitRate;
    }
}

function getSubsidies() {
    const activeSubsidyMode = document.querySelector('button[data-subsidy-mode].active');
    const mode = activeSubsidyMode.getAttribute('data-subsidy-mode');

    if (mode === 'gross') {
        return parseFloat(document.getElementById('subsidyGross').value) || 0;
    } else {
        const capacity = parseFloat(document.getElementById('capacity').value) || 0;
        const subsidyRate = parseFloat(document.getElementById('subsidyRate').value) || 0;
        return capacity * subsidyRate;
    }
}

function calculateROI() {
    // Get inputs
    const grossCost = getGrossCost();
    const subsidies = getSubsidies();
    const annualProduction = parseFloat(document.getElementById('annualProduction').value) || 0;
    const annualConsumption = parseFloat(document.getElementById('annualConsumption').value) || 0;
    const buyingPrice = parseFloat(document.getElementById('buyingPrice').value) || 0;
    const sellingPrice = parseFloat(document.getElementById('sellingPrice').value) || 0;

    // Calculations
    const netUpfrontCost = grossCost - subsidies;
    
    // Self-Consumed Solar: Min(Annual Production, Annual Consumption × 0.35)
    const selfConsumedSolar = Math.min(annualProduction, annualConsumption * 0.35);
    
    // Exported Solar: Max(0, Annual Production - Self-Consumed Solar)
    const exportedSolar = Math.max(0, annualProduction - selfConsumedSolar);
    
    // Annual Savings
    const annualSavings = (selfConsumedSolar * buyingPrice) + (exportedSolar * sellingPrice);
    
    // Payback Period (avoid division by zero)
    const paybackPeriod = annualSavings > 0 ? netUpfrontCost / annualSavings : Infinity;
    
    // 25-Year Net Profit
    const netProfit25 = (annualSavings * 25) - netUpfrontCost;

    return {
        grossCost,
        subsidies,
        netUpfrontCost,
        annualProduction,
        annualConsumption,
        selfConsumedSolar,
        exportedSolar,
        annualSavings,
        paybackPeriod,
        netProfit25,
        buyingPrice,
        sellingPrice
    };
}

// ==================== DISPLAY LOGIC ====================
function calculateAndDisplay() {
    const roi = calculateROI();

    // Update summary cards (values only - labels are in HTML)
    document.getElementById('netUpfrontCost').textContent = `€ ${roi.netUpfrontCost.toLocaleString('en-US', {maximumFractionDigits: 0})}`;
    document.getElementById('annualSavings').textContent = `€ ${roi.annualSavings.toLocaleString('en-US', {maximumFractionDigits: 2})} /year`;
    
    const paybackText = roi.paybackPeriod === Infinity 
        ? t('never')
        : `${roi.paybackPeriod.toFixed(1)} ${t('years')}`;
    document.getElementById('paybackPeriod').textContent = paybackText;
    
    document.getElementById('netProfit25').textContent = `€ ${roi.netProfit25.toLocaleString('en-US', {maximumFractionDigits: 0})}`;

    // Generate and display chart
    generateCashFlowChart(roi);
}

// ==================== CHART GENERATION ====================
function generateCashFlowChart(roi) {
    const ctx = document.getElementById('cashFlowChart').getContext('2d');
    
    // Calculate cumulative cash flow for 25 years
    const years = [];
    const cumulativeCashFlow = [];
    
    for (let year = 0; year <= 25; year++) {
        years.push(year);
        const cumulative = (roi.annualSavings * year) - roi.netUpfrontCost;
        cumulativeCashFlow.push(cumulative);
    }

    // Find breakeven point (where cumulative goes from negative to positive)
    let breakevenYear = null;
    for (let i = 0; i < cumulativeCashFlow.length - 1; i++) {
        if (cumulativeCashFlow[i] < 0 && cumulativeCashFlow[i + 1] >= 0) {
            breakevenYear = i + (Math.abs(cumulativeCashFlow[i]) / (cumulativeCashFlow[i + 1] - cumulativeCashFlow[i]));
            break;
        }
    }

    // Destroy existing chart if it exists
    if (cashFlowChart) {
        cashFlowChart.destroy();
    }

    // Create new chart
    cashFlowChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Cumulative Cash Flow (€)',
                    data: cumulativeCashFlow,
                    borderColor: '#DC143C',
                    backgroundColor: 'rgba(220, 20, 60, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#DC143C',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 7,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: { size: 14, weight: 'bold' },
                        color: '#333',
                        padding: 15,
                    }
                },
                annotation: {}
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Years',
                        font: { size: 14, weight: 'bold' },
                        color: '#333'
                    },
                    ticks: {
                        color: '#666',
                        font: { size: 12 }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Cash Flow (€)',
                        font: { size: 14, weight: 'bold' },
                        color: '#333'
                    },
                    ticks: {
                        color: '#666',
                        font: { size: 12 },
                        callback: function(value) {
                            return '€ ' + value.toLocaleString('en-US', {maximumFractionDigits: 0});
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        },
        plugins: [
            {
                id: 'breakevenLine',
                afterDatasetsDraw(chart) {
                    const { ctx, chartArea: { left, top, width, height }, scales: { x, y } } = chart;
                    
                    // Draw zero line
                    const yZero = y.getPixelForValue(0);
                    ctx.strokeStyle = '#FF6B6B';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath();
                    ctx.moveTo(left, yZero);
                    ctx.lineTo(left + width, yZero);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    // Draw breakeven point if it exists
                    if (breakevenYear !== null) {
                        const xBreakeven = x.getPixelForValue(breakevenYear);
                        const yBreakeven = yZero;
                        
                        // Highlight breakeven point
                        ctx.fillStyle = '#FF6B6B';
                        ctx.beginPath();
                        ctx.arc(xBreakeven, yBreakeven, 8, 0, 2 * Math.PI);
                        ctx.fill();

                        // Add text label
                        ctx.fillStyle = '#FF6B6B';
                        ctx.font = 'bold 12px Arial';
                        ctx.textAlign = 'center';
                        ctx.fillText(`Breakeven: ${breakevenYear.toFixed(1)}y`, xBreakeven, yBreakeven - 20);
                    }
                }
            }
        ]
    });
}

// ==================== PDF DOWNLOAD ====================
async function downloadPDFReport() {
    try {
        const { jsPDF } = window.jspdf;
        const roi = calculateROI();
        
        // Create PDF
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        let yPos = 15;

        // Add logo
        try {
            const logoImg = new Image();
            logoImg.onload = async function() {
                const logoWidth = 35;
                const logoHeight = 35 * (logoImg.height / logoImg.width);
                const logoX = (pageWidth - logoWidth) / 2;
                pdf.addImage(logoImg, 'PNG', logoX, yPos, logoWidth, logoHeight);
                yPos += logoHeight + 8;
                
                // Continue with content after logo is added
                addReportContent(pdf, roi, yPos, pageWidth, pageHeight);
            };
            logoImg.src = 'SolarClip-Lightweight-Solutions_rgb_color.png';
        } catch (e) {
            console.log('Logo error');
            addReportContent(pdf, roi, yPos, pageWidth, pageHeight);
        }

    } catch (error) {
        console.error('PDF error:', error);
        alert('Error generating PDF: ' + error.message);
    }
}

function addReportContent(pdf, roi, startY, pageWidth, pageHeight) {
    let yPos = startY;
    
    // Title
    pdf.setFontSize(20);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(220, 20, 60);
    pdf.text(t('report'), pageWidth / 2, yPos, { align: 'center' });
    yPos += 10;
    
    // Date
    pdf.setFontSize(10);
    pdf.setFont(undefined, 'normal');
    pdf.setTextColor(100, 100, 100);
    const reportDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    pdf.text(`${t('generated')}: ${reportDate}`, pageWidth / 2, yPos, { align: 'center' });
    yPos += 12;
    
    // Summary Section
    pdf.setFontSize(12);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(50, 50, 50);
    pdf.text(t('investmentSummary'), 15, yPos);
    yPos += 8;
    
    // Summary data
    const summaryRows = [
        [t('grossInstallation'), `€ ${roi.grossCost.toLocaleString('en-US', {maximumFractionDigits: 2})}`],
        [t('subsidies'), `€ ${roi.subsidies.toLocaleString('en-US', {maximumFractionDigits: 2})}`],
        [t('netUpfrontCost'), `€ ${roi.netUpfrontCost.toLocaleString('en-US', {maximumFractionDigits: 2})}`],
        [t('annualSolarProduction'), `${roi.annualProduction.toLocaleString('en-US', {maximumFractionDigits: 0})} kWh`],
        [t('annualHouseholdConsumption'), `${roi.annualConsumption.toLocaleString('en-US', {maximumFractionDigits: 0})} kWh`],
        [t('selfConsumedSolar'), `${roi.selfConsumedSolar.toLocaleString('en-US', {maximumFractionDigits: 0})} kWh`],
        [t('exportedSolar'), `${roi.exportedSolar.toLocaleString('en-US', {maximumFractionDigits: 0})} kWh`],
    ];
    
    pdf.setFontSize(9);
    pdf.setFont(undefined, 'normal');
    pdf.setTextColor(50, 50, 50);
    summaryRows.forEach(row => {
        pdf.text(row[0], 20, yPos);
        pdf.text(row[1], 150, yPos, { align: 'right' });
        yPos += 6;
    });
    
    yPos += 5;
    
    // Financial Results Section
    pdf.setFontSize(12);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(50, 50, 50);
    pdf.text(t('financialResults'), 15, yPos);
    yPos += 8;
    
    const resultsRows = [
        [t('buyingPriceLabel'), `€ ${roi.buyingPrice.toLocaleString('en-US', {maximumFractionDigits: 4})} /kWh`],
        [t('sellingPriceLabel'), `€ ${roi.sellingPrice.toLocaleString('en-US', {maximumFractionDigits: 4})} /kWh`],
        [t('annualSavingsLabel'), `€ ${roi.annualSavings.toLocaleString('en-US', {maximumFractionDigits: 2})}`],
        [t('paybackPeriodLabel'), roi.paybackPeriod === Infinity ? t('never') : `${roi.paybackPeriod.toFixed(2)} ${t('years')}`],
        [t('netProfit'), `€ ${roi.netProfit25.toLocaleString('en-US', {maximumFractionDigits: 2})}`],
    ];
    
    pdf.setFontSize(9);
    pdf.setFont(undefined, 'normal');
    resultsRows.forEach(row => {
        pdf.text(row[0], 20, yPos);
        pdf.text(row[1], 150, yPos, { align: 'right' });
        yPos += 6;
    });
    
    yPos += 8;
    
    // Analysis Section
    pdf.setFontSize(12);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(50, 50, 50);
    pdf.text(t('investmentAnalysis'), 15, yPos);
    yPos += 8;
    
    pdf.setFontSize(10);
    pdf.setFont(undefined, 'normal');
    pdf.setTextColor(70, 70, 70);
    
    // Breakeven analysis
    if (roi.paybackPeriod !== Infinity) {
        const breakevenText = `${t('breakevenPoint')}: ${t('breakevenText')} ${roi.paybackPeriod.toFixed(1)} ${t('years')} ${t('years')}`;
        const breakevenLines = pdf.splitTextToSize(breakevenText, pageWidth - 30);
        pdf.text(breakevenLines, 15, yPos);
        yPos += breakevenLines.length * 5 + 3;
    } else {
        const noBreakevenText = `${t('breakevenPoint')}: ${t('neverBreakeven')}`;
        const noBreakevenLines = pdf.splitTextToSize(noBreakevenText, pageWidth - 30);
        pdf.text(noBreakevenLines, 15, yPos);
        yPos += noBreakevenLines.length * 5 + 3;
    }
    
    // 25-year analysis
    const analysisText = `${t('outlookYears')}: ${t('outlookText')} € ${(roi.annualSavings * 25).toLocaleString('en-US', {maximumFractionDigits: 0})} ${t('inTotalSavings')} € ${roi.netUpfrontCost.toLocaleString('en-US', {maximumFractionDigits: 0})}${t('yourNetProfit')} € ${roi.netProfit25.toLocaleString('en-US', {maximumFractionDigits: 0})}. ${t('averageReturn')} € ${(roi.annualSavings).toLocaleString('en-US', {maximumFractionDigits: 2})} ${t('roi')} ${((roi.netProfit25 / roi.netUpfrontCost) * 100).toFixed(1)}% ${t('roiPeriod')}`;
    const analysisLines = pdf.splitTextToSize(analysisText, pageWidth - 30);
    pdf.text(analysisLines, 15, yPos);
    yPos += analysisLines.length * 5 + 3;
    
    // Self-consumption analysis
    const consumptionRate = ((roi.selfConsumedSolar / roi.annualProduction) * 100).toFixed(1);
    const consumptionText = `${t('selfConsumption')}: ${t('selfConsumptionText')} ${roi.annualProduction.toLocaleString('en-US', {maximumFractionDigits: 0})} ${t('kwhAnnually')} ${consumptionRate}% (${roi.selfConsumedSolar.toLocaleString('en-US', {maximumFractionDigits: 0})} kWh) ${t('consumed')} € ${(roi.selfConsumedSolar * roi.buyingPrice).toLocaleString('en-US', {maximumFractionDigits: 2})} ${t('perYear')} ${(100 - consumptionRate).toFixed(1)}% ${t('willBeExported')} € ${(roi.exportedSolar * roi.sellingPrice).toLocaleString('en-US', {maximumFractionDigits: 2})}.`;
    const consumptionLines = pdf.splitTextToSize(consumptionText, pageWidth - 30);
    pdf.text(consumptionLines, 15, yPos);
    
    yPos += consumptionLines.length * 5 + 8;
    
    // Footer Section
    pdf.setDrawColor(220, 20, 60);
    pdf.setLineWidth(0.5);
    pdf.line(15, yPos, pageWidth - 15, yPos);
    yPos += 8;
    
    pdf.setFontSize(11);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(220, 20, 60);
    pdf.text(t('contactInfo'), 15, yPos);
    yPos += 6;
    
    pdf.setFontSize(9);
    pdf.setFont(undefined, 'normal');
    pdf.setTextColor(100, 100, 100);
    pdf.text(`Email: info@solarcalculator.com`, 20, yPos);
    yPos += 5;
    pdf.text(`Phone: +352 12 345 678`, 20, yPos);
    yPos += 8;
    
    pdf.setFontSize(9);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(50, 50, 50);
    const disclaimerLines = pdf.splitTextToSize(`${t('disclaimer')}: ${t('disclaimerText')}`, pageWidth - 30);
    pdf.text(disclaimerLines, 15, yPos);
    
    // Add chart on new page
    pdf.addPage();
    pdf.setFontSize(14);
    pdf.setFont(undefined, 'bold');
    pdf.setTextColor(220, 20, 60);
    pdf.text(t('cashFlowChart'), 15, 15);
    
    // Capture chart
    const chartCanvas = document.getElementById('cashFlowChart');
    html2canvas(chartCanvas, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = pageWidth - 30;
        const imgHeight = (canvas.height / canvas.width) * imgWidth;
        pdf.addImage(imgData, 'PNG', 15, 25, imgWidth, imgHeight);
        
        // Save PDF
        pdf.save(`Solar-ROI-Report-${new Date().toISOString().slice(0, 10)}.pdf`);
    }).catch(err => {
        console.error('Chart capture error:', err);
        pdf.save(`Solar-ROI-Report-${new Date().toISOString().slice(0, 10)}.pdf`);
    });
}
