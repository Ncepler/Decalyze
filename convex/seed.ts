import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Check whether reference data has already been seeded
export const isSeeded = query({
  args: {},
  handler: async (ctx) => {
    const first = await ctx.db.query("clusters").first();
    return first !== null;
  },
});

export const seedClusters = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        name: v.string(),
        emoji: v.string(),
        description: v.string(),
        instructionalAreaIds: v.array(v.string()),
        events: v.array(v.string()),
      })
    ),
  },
  handler: async (ctx, { items }) => {
    for (const item of items) {
      const exists = await ctx.db
        .query("clusters")
        .withIndex("by_external_id", (q) => q.eq("externalId", item.externalId))
        .first();
      if (!exists) await ctx.db.insert("clusters", item);
    }
  },
});

export const seedInstructionalAreas = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        name: v.string(),
        clusterId: v.string(),
        description: v.string(),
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
        instructionalAreaId: v.string(),
        clusterId: v.string(),
        plainExplanation: v.string(),
        historicalFrequency: v.number(),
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

export const seedArticles = mutation({
  args: {
    items: v.array(
      v.object({
        externalId: v.string(),
        headline: v.string(),
        sourceName: v.string(),
        sourceUrl: v.string(),
        datePublished: v.optional(v.string()),
        dateAddedToDecalyze: v.string(),
        introSummary: v.string(),
        sections: v.array(
          v.object({
            id: v.string(),
            subheading: v.string(),
            body: v.string(),
            kpiId: v.optional(v.string()),
          })
        ),
        kpiIds: v.array(v.string()),
        instructionalAreaIds: v.array(v.string()),
        clusterIds: v.array(v.string()),
        highlights: v.array(
          v.object({
            id: v.string(),
            text: v.string(),
            kpiId: v.string(),
            note: v.optional(v.string()),
          })
        ),
        practicePrompt: v.string(),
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
