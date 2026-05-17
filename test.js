const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });
    
    page.on('pageerror', error => {
        errors.push(error.message);
    });
    
    try {
        await page.goto('file:///workspace/product_08_google_business_profile_fix_it_checklist/sales-page.html', { waitUntil: 'networkidle' });
        
        // Check page title
        const title = await page.title();
        console.log('Page title:', title);
        
        // Check hero section
        const heroHeading = await page.$eval('.hero h1', el => el.textContent);
        console.log('Hero heading found:', heroHeading.substring(0, 50) + '...');
        
        // Check pricing cards
        const pricingCards = await page.$$('.pricing-card');
        console.log('Pricing cards found:', pricingCards.length);
        
        // Check content cards
        const contentCards = await page.$$('.content-card');
        console.log('Content cards found:', contentCards.length);
        
        // Check FAQ items
        const faqItems = await page.$$('.faq-item');
        console.log('FAQ items found:', faqItems.length);
        
        // Test FAQ accordion
        await page.click('.faq-question');
        await page.waitForTimeout(500);
        const isActive = await page.$eval('.faq-item:first-child', el => el.classList.contains('active'));
        console.log('FAQ accordion works:', isActive);
        
        // Check navigation
        const navLinks = await page.$$('.nav-links a');
        console.log('Navigation links found:', navLinks.length);
        
        if (errors.length > 0) {
            console.log('\nConsole errors found:');
            errors.forEach(e => console.log(' -', e));
        } else {
            console.log('\nNo console errors detected');
        }
        
        console.log('\nTest completed successfully!');
    } catch (error) {
        console.error('Test failed:', error.message);
    } finally {
        await browser.close();
    }
})();