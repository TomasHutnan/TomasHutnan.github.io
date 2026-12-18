/** Public services are on the internet behind Caddy; the rest only on my tailnet. */
export type Access = "public" | "tailscale";

export interface Service {
	id: string;
	name: string;
	/** What it is, in a few words. */
	role: string;
	/** What it does for me. */
	description: string;
	access: Access;
	/** Subdomain of hutnan.dev, for public services. */
	subdomain?: string;
	/** Shown instead of a link when the address has no page a visitor could open. */
	linkNote?: string;
	/** Id of my own project's page, for services I built. */
	project?: string;
	/** The tool's own website, for services I didn't build. */
	website?: string;
}

/** Where a service links to: my project page, or the tool's website. */
export function getServiceHref(service: Service) {
	return service.project ? `/projects/${service.project}/` : service.website;
}

/** Things under hutnan.dev that don't run on the server. */
export interface ExternalService {
	name: string;
	role: string;
	address: string;
	href?: string;
	host: string;
}

export const homelabIntro =
	"Services I run on one small Hetzner VPS in the EU, because where my data lives matters to me. Each is a Docker Compose stack, described in Git, behind one Caddy proxy.";

export const services: Service[] = [
	{
		id: "authelia",
		website: "https://www.authelia.com/",
		name: "Authelia",
		role: "Single sign-on",
		description:
			"One login with passkeys for my private apps. Two factors for my account; friends get strong passwords and only the apps I share.",
		access: "public",
		subdomain: "auth",
	},
	{
		id: "deckpress",
		name: "DeckPress",
		role: "Card game studio",
		description:
			"My card game design studio: cards from a spreadsheet, print-ready PDFs out. Shared with friends I let in.",
		access: "public",
		subdomain: "deckpress",
		linkNote: "private",
		project: "deckpress",
	},
	{
		id: "fakt",
		name: "Fakt?",
		role: "Party quiz game",
		description:
			"My Slovak party quiz: everyone plays on their phone, with a TV as the big screen.",
		access: "public",
		subdomain: "fakt",
		project: "fakt",
	},
	{
		id: "forgejo",
		website: "https://forgejo.org/",
		name: "Forgejo",
		role: "Git hosting",
		description:
			"Holds my Obsidian vault: plain text with full history, in Git but not on a public host.",
		access: "public",
		subdomain: "git",
	},
	{
		id: "live",
		name: "Live",
		role: "Live presentations",
		description:
			"Teaching from reveal.js decks: students follow on their own screens and ask questions while I draw on the slides.",
		access: "public",
		subdomain: "live",
		project: "live",
	},
	{
		id: "seafile",
		website: "https://www.seafile.com/",
		name: "Seafile",
		role: "Files and drive",
		description:
			"My Google Drive replacement for school files, large binaries and shared sheets. Nextcloud was more than I needed.",
		access: "public",
		subdomain: "drive",
	},
	{
		id: "searxng",
		website: "https://docs.searxng.org/",
		name: "SearXNG",
		role: "Metasearch engine",
		description:
			"Default search on my devices: many engines, no tracking or ads. It needs a key only my devices have.",
		access: "public",
		subdomain: "search",
		linkNote: "private",
	},
	{
		id: "vaultwarden",
		website: "https://github.com/dani-garcia/vaultwarden",
		name: "Vaultwarden",
		role: "Passwords",
		description:
			"My passwords, encrypted on my devices by the Bitwarden apps; the server only stores ciphertext.",
		access: "public",
		subdomain: "vault",
	},
	{
		id: "xandikos",
		website: "https://www.xandikos.org/",
		name: "Xandikos",
		role: "Contacts and calendar sync",
		description:
			"CardDAV and CalDAV for one person, synced to Thunderbird and my phone.",
		access: "public",
		subdomain: "dav",
		linkNote: "sync only",
	},
	{
		id: "paperless",
		website: "https://github.com/paperless-ngx/paperless-ngx",
		name: "Paperless-ngx",
		role: "Document archive",
		description:
			"Every important document, OCR'd locally so it's searchable.",
		access: "tailscale",
	},
	{
		id: "goaccess",
		website: "https://goaccess.io/",
		name: "GoAccess",
		role: "Traffic statistics",
		description:
			"Visits per site from Caddy's logs, behind my login. No tracking scripts on any page.",
		access: "public",
		subdomain: "stats",
		linkNote: "private",
	},
];

export const externalServices: ExternalService[] = [
	{
		name: "This site",
		role: "Portfolio",
		address: "hutnan.dev",
		href: "https://hutnan.dev",
		host: "GitHub Pages",
	},
	{
		name: "Drill",
		role: "Practice tests",
		address: "drill.hutnan.dev",
		href: "https://drill.hutnan.dev",
		host: "GitHub Pages",
	},
	{
		name: "Domain and backups",
		role: "Registrar and storage",
		address: "R2 object storage",
		host: "Cloudflare",
	},
	{
		name: "Mail",
		role: "Email",
		address: "tomas@hutnan.dev",
		href: "mailto:tomas@hutnan.dev",
		host: "Purelymail",
	},
];

export function getServiceUrl(service: Service) {
	return service.subdomain
		? `https://${service.subdomain}.hutnan.dev`
		: undefined;
}

/** How the pieces fit together, shown under the diagram. */
export const homelabPractices = [
	{
		title: "Lean on purpose",
		text: "The lightest tool for each job and a memory limit on every container: a small attack surface on a budget VPS.",
	},
	{
		title: "The whole server in Git",
		text: "Every stack and config file lives in one repository. Secrets are committed only encrypted, with SOPS and age.",
	},
	{
		title: "Deploys the server pulls",
		text: "A script on my laptop has the server pull and start a stack over SSH, then waits until it's healthy. No CI job can reach the server.",
	},
	{
		title: "One proxy, separate networks",
		text: "Caddy serves every subdomain over HTTPS. Each app shares a network only with Caddy, so one compromised app can't reach the others.",
	},
	{
		title: "Updates reviewed, never automatic",
		text: "Images are pinned. Renovate proposes updates; major ones also get a Gemini code review. Nothing changes until I merge and deploy.",
	},
	{
		title: "Backups and checks",
		text: "Nightly consistent database copies, then restic to Cloudflare R2. A daily check messages my phone if anything is down, full or failing.",
	},
];
