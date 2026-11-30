import { existsSync } from "node:fs";
import { defineCollection, reference } from "astro:content";
import type { SchemaContext } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { TAG_SLUGS } from "./data/tags";

// Videos and downloads live in public/ because Astro's pipeline can't process
// them, so nothing else would catch a mistyped path before it became a broken
// player or link.
const publicMediaPath = (extensions: RegExp) =>
	z
		.string()
		.regex(extensions)
		.refine((path) => existsSync(`public${path}`), {
			error: "File not found in public/",
		});

const publicVideoPath = publicMediaPath(/^\/media\/.+\.(mp4|webm)$/);
const publicDownloadPath = publicMediaPath(/^\/media\/.+\.zip$/);

// Third-party work used in a project, in the form CC BY and similar licenses
// ask for: title, author, source and license.
const credit = z.object({
	work: z.string(),
	author: z.string(),
	url: z.url(),
	license: z.string(),
	licenseUrl: z.url(),
	// What was changed or how the work was used, when that isn't obvious.
	note: z.string().optional(),
});

const download = z.object({
	label: z.string(),
	file: publicDownloadPath,
	// Shown next to the label, e.g. "Blender file, CC BY 4.0".
	description: z.string().optional(),
});

const galleryItem = (image: SchemaContext["image"]) =>
	z.union([
		z.object({ image: image(), alt: z.string() }),
		z.object({
			// List the smallest format first; browsers play the first they support.
			video: z.array(publicVideoPath).min(1),
			poster: image(),
			alt: z.string(),
		}),
	]);

const projects = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
	schema: ({ image }) =>
		z
			.object({
				title: z.string(),
				description: z.string(),
				// Cards show the first four, so order tags by importance.
				tags: z.array(z.enum(TAG_SLUGS)).min(1),
				type: z.enum(["solo", "team", "university"]),

				// Status: Planned, if missing
				startedAt: z.coerce.date().optional(),
				// Status: In Progress, if missing, otherwise Finished
				completedAt: z.coerce.date().optional(),

				awards: z.array(reference("awards")).optional(),
				featured: z.boolean().default(false),
				featuredOrder: z.number().optional(),

				repo: z.url().optional(),
				// A YouTube demo also becomes the first gallery slide.
				demo: z.url().optional(),
				paper: z.url().optional(),
				downloads: z.array(download).default([]),
				credits: z.array(credit).default([]),

				cover: image(),
				gallery: z.array(galleryItem(image)).default([]),

				// Every project page shows the role, a one-line summary of it and a
				// Contribution section, so none of them may be left out.
				role: z.string(),
				shortRoleDescription: z.string(),
				contribution: z.string(),
				collaborators: z.array(z.string()).optional(),
			})
			.refine(
				(project) =>
					!project.featured || project.featuredOrder !== undefined,
				{ error: "Featured projects need a featuredOrder" },
			),
});

const awards = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/awards" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// One line on project cards, so it must make sense on its own.
			shortTitle: z.string(),
			event: z.string(),
			issuer: z.string(),
			date: z.coerce.date(),
			// The size of the field the award was won against, e.g. "10 teams, 33 participants".
			field: z.string().optional(),
			cover: image().optional(),
		}),
});

export const collections = {
	projects,
	awards,
};
