// Sample data for trends
const cryptoTrends = [
    { name: "Bitcoin ETF Approval", description: "Recent approval of Bitcoin ETFs has increased institutional adoption." },
    { name: "Ethereum 2.0 Upgrade", description: "The transition to proof-of-stake has significantly reduced energy consumption." },
    { name: "DeFi Protocols", description: "Decentralized finance protocols continue to grow with new innovations." }
];

const aiTrends = [
    { name: "Large Language Models", description: "LLMs are becoming more capable and accessible to developers." },
    { name: "AI in Healthcare", description: "AI applications in diagnostics and drug discovery are showing promising results." },
    { name: "Autonomous Systems", description: "Progress in autonomous vehicles and robotics is accelerating." }
];

const degenTrends = [
    { name: "NFT Market Shifts", description: "The NFT market is evolving with new use cases beyond art." },
    { name: "GameFi Growth", description: "GameFi projects are gaining traction with integrated play-to-earn mechanics." },
    { name: "Web3 Social Platforms", description: "Decentralized social networks are gaining user adoption." }
];

// Function to display trends
function displayTrends(trends, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    trends.forEach(trend => {
        const trendElement = document.createElement('div');
        trendElement.className = 'trend-item';
        trendElement.innerHTML = `
            <h3>${trend.name}</h3>
            <p>${trend.description}</p>
        `;
        container.appendChild(trendElement);
    });
}

// DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
    displayTrends(cryptoTrends, 'crypto-data');
    displayTrends(aiTrends, 'ai-data');
    displayTrends(degenTrends, 'degen-data');
});