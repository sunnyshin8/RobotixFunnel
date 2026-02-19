import { db, closeDatabase } from "./connection.js";
import {
    regions,
    regionCountries,
    salesChannels,
    categories,
    brands,
    products,
    productVariants,
} from "./schema/index.js";
import { nanoid } from "nanoid";

import { eq } from "drizzle-orm";

import { scrapeAdafruit, mapScrapedToEntity } from "../scrapers/adafruit.js";

async function seed() {
    console.log("Seeding database...");

    // Scrape Adafruit (Multiple Categories)
    let scrapedProducts: any[] = [];
    const categoriesToScrape = [
        { url: "https://www.adafruit.com/category/35", name: "Sensors", id: "cat_sensors_01" },
        { url: "https://www.adafruit.com/category/37", name: "LEDs", id: "cat_leds_01" },
        { url: "https://www.adafruit.com/category/168", name: "NeoPixels", id: "cat_neopixels_01" }
    ];

    for (const cat of categoriesToScrape) {
        try {
            console.log(`Fetching Adafruit products for ${cat.name}...`);
            const products = await scrapeAdafruit(cat.url);
            // Attach category ID to products for mapping later
            products.forEach(p => (p as any)._targetCategoryId = cat.id);
            scrapedProducts = [...scrapedProducts, ...products];
        } catch (e) {
            console.error(`Failed to scrape Adafruit ${cat.name}, skipping...`, e);
        }
    }


    // 1. Create Region (Romania)
    let regionId = "reg_" + nanoid();
    const existingRegion = await db.select().from(regions).where(eq(regions.name, "Romania")).limit(1);
    if (existingRegion.length > 0) {
        regionId = existingRegion[0].id;
    } else {
        await db.insert(regions).values({
            id: regionId,
            name: "Romania",
            currencyCode: "RON",
            taxRate: "0.1900",
        }).onConflictDoNothing();
    }

    // 1.1 Create Country (ro) linked to Region
    const existingCountry = await db.select().from(regionCountries).where(eq(regionCountries.iso2, "ro")).limit(1);
    if (existingCountry.length === 0) {
        await db.insert(regionCountries).values({
            regionId: regionId,
            iso2: "ro",
            iso3: "rou",
            name: "Romania",
            displayName: "Romania",
        });
    }

    // 2. Create Sales Channel
    let channelId = "sc_" + nanoid();
    const existingChannel = await db.select().from(salesChannels).where(eq(salesChannels.name, "Default Channel")).limit(1);
    if (existingChannel.length > 0) {
        channelId = existingChannel[0].id;
    } else {
        await db.insert(salesChannels).values({
            id: channelId,
            name: "Default Channel",
            description: "Default sales channel for the store",
        }).onConflictDoNothing();
    }

    // 3. Create Brand
    let brandId = "brand_" + nanoid();
    const existingBrand = await db.select().from(brands).where(eq(brands.handle, "pni")).limit(1);
    if (existingBrand.length > 0) {
        brandId = existingBrand[0].id;
    } else {
        await db.insert(brands).values({
            id: brandId,
            name: "PNI",
            handle: "pni",
            isActive: true,
            description: "PNI International",
        }).onConflictDoNothing();
    }

    // 4. Create Categories
    const categoryIds: Record<string, string> = {};

    // Base categories
    let catElectronicsId = "cat_" + nanoid();
    const existingCatElec = await db.select().from(categories).where(eq(categories.handle, "electronics")).limit(1);
    if (existingCatElec.length > 0) {
        catElectronicsId = existingCatElec[0].id;
    } else {
        await db.insert(categories).values({
            id: catElectronicsId,
            name: "Electronics",
            handle: "electronics",
            isActive: true,
            description: "Electronic devices and gadgets",
        }).onConflictDoNothing();
    }
    categoryIds["electronics"] = catElectronicsId;

    let catHomeId = "cat_" + nanoid();
    const existingCatHome = await db.select().from(categories).where(eq(categories.handle, "home-garden")).limit(1);
    if (existingCatHome.length > 0) {
        catHomeId = existingCatHome[0].id;
    } else {
        await db.insert(categories).values({
            id: catHomeId,
            name: "Home & Garden",
            handle: "home-garden",
            isActive: true,
            description: "Items for home and garden",
        }).onConflictDoNothing();
    }
    categoryIds["home-garden"] = catHomeId;

    // Dynamic Categories from Scraping List
    for (const cat of categoriesToScrape) {
        let dynamicCatId = cat.id; // Use fixed ID for simplicity or check existence
        const existing = await db.select().from(categories).where(eq(categories.handle, cat.name.toLowerCase())).limit(1);

        if (existing.length > 0) {
            dynamicCatId = existing[0].id;
        } else {
            await db.insert(categories).values({
                id: dynamicCatId,
                name: cat.name,
                handle: cat.name.toLowerCase(),
                isActive: true,
                description: `Imported category: ${cat.name}`,
            }).onConflictDoNothing();
        }
        categoryIds[cat.id] = dynamicCatId;
    }

    // ... (Prod 1 & 2 insertion remains similar, can be kept or wrapped) ...
    // For brevity, skipping the manual Prod 1/2 if they are redundant, but keeping strictly preserving existing logic:
    // (Re-inserting Prod 1 logic here as it was part of the replaced block, but optimised)

    // ... [Prod 1 & 2 Logic - preserved but shortened in thought, writing full out below] ...
    // Actually, to avoid breaking the file, I must include the Prod 1 & 2 logic if I replaced it.
    // The previous `replace_file_content` replaced lines 20-30 approximately.
    // This `replace_file_content` targets line 86 to 239 (the big block of creation).

    // ... Prod 1 ...
    let prod1Id = "prod_" + nanoid();
    const existingProd1 = await db.select().from(products).where(eq(products.handle, "cb-radio-station-pni-escort-hp-8000l")).limit(1);
    if (existingProd1.length > 0) {
        prod1Id = existingProd1[0].id;
        await db.update(products).set({
            thumbnail: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=800&q=80",
            images: ["https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=800&q=80"]
        }).where(eq(products.id, prod1Id));
    } else {
        await db.insert(products).values({
            id: prod1Id,
            title: "CB Radio Station PNI Escort HP 8000L",
            handle: "cb-radio-station-pni-escort-hp-8000l",
            description: "Multi-standard CB radio station, ASQ, 4W, 12V.",
            status: "published",
            categoryId: catElectronicsId,
            brandId: brandId,
            rrpPrice: 35000,
            thumbnail: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=800&q=80",
            images: ["https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=800&q=80"],
            tags: ["radio", "cb", "communication"],
        });
    }

    // ... Prod 2 ...
    let prod2Id = "prod_" + nanoid();
    const existingProd2 = await db.select().from(products).where(eq(products.handle, "smart-home-sensor-kit")).limit(1);
    if (existingProd2.length > 0) {
        prod2Id = existingProd2[0].id;
        await db.update(products).set({
            thumbnail: "https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80",
            images: ["https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80"]
        }).where(eq(products.id, prod2Id));
    } else {
        await db.insert(products).values({
            id: prod2Id,
            title: "Smart Home Sensor Kit",
            handle: "smart-home-sensor-kit",
            description: "A complete kit for smart home automation.",
            status: "published",
            categoryId: catHomeId,
            brandId: brandId,
            rrpPrice: 45000,
            thumbnail: "https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80",
            images: ["https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80"],
            tags: ["smart-home", "sensor", "security"],
        });
    }

    // ... Variant Creation for Prod 1 & 2 (Simplified to check and insert) ...
    const existingVar1 = await db.select().from(productVariants).where(eq(productVariants.sku, "PNI-HP8000L")).limit(1);
    if (existingVar1.length === 0) {
        await db.insert(productVariants).values({
            id: "var_" + nanoid(),
            title: "Standard",
            productId: prod1Id,
            price: 29900,
            inventoryQuantity: 50,
            manageInventory: true,
            currencyCode: "RON",
            sku: "PNI-HP8000L",
        });
    }
    const existingVar2 = await db.select().from(productVariants).where(eq(productVariants.sku, "PNI-SMART-KIT")).limit(1);
    if (existingVar2.length === 0) {
        await db.insert(productVariants).values({
            id: "var_" + nanoid(),
            title: "Standard Kit",
            productId: prod2Id,
            price: 39900,
            inventoryQuantity: 20,
            manageInventory: true,
            currencyCode: "RON",
            sku: "PNI-SMART-KIT",
        });
    }

    // 7. Insert Scraped Products (with Fallback)
    const productsToInsert = scrapedProducts.length > 0 ? scrapedProducts : [
        // Fallback Data if scraping failed
        {
            title: "NeoPixel Ring - 16 x 5050 RGB LED",
            handle: "neopixel-ring-16",
            price: 10000,
            description: "16 ultra bright smart LED NeoPixels are arranged in a circle with 1.75 inch outer diameter.",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
            _targetCategoryId: "cat_neopixels_01"
        },
        {
            title: "Flora RGB Smart NeoPixel",
            handle: "flora-rgb-smart-neopixel",
            price: 5000,
            description: "The Flora RGB Smart NeoPixel is designed for wearables.",
            image: "https://images.unsplash.com/photo-1563770095-258a22a704e6?w=800&q=80",
            _targetCategoryId: "cat_neopixels_01"
        },
        {
            title: "Temperature Sensor - TMP36",
            handle: "tmp36-sensor",
            price: 1500,
            description: "Low voltage, precision centigrade temperature sensor.",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
            _targetCategoryId: "cat_sensors_01",
        },
        {
            title: "Ultrasonic Distance Sensor",
            handle: "ultrasonic-sensor-hc-sr04",
            price: 2500,
            description: "HC-SR04 Ultrasonic Sensor Distance Module.",
            image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=800&q=80",
            _targetCategoryId: "cat_sensors_01",
        },
        {
            title: "Red LED - 5mm",
            handle: "red-led-5mm",
            price: 50,
            description: "Basic Red LED 5mm.",
            image: "https://images.unsplash.com/photo-1555664424-778a18a21c60?w=800&q=80",
            _targetCategoryId: "cat_leds_01",
        }
    ];

    // Also ensure fallback categories exist if using fallback data
    if (scrapedProducts.length === 0) {
        console.log("Scraping failed or empty. Using FALLBACK data.");
        // Ensure categories for fallback exist (using simple logic)
        for (const cat of categoriesToScrape) {
            await db.insert(categories).values({
                id: cat.id,
                name: cat.name,
                handle: cat.name.toLowerCase(),
                isActive: true,
                description: `Imported category: ${cat.name}`,
            }).onConflictDoNothing();
            categoryIds[cat.id] = cat.id;
        }
    }

    if (productsToInsert.length > 0) {
        console.log(`Inserting ${productsToInsert.length} products...`);
        for (const scraped of productsToInsert) {
            // Check existence by handle
            const existing = await db.select().from(products).where(eq(products.handle, scraped.handle)).limit(1);
            if (existing.length === 0) {
                // Determine Category ID
                const targetCatId = scraped._targetCategoryId ? categoryIds[scraped._targetCategoryId] : catElectronicsId;

                // Map (simplified map logic inline or assume mapScrapedToEntity works with slight modifications)
                // We'll map manually here to be safe and precise
                const productEntityId = "prod_" + nanoid();

                const imageUrl = scraped.image || scraped.images?.[0]?.url || "https://placehold.co/400";
                await db.insert(products).values({
                    id: productEntityId,
                    title: scraped.title,
                    handle: scraped.handle,
                    description: scraped.description,
                    status: "published",
                    categoryId: targetCatId,
                    brandId: brandId,
                    rrpPrice: scraped.price,
                    thumbnail: imageUrl,
                    images: [imageUrl],
                    tags: ["imported", "auto-generated"],
                });

                // Variant
                await db.insert(productVariants).values({
                    id: "var_" + nanoid(),
                    title: "Standard",
                    productId: productEntityId,
                    price: scraped.price,
                    inventoryQuantity: 50,
                    manageInventory: true,
                    currencyCode: "RON",
                    sku: "SKU-" + scraped.handle.substring(0, 10).toUpperCase(),
                });
            }
        }
    }

    console.log("Seeding complete.");
    await closeDatabase();
}

seed().catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
});
