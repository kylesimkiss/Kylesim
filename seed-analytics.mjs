import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  connectionLimit: 5,
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "pink_ash_club",
  waitForConnections: true,
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 0,
});

async function seedAnalyticsData() {
  const connection = await pool.getConnection();

  try {
    console.log("🌱 Seeding analytics data...");

    // Sample visitor data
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
        isBot: 0,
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
        isBot: 0,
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
        isBot: 0,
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
        isBot: 0,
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
        isBot: 0,
      },
    ];

    // Insert visitors
    for (const visitor of visitors) {
      await connection.execute(
        `INSERT INTO analytics_visitors 
        (sessionId, visitorId, deviceType, browser, operatingSystem, country, region, city, isBot, firstVisitAt, lastVisitAt, totalSessions)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), 1)`,
        [
          visitor.sessionId,
          visitor.visitorId,
          visitor.deviceType,
          visitor.browser,
          visitor.operatingSystem,
          visitor.country,
          visitor.region,
          visitor.city,
          visitor.isBot,
        ]
      );
    }

    console.log("✅ Inserted 5 sample visitors");

    // Insert sessions
    for (let i = 0; i < visitors.length; i++) {
      await connection.execute(
        `INSERT INTO analytics_sessions 
        (sessionId, visitorId, startTime, endTime, pageViews, bounced, duration, entryPage, exitPage, source, referrer)
        VALUES (?, ?, NOW(), DATE_ADD(NOW(), INTERVAL 5 MINUTE), ?, ?, ?, ?, ?, ?, ?)`,
        [
          visitors[i].sessionId,
          visitors[i].visitorId,
          Math.floor(Math.random() * 5) + 1,
          Math.random() > 0.7 ? 1 : 0,
          Math.floor(Math.random() * 600) + 60,
          "/",
          "/",
          i % 2 === 0 ? "direct" : "organic",
          i % 3 === 0 ? "google.com" : null,
        ]
      );
    }

    console.log("✅ Inserted 5 sample sessions");

    // Insert page views with scroll depth
    const pages = ["/", "/about", "/products", "/contact"];
    const scrollDepths = [25, 50, 75, 100, 0, 10, 40, 60, 80, 90];

    for (let i = 0; i < visitors.length; i++) {
      for (let j = 0; j < 3; j++) {
        const page = pages[Math.floor(Math.random() * pages.length)];
        const scrollDepth = scrollDepths[Math.floor(Math.random() * scrollDepths.length)];

        await connection.execute(
          `INSERT INTO analytics_page_views 
          (sessionId, visitorId, page, title, duration, scrollDepth)
          VALUES (?, ?, ?, ?, ?, ?)`,
          [
            visitors[i].sessionId,
            visitors[i].visitorId,
            page,
            `Page: ${page}`,
            Math.floor(Math.random() * 300) + 30,
            scrollDepth,
          ]
        );
      }
    }

    console.log("✅ Inserted 15 sample page views with scroll depth");

    // Insert events
    const eventNames = ["email_signup", "button_click", "form_submit"];

    for (let i = 0; i < visitors.length; i++) {
      if (Math.random() > 0.5) {
        const eventName = eventNames[Math.floor(Math.random() * eventNames.length)];
        await connection.execute(
          `INSERT INTO analytics_events 
          (sessionId, visitorId, eventName, eventValue)
          VALUES (?, ?, ?, ?)`,
          [
            visitors[i].sessionId,
            visitors[i].visitorId,
            eventName,
            JSON.stringify({ timestamp: new Date().toISOString() }),
          ]
        );
      }
    }

    console.log("✅ Inserted 3 sample events");

    console.log("\n🎉 Analytics data seeded successfully!");
    console.log("📊 You now have:");
    console.log("   - 5 visitors from different countries");
    console.log("   - 5 sessions with varying duration and bounce rates");
    console.log("   - 15 page views with scroll depth tracking");
    console.log("   - 3 conversion events");
  } catch (error) {
    console.error("❌ Error seeding data:", error);
  } finally {
    await connection.release();
    await pool.end();
  }
}

seedAnalyticsData();
