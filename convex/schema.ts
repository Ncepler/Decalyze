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
    updatedAt: v.string(),
  }).index("by_email", ["email"]),

  // ─── REFERENCE DATA ──────────────────────────────────────────────────────────
  clusters: defineTable({
    externalId: v.string(),
    name: v.string(),
    emoji: v.string(),
    description: v.string(),
    instructionalAreaIds: v.array(v.string()),
    events: v.array(v.string()),
  }).index("by_external_id", ["externalId"]),

  instructionalAreas: defineTable({
    externalId: v.string(),
    name: v.string(),
    clusterId: v.string(),
    description: v.string(),
    kpiIds: v.array(v.string()),
  })
    .index("by_external_id", ["externalId"])
    .index("by_cluster_id", ["clusterId"]),

  kpis: defineTable({
    externalId: v.string(),
    statement: v.string(),
    instructionalAreaId: v.string(),
    clusterId: v.string(),
    plainExplanation: v.string(),
    historicalFrequency: v.number(),
    articleIds: v.array(v.string()),
  })
    .index("by_external_id", ["externalId"])
    .index("by_instructional_area", ["instructionalAreaId"])
    .index("by_cluster", ["clusterId"]),

  decaEvents: defineTable({
    externalId: v.string(),
    name: v.string(),
    clusterId: v.string(),
    abbreviation: v.string(),
  }).index("by_external_id", ["externalId"]),

  articles: defineTable({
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
  }).index("by_external_id", ["externalId"]),
});
