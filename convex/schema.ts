import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ─── AUTH ────────────────────────────────────────────────────────────────────
  users: defineTable({
    firstName: v.string(),
    email: v.string(),
    passwordHash: v.string(),
    state: v.string(),
    yearsInDeca: v.number(),
    howHeardAboutUs: v.string(),
    selectedEventId: v.string(),
    clusterId: v.string(),
    nextCompetitionDate: v.optional(v.string()),
    savedArticleIds: v.array(v.string()),
    readArticleIds: v.array(v.string()),
    subscriptionTier: v.union(v.literal("free"), v.literal("premium")),
    emailNotifications: v.boolean(),
    pushNotifications: v.boolean(),
    profileSetupComplete: v.optional(v.boolean()),
    updatedAt: v.string(),
  }).index("by_email", ["email"]),

  // ─── REFERENCE DATA ──────────────────────────────────────────────────────────
  instructionalAreas: defineTable({
    externalId: v.string(),
    name: v.string(),
    eventId: v.optional(v.string()),
    clusterId: v.string(),
    kpiIds: v.array(v.string()),
  })
    .index("by_external_id", ["externalId"])
    .index("by_event_id", ["eventId"])
    .index("by_cluster_id", ["clusterId"]),

  kpis: defineTable({
    externalId: v.string(),
    statement: v.string(),
    articleIds: v.array(v.string()),
  }).index("by_external_id", ["externalId"]),

  decaEvents: defineTable({
    externalId: v.string(),
    name: v.string(),
    clusterId: v.string(),
    abbreviation: v.string(),
  })
    .index("by_external_id", ["externalId"])
    .index("by_cluster_id", ["clusterId"]),

  articles: defineTable({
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
  }).index("by_external_id", ["externalId"]),

  weeklyWonders: defineTable({
    title: v.string(),
    body: v.string(),
    kpiTopic: v.optional(v.string()),
    publishedDate: v.string(),
    isActive: v.boolean(),
  }),
});
