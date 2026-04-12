import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const signup = mutation({
  args: {
    firstName: v.string(),
    email: v.string(),
    password: v.string(),
    selectedEventId: v.string(),
    clusterId: v.string(),
    state: v.string(),
    yearsInDeca: v.number(),
    howHeardAboutUs: v.string(),
    nextCompetitionDate: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    if (existing) {
      return { success: false as const, error: "An account with this email already exists." };
    }
    const passwordHash = await hashPassword(args.password);
    const userId = await ctx.db.insert("users", {
      firstName: args.firstName,
      email: args.email,
      passwordHash,
      state: args.state,
      yearsInDeca: args.yearsInDeca,
      howHeardAboutUs: args.howHeardAboutUs,
      selectedEventId: args.selectedEventId,
      clusterId: args.clusterId,
      nextCompetitionDate: args.nextCompetitionDate,
      savedArticleIds: [],
      readArticleIds: [],
      subscriptionTier: "free",
      emailNotifications: true,
      pushNotifications: false,
      profileSetupComplete: true,
      updatedAt: new Date().toISOString(),
    });
    return { success: true as const, userId };
  },
});

export const login = mutation({
  args: { email: v.string(), password: v.string() },
  handler: async (ctx, { email, password }) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();
    if (!user) {
      return { success: false as const, error: "Invalid email or password." };
    }
    const hash = await hashPassword(password);
    if (hash !== user.passwordHash) {
      return { success: false as const, error: "Invalid email or password." };
    }
    return { success: true as const, userId: user._id };
  },
});

// Returns user without passwordHash — safe to send to client
export const getById = query({
  args: { id: v.id("users") },
  handler: async (ctx, { id }) => {
    const user = await ctx.db.get(id);
    if (!user) return null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, _creationTime, ...rest } = user;
    return {
      ...rest,
      id: user._id as string,
      createdAt: new Date(_creationTime).toISOString(),
      profileSetupComplete: user.profileSetupComplete ?? true,
    };
  },
});

export const updateUser = mutation({
  args: {
    id: v.id("users"),
    firstName: v.optional(v.string()),
    email: v.optional(v.string()),
    state: v.optional(v.string()),
    yearsInDeca: v.optional(v.number()),
    selectedEventId: v.optional(v.string()),
    clusterId: v.optional(v.string()),
    nextCompetitionDate: v.optional(v.string()),
    emailNotifications: v.optional(v.boolean()),
    pushNotifications: v.optional(v.boolean()),
    profileSetupComplete: v.optional(v.boolean()),
  },
  handler: async (ctx, { id, ...updates }) => {
    const user = await ctx.db.get(id);
    if (!user) throw new Error("User not found");
    // Strip undefined fields so patch doesn't overwrite with undefined
    const patch = Object.fromEntries(
      Object.entries({ ...updates, updatedAt: new Date().toISOString() }).filter(
        ([, v]) => v !== undefined
      )
    );
    await ctx.db.patch(id, patch);
  },
});

export const saveArticle = mutation({
  args: { id: v.id("users"), articleId: v.string() },
  handler: async (ctx, { id, articleId }) => {
    const user = await ctx.db.get(id);
    if (!user || user.savedArticleIds.includes(articleId)) return;
    await ctx.db.patch(id, {
      savedArticleIds: [...user.savedArticleIds, articleId],
      updatedAt: new Date().toISOString(),
    });
  },
});

export const unsaveArticle = mutation({
  args: { id: v.id("users"), articleId: v.string() },
  handler: async (ctx, { id, articleId }) => {
    const user = await ctx.db.get(id);
    if (!user) return;
    await ctx.db.patch(id, {
      savedArticleIds: user.savedArticleIds.filter((a) => a !== articleId),
      updatedAt: new Date().toISOString(),
    });
  },
});

export const markArticleRead = mutation({
  args: { id: v.id("users"), articleId: v.string() },
  handler: async (ctx, { id, articleId }) => {
    const user = await ctx.db.get(id);
    if (!user || user.readArticleIds.includes(articleId)) return;
    await ctx.db.patch(id, {
      readArticleIds: [...user.readArticleIds, articleId],
      updatedAt: new Date().toISOString(),
    });
  },
});
