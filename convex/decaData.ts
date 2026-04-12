import { query } from "./_generated/server";
import { v } from "convex/values";

export const getEventsByCluster = query({
  args: { clusterId: v.string() },
  handler: async (ctx, { clusterId }) => {
    return await ctx.db
      .query("decaEvents")
      .withIndex("by_cluster_id", q => q.eq("clusterId", clusterId))
      .take(50);
  },
});

export const getAreasByEvent = query({
  args: { eventId: v.string() },
  handler: async (ctx, { eventId }) => {
    const areas = await ctx.db
      .query("instructionalAreas")
      .withIndex("by_event_id", q => q.eq("eventId", eventId))
      .take(50);
    // Filter out any legacy docs that have eventId=undefined
    return areas.filter(a => a.eventId === eventId);
  },
});

export const getKpisByIds = query({
  args: { externalIds: v.array(v.string()) },
  handler: async (ctx, { externalIds }) => {
    const results = [];
    for (const id of externalIds) {
      const kpi = await ctx.db
        .query("kpis")
        .withIndex("by_external_id", q => q.eq("externalId", id))
        .first();
      if (kpi) results.push(kpi);
    }
    return results;
  },
});

export const getArticlesByEvent = query({
  args: { eventId: v.string() },
  handler: async (ctx, { eventId }) => {
    // Articles are filtered client-side for eventId since articles table
    // doesn't have an eventId index. Returns active articles for now.
    return await ctx.db
      .query("articles")
      .filter(q => q.eq(q.field("isActive"), true))
      .take(100);
  },
});

export const getArticlesByIa = query({
  args: { iaExternalId: v.string() },
  handler: async (ctx, { iaExternalId }) => {
    return await ctx.db
      .query("articles")
      .filter(q => q.eq(q.field("isActive"), true))
      .take(100);
  },
});

export const getAllEvents = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("decaEvents").take(100);
  },
});
