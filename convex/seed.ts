import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Check whether reference data has already been seeded
export const isSeeded = query({
  args: {},
  handler: async (ctx) => {
    const first = await ctx.db.query("decaEvents").first();
    return first !== null;
  },
});

export const seedDecaEvents = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        name: v.string(),
        clusterId: v.string(),
        abbreviation: v.string(),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      const exists = await ctx.db
        .query("decaEvents")
        .withIndex("by_external_id", (q) => q.eq("externalId", item.externalId))
        .first();
      if (!exists) await ctx.db.insert("decaEvents", item);
    }
  },
});

export const seedInstructionalAreas = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        name: v.string(),
        eventId: v.string(),
        clusterId: v.string(),
        kpiIds: v.array(v.string()),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      const exists = await ctx.db
        .query("instructionalAreas")
        .withIndex("by_external_id", (q) => q.eq("externalId", item.externalId))
        .first();
      if (!exists) await ctx.db.insert("instructionalAreas", item);
    }
  },
});

export const seedKpis = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        statement: v.string(),
        articleIds: v.array(v.string()),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      const exists = await ctx.db
        .query("kpis")
        .withIndex("by_external_id", (q) => q.eq("externalId", item.externalId))
        .first();
      if (!exists) await ctx.db.insert("kpis", item);
    }
  },
});

export const seedArticles = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        headline: v.string(),
        sourceName: v.string(),
        sourceUrl: v.string(),
        summary: v.string(),
        datePublished: v.optional(v.string()),
        dateAddedToDecalyze: v.string(),
        eventIds: v.array(v.string()),
        instructionalAreaIds: v.array(v.string()),
        kpiIds: v.array(v.string()),
        isActive: v.boolean(),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      const exists = await ctx.db
        .query("articles")
        .withIndex("by_external_id", (q) => q.eq("externalId", item.externalId))
        .first();
      if (!exists) await ctx.db.insert("articles", item);
    }
  },
});

export const seedWeeklyWonders = mutation({
  args: {
    items: v.array(
      v.object({
        title: v.string(),
        body: v.string(),
        kpiTopic: v.optional(v.string()),
        publishedDate: v.string(),
        isActive: v.boolean(),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      await ctx.db.insert("weeklyWonders", item);
    }
  },
});
