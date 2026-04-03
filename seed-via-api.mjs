/**
 * Seed analytics data via tRPC API
 * This script generates sample visitor, session, and page view data
 * by calling the tRPC endpoints on your live website
 */

const API_URL = process.env.API_URL || "https://pinkashclub.manus.space";
const API_KEY = "PinkAshClub123";

async function makeRequest(endpoint, data) {
  try {
    const response = await fetch(`${API_URL}/api/trpc/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        json: data,
      }),
    });

    if (!response.ok) {
      console.error(`❌ Error calling ${endpoint}:`, response.statusText);
      return null;
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(`❌ Failed to call ${endpoint}:`, error.message);
    return null;
  }
}

async function seedData() {
  console.log("🌱 Seeding analytics data via API...\n");

  const visitors = [
    {
      sessionId: `session-${Date.now()}-1`,
      visitorId: `visitor-${Date.now()}-1`,
      deviceType: "desktop",
      browser: "Chrome",
      operatingSystem: "Windows",
      country: "United States",
      region: "California",
      city: "San Francisco",
      isBot: false,
    },
    {
      sessionId: `session-${Date.now()}-2`,
      visitorId: `visitor-${Date.now()}-2`,
      deviceType: "mobile",
      browser: "Safari",
      operatingSystem: "iOS",
      country: "United Kingdom",
      region: "England",
      city: "London",
      isBot: false,
    },
    {
      sessionId: `session-${Date.now()}-3`,
      visitorId: `visitor-${Date.now()}-3`,
      deviceType: "tablet",
      browser: "Chrome",
      operatingSystem: "Android",
      country: "Canada",
      region: "Ontario",
      city: "Toronto",
      isBot: false,
    },
    {
      sessionId: `session-${Date.now()}-4`,
      visitorId: `visitor-${Date.now()}-4`,
      deviceType: "desktop",
      browser: "Firefox",
      operatingSystem: "macOS",
      country: "Germany",
      region: "Berlin",
      city: "Berlin",
      isBot: false,
    },
    {
      sessionId: `session-${Date.now()}-5`,
      visitorId: `visitor-${Date.now()}-5`,
      deviceType: "mobile",
      browser: "Chrome",
      operatingSystem: "Android",
      country: "Australia",
      region: "New South Wales",
      city: "Sydney",
      isBot: false,
    },
  ];

  let successCount = 0;

  // Track visitors
  console.log("📍 Tracking visitors...");
  for (const visitor of visitors) {
    const result = await makeRequest("analytics.trackVisitor", visitor);
    if (result) {
      successCount++;
      console.log(`   ✓ Tracked visitor from ${visitor.city}, ${visitor.country}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500)); // Rate limiting
  }

  console.log(`\n✅ Tracked ${successCount} visitors\n`);

  // Start sessions
  console.log("🔄 Starting sessions...");
  let sessionCount = 0;
  for (const visitor of visitors) {
    const result = await makeRequest("analytics.startSession", {
      sessionId: visitor.sessionId,
      visitorId: visitor.visitorId,
    });
    if (result) {
      sessionCount++;
      console.log(`   ✓ Started session for visitor ${visitor.visitorId.slice(0, 20)}...`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log(`\n✅ Started ${sessionCount} sessions\n`);

  // Track page views with scroll depth
  console.log("📄 Tracking page views...");
  const pages = ["/", "/about", "/products", "/contact"];
  const scrollDepths = [25, 50, 75, 100, 0, 10, 40, 60, 80, 90];
  let pageViewCount = 0;

  for (const visitor of visitors) {
    for (let i = 0; i < 3; i++) {
      const page = pages[Math.floor(Math.random() * pages.length)];
      const scrollDepth = scrollDepths[Math.floor(Math.random() * scrollDepths.length)];

      const result = await makeRequest("analytics.trackPageView", {
        sessionId: visitor.sessionId,
        visitorId: visitor.visitorId,
        page,
        title: `Page: ${page}`,
        scrollDepth,
      });

      if (result) {
        pageViewCount++;
        console.log(`   ✓ Tracked page view: ${page} (scroll: ${scrollDepth}%)`);
      }
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  console.log(`\n✅ Tracked ${pageViewCount} page views\n`);

  // End sessions
  console.log("🏁 Ending sessions...");
  let endCount = 0;
  for (const visitor of visitors) {
    const result = await makeRequest("analytics.endSession", {
      sessionId: visitor.sessionId,
      visitorId: visitor.visitorId,
    });
    if (result) {
      endCount++;
      console.log(`   ✓ Ended session`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log(`\n✅ Ended ${endCount} sessions\n`);

  console.log("🎉 Analytics data seeding complete!");
  console.log("\n📊 Summary:");
  console.log(`   - ${successCount} visitors tracked`);
  console.log(`   - ${sessionCount} sessions started`);
  console.log(`   - ${pageViewCount} page views recorded`);
  console.log(`   - ${endCount} sessions ended`);
  console.log("\n💡 Your dashboard should now show live analytics data!");
  console.log(`   Visit: ${API_URL}/admin/analytics`);
  console.log(`   Password: ${API_KEY}`);
}

seedData().catch(console.error);
