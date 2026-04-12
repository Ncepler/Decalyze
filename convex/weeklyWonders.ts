import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getActive = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("weeklyWonders")
      .filter(q => q.eq(q.field("isActive"), true))
      .order("desc")
      .first();
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("weeklyWonders").order("desc").take(50);
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    body: v.string(),
    kpiTopic: v.optional(v.string()),
    publishedDate: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("weeklyWonders", args);
  },
});
