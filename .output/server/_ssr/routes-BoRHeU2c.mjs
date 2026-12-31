import { n as __toESM } from "../_runtime.mjs";
import { i as performance_default } from "../_libs/h3-v2+rou3+srvx+unenv.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime, r as Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { S as Check, _ as FileSpreadsheet, a as Upload, b as ChevronUp, c as Sparkles, d as Pencil, f as Pause, g as Images, h as LoaderCircle, i as Volume2, l as RotateCcw, m as Maximize2, n as WandSparkles, o as TriangleAlert, p as Music4, r as VolumeX, s as Trash2, t as X, u as Play, v as Download, x as ChevronDown, y as CircleAlert } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/radix-ui__react-slider.mjs";
import { n as Root, t as Indicator } from "../_libs/radix-ui__react-progress.mjs";
import { t as Root$1 } from "../_libs/radix-ui__react-label.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { a as MediaStreamAudioTrackSource, c as getFirstEncodableVideoCodec, i as CanvasSource, n as Mp4OutputFormat, o as BufferTarget, r as WebMOutputFormat, s as getFirstEncodableAudioCodec, t as Output } from "../_libs/mediabunny.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BoRHeU2c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			fun: "rounded-2xl bg-[image:var(--gradient-fun)] text-white font-extrabold shadow-[var(--shadow-pop)] transition-transform hover:-translate-y-0.5 active:translate-y-0",
			hero: "rounded-3xl bg-[image:var(--gradient-hero)] text-white font-extrabold tracking-wide shadow-[var(--shadow-pop)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]",
			preset: "rounded-2xl border-2 border-border bg-secondary text-secondary-foreground font-bold justify-start transition-transform hover:-translate-y-0.5 hover:border-primary"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
var Progress = import_react.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Indicator, {
		className: "h-full w-full flex-1 bg-primary transition-all",
		style: { transform: `translateX(-${100 - (value || 0)}%)` }
	})
}));
Progress.displayName = Root.displayName;
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root$1, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
/**
* Kid-friendly animated scene backgrounds, premium edition.
* Every scene is procedurally painted on canvas so it works identically in the
* live preview and in the 1080p video export. All motion is a pure function of
* `t`, so exports are deterministic.
*/
var TAU$5 = Math.PI * 2;
/** Stable pseudo-random number in [0, 1) for a given index. */
function rand(i) {
	const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
	return v - Math.floor(v);
}
/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
function shade$2(hex, amt) {
	const n = parseInt(hex.slice(1), 16);
	const target = amt > 0 ? 255 : 0;
	const k = Math.abs(amt);
	const mix = (c) => Math.round(c + (target - c) * k);
	return `rgb(${mix(n >> 16 & 255)},${mix(n >> 8 & 255)},${mix(n & 255)})`;
}
function vGrad(ctx, y0, y1, c0, c1) {
	const g = ctx.createLinearGradient(0, y0, 0, y1);
	g.addColorStop(0, c0);
	g.addColorStop(1, c1);
	return g;
}
/** Glossy sphere shading for any #rrggbb colour. */
function orb(ctx, x, y, r, color) {
	const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r * 1.15);
	g.addColorStop(0, shade$2(color, .45));
	g.addColorStop(.5, color);
	g.addColorStop(1, shade$2(color, -.25));
	return g;
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
	ctx.fillStyle = fill;
	ctx.beginPath();
	ctx.ellipse(x, y, rx, ry, rot, 0, TAU$5);
	ctx.fill();
}
function poly(ctx, pts, fill) {
	ctx.fillStyle = fill;
	ctx.beginPath();
	pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
	ctx.closePath();
	ctx.fill();
}
function sky(ctx, w, h, stops) {
	const g = ctx.createLinearGradient(0, 0, 0, h);
	stops.forEach(([p, c]) => g.addColorStop(p, c));
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
}
/** Soft radial light. `color` must be an rgba() string; it fades to its own hue. */
function glow(ctx, x, y, r, color) {
	const clear = color.replace(/[\d.]+\)$/, "0)");
	const g = ctx.createRadialGradient(x, y, 0, x, y, r);
	g.addColorStop(0, color);
	g.addColorStop(1, clear);
	ellipse(ctx, x, y, r, r, g);
}
function ground(ctx, w, h, top, bottom, y = .78) {
	const floorY = h * y;
	const edge = () => {
		ctx.moveTo(0, floorY + h * .03);
		ctx.quadraticCurveTo(w * .5, floorY - h * .03, w, floorY + h * .03);
	};
	ctx.fillStyle = vGrad(ctx, floorY, h, top, bottom);
	ctx.beginPath();
	edge();
	ctx.lineTo(w, h);
	ctx.lineTo(0, h);
	ctx.closePath();
	ctx.fill();
	ctx.strokeStyle = "rgba(255,255,255,0.45)";
	ctx.lineWidth = h * .004;
	ctx.beginPath();
	edge();
	ctx.stroke();
	for (let i = 0; i < 90; i++) {
		const depth = rand(i + 40);
		const py = floorY + h * .035 + depth * (h - floorY - h * .035);
		const r = h * (.002 + depth * .004);
		ellipse(ctx, rand(i) * w, py, r * 2.2, r * .7, i % 2 ? "rgba(255,255,255,0.22)" : "rgba(30,50,40,0.12)");
	}
}
function star(ctx, x, y, r, color) {
	ctx.fillStyle = color;
	ctx.beginPath();
	for (let i = 0; i < 10; i++) {
		const rad = i % 2 === 0 ? r : r * .45;
		const a = i / 10 * TAU$5 - Math.PI / 2;
		ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
	}
	ctx.closePath();
	ctx.fill();
}
function twinkles(ctx, w, h, t, n = 22, span = .7) {
	for (let i = 0; i < n * 3; i++) {
		const a = .25 + .35 * Math.sin(t * 2 + i);
		ellipse(ctx, rand(i + 500) * w, rand(i + 900) * h * span, h * .0014, h * .0014, `rgba(255,255,255,${Math.max(.1, a)})`);
	}
	for (let i = 0; i < n; i++) {
		const x = rand(i) * w;
		const y = rand(i + 100) * h * span;
		const tw = .5 + .5 * Math.sin(t * 1.6 + i);
		if (i % 4 === 0) glow(ctx, x, y, h * .03, `rgba(200,215,255,${.15 + tw * .2})`);
		star(ctx, x, y, h * .006 * (.7 + tw * .7), `rgba(255,255,255,${.4 + tw * .55})`);
	}
}
/** Volumetric cloud: one unified silhouette, so translucent fills have no seams. */
function puff(ctx, cx, cy, s, fill) {
	const parts = [
		[
			0,
			0,
			1
		],
		[
			-.7,
			.15,
			.72
		],
		[
			.75,
			.18,
			.66
		],
		[
			-.3,
			-.3,
			.6
		],
		[
			.35,
			-.32,
			.62
		]
	];
	ctx.save();
	ctx.beginPath();
	parts.forEach(([dx, dy, r]) => {
		const x = cx + dx * s;
		const y = cy + dy * s;
		ctx.moveTo(x + r * s, y);
		ctx.arc(x, y, r * s, 0, TAU$5);
	});
	ctx.fillStyle = fill;
	ctx.fill();
	ctx.clip();
	ctx.fillStyle = vGrad(ctx, cy - s * .2, cy + s, "rgba(120,140,220,0)", "rgba(120,140,220,0.22)");
	ctx.fillRect(cx - s * 2, cy - s, s * 4, s * 2.2);
	glow(ctx, cx - s * .3, cy - s * .6, s, "rgba(255,255,255,0.3)");
	ctx.restore();
}
function clouds(ctx, w, h, t, fill = "rgba(255,255,255,0.8)", n = 4) {
	for (let i = 0; i < n; i++) {
		const speed = .005 + i * .0018;
		puff(ctx, (.12 + i * .26 + t * speed) % 1.4 * w - w * .2, h * (.09 + i % 3 * .085), h * (.04 + i % 2 * .018), fill);
	}
}
function tree(ctx, x, baseY, s, leaf, dark, sway) {
	ctx.save();
	ctx.translate(x, baseY);
	ellipse(ctx, 0, 0, s * .38, s * .055, "rgba(20,50,35,0.22)");
	ctx.rotate(sway);
	poly(ctx, [
		[-s * .09, 0],
		[-s * .05, -s * .6],
		[s * .05, -s * .6],
		[s * .09, 0]
	], "#8a5a3b");
	poly(ctx, [
		[0, 0],
		[0, -s * .6],
		[s * .05, -s * .6],
		[s * .09, 0]
	], "#6f442c");
	const blob = (dx, dy, r, c) => ellipse(ctx, dx * s, -s * .55 + dy * s, r * s, r * s, orb(ctx, dx * s, -s * .55 + dy * s, r * s, c));
	blob(0, -.18, .34, dark);
	blob(-.26, -.02, .26, leaf);
	blob(.26, -.04, .27, leaf);
	blob(.02, -.34, .26, leaf);
	ctx.restore();
}
function flower(ctx, x, y, s, color, sway) {
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(sway);
	ctx.strokeStyle = "#2f8f55";
	ctx.lineWidth = s * .14;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.quadraticCurveTo(s * .15, -s * .55, 0, -s * 1.1);
	ctx.stroke();
	ellipse(ctx, s * .28, -s * .45, s * .3, s * .12, "#4cbb7d", -.6);
	for (let i = 0; i < 6; i++) {
		const a = i / 6 * TAU$5;
		const px = Math.cos(a) * s * .38;
		const py = -s * 1.1 + Math.sin(a) * s * .38;
		ellipse(ctx, px, py, s * .34, s * .24, orb(ctx, px, py, s * .34, color), a);
	}
	ellipse(ctx, 0, -s * 1.1, s * .24, s * .24, orb(ctx, 0, -s * 1.1, s * .24, "#ffc83d"));
	ctx.restore();
}
function butterflies(ctx, w, h, t, n = 4) {
	const colors = [
		"#ff8fab",
		"#ffd166",
		"#7aa2ff",
		"#4dd4ac"
	];
	for (let i = 0; i < n; i++) {
		const x = (.1 + i * .24 + t * (.02 + i * .005)) % 1.2 * w - w * .1;
		const y = h * (.3 + .12 * Math.sin(t * 1.4 + i * 2)) + h * (i % 2) * .12;
		const flap = .3 + .7 * Math.abs(Math.sin(t * 7 + i));
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(Math.sin(t + i) * .25);
		for (const side of [-1, 1]) {
			const c = colors[i % 4];
			ellipse(ctx, side * h * .013 * flap, -h * .005, h * .015 * flap, h * .015, orb(ctx, side * h * .01, -h * .005, h * .016, c), side * .5);
			ellipse(ctx, side * h * .009 * flap, h * .01, h * .009 * flap, h * .009, shade$2(c, -.12), -side * .4);
		}
		ellipse(ctx, 0, 0, h * .0028, h * .015, "#3a2a55");
		ctx.restore();
	}
}
function bubbles(ctx, w, h, t, n = 18) {
	for (let i = 0; i < n; i++) {
		const drift = (t * (.03 + i % 4 * .01) + i * .11) % 1.2 - .1;
		const r = h * (.007 + i % 3 * .006);
		const x = i * 83 % 100 / 100 * w + Math.sin(t + i) * w * .012;
		const y = (1 - drift) * h;
		ellipse(ctx, x, y, r, r, "rgba(210,245,255,0.14)");
		ctx.strokeStyle = "rgba(255,255,255,0.6)";
		ctx.lineWidth = r * .16;
		ctx.stroke();
		ellipse(ctx, x - r * .38, y - r * .38, r * .24, r * .15, "rgba(255,255,255,0.95)", -.7);
	}
}
function fish(ctx, w, h, t, n = 5) {
	const colors = [
		"#ff9f1c",
		"#ffd166",
		"#ff6fb5",
		"#4dd4ac",
		"#b9a6ff"
	];
	for (let i = 0; i < n; i++) {
		const dir = i % 2 === 0 ? 1 : -1;
		const p = (t * (.03 + i * .008) + i * .19) % 1.2;
		const x = dir > 0 ? p * w * 1.1 - w * .08 : w * 1.08 - p * w * 1.1;
		const y = h * (.2 + i * .17 % .6) + Math.sin(t * 2 + i) * h * .02;
		const s = h * (.026 + i % 3 * .008);
		const c = colors[i % colors.length];
		const wag = Math.sin(t * 6 + i) * s * .16;
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(dir, 1);
		poly(ctx, [
			[-s * .8, 0],
			[-s * 1.7, -s * .55 + wag],
			[-s * 1.45, wag],
			[-s * 1.7, s * .55 + wag]
		], shade$2(c, -.15));
		poly(ctx, [
			[-s * .35, -s * .45],
			[s * .05, -s * .95],
			[s * .35, -s * .45]
		], shade$2(c, -.15));
		ellipse(ctx, 0, 0, s, s * .62, orb(ctx, 0, 0, s, c));
		ellipse(ctx, -s * .15, 0, s * .1, s * .48, "rgba(255,255,255,0.45)");
		ellipse(ctx, s * .5, -s * .1, s * .19, s * .19, "#ffffff");
		ellipse(ctx, s * .54, -s * .1, s * .11, s * .11, "#2b1f4a");
		ellipse(ctx, s * .58, -s * .15, s * .04, s * .04, "#ffffff");
		ctx.restore();
	}
}
function seaweed(ctx, w, h, t) {
	ctx.lineCap = "round";
	for (let i = 0; i < 14; i++) {
		const x = w * (.02 + i * .074);
		const hh = h * (.09 + rand(i) * .15);
		ctx.strokeStyle = i % 2 ? "#2f9e6e" : "#43c795";
		ctx.lineWidth = h * (i % 2 ? .009 : .014);
		ctx.beginPath();
		ctx.moveTo(x, h);
		for (let k = 1; k <= 10; k++) {
			const p = k / 10;
			ctx.lineTo(x + Math.sin(t * 1.4 + i + p * 3) * w * .014 * p, h - hh * p);
		}
		ctx.stroke();
	}
}
function coral(ctx, w, h) {
	const colors = [
		"#ff8fab",
		"#ffd166",
		"#c48bff"
	];
	for (let i = 0; i < 6; i++) {
		const x = w * (.1 + i * .16);
		const c = colors[i % 3];
		for (let k = -2; k <= 2; k++) {
			const cx = x + k * w * .012;
			const ry = h * (.06 - Math.abs(k) * .012 + i % 2 * .015);
			ellipse(ctx, cx, h * .975, w * .008, ry, vGrad(ctx, h * .975 - ry, h, shade$2(c, .35), shade$2(c, -.2)), k * .3);
		}
	}
}
function hills(ctx, w, h, y, color, count = 3) {
	const layer = (ly, c, offset) => {
		ctx.fillStyle = vGrad(ctx, h * (ly - .07), h, shade$2(c, .18), shade$2(c, -.18));
		ctx.beginPath();
		ctx.moveTo(-w * .2, h);
		ctx.lineTo(-w * .2, h * ly);
		for (let i = 0; i <= count + 1; i++) {
			const cx = i / count * w + offset;
			ctx.quadraticCurveTo(cx - w / (count * 2), h * (ly - .09), cx, h * ly);
		}
		ctx.lineTo(w * 1.4, h);
		ctx.closePath();
		ctx.fill();
	};
	ctx.save();
	ctx.globalAlpha *= .5;
	layer(y - .05, color, -w / (count * 2));
	ctx.restore();
	layer(y, color, 0);
}
function snowfall(ctx, w, h, t, n = 110) {
	for (let i = 0; i < n; i++) {
		const depth = rand(i + 7);
		const x = rand(i) * w + Math.sin(t * .8 + i) * w * .02;
		const y = (t * (.035 + depth * .06) + rand(i + 3)) % 1.1 * h - h * .05;
		const r = h * (.0018 + depth * .0045);
		ellipse(ctx, x, y, r, r, `rgba(255,255,255,${.45 + depth * .5})`);
	}
}
function mountains(ctx, w, h, y, color, snowCap = false) {
	const peaks = 4;
	const base = h * y + h * .2;
	const half = w * .17;
	ctx.save();
	ctx.globalAlpha *= .45;
	for (let i = 0; i < peaks; i++) {
		const x = (i + .5) / peaks * w;
		poly(ctx, [
			[x - half, base],
			[x, h * (y - .13 + i % 2 * .04)],
			[x + half, base]
		], color);
	}
	ctx.restore();
	for (let i = 0; i <= peaks; i++) {
		const x = i / peaks * w;
		const py = h * (y - .1 - i % 2 * .05);
		poly(ctx, [
			[x - half, base],
			[x, py],
			[x + half, base]
		], vGrad(ctx, py, base, shade$2(color, .12), color));
		poly(ctx, [
			[x, py],
			[x + half, base],
			[x + half * .2, base]
		], "rgba(30,30,80,0.14)");
		if (snowCap) {
			const ch = h * .07;
			const cw = half * (ch / (base - py));
			poly(ctx, [
				[x, py],
				[x + cw, py + ch],
				[x + cw * .4, py + ch * .75],
				[x, py + ch * 1.1],
				[x - cw * .45, py + ch * .72],
				[x - cw, py + ch]
			], "#ffffff");
		}
	}
}
function rainbowArc(ctx, w, h, alpha = .75) {
	const colors = [
		"#ff5c7a",
		"#ff9f1c",
		"#ffd166",
		"#4dd4ac",
		"#4dabff",
		"#9b6bd6"
	];
	const stroke = (r, c, width, a) => {
		ctx.globalAlpha = a;
		ctx.strokeStyle = c;
		ctx.lineWidth = width;
		ctx.beginPath();
		ctx.arc(w * .5, h * .92, r, Math.PI, TAU$5);
		ctx.stroke();
	};
	ctx.save();
	stroke(h * .445, "#ffffff", h * .22, alpha * .25);
	colors.forEach((c, i) => stroke(h * (.52 - i * .03), c, h * .031, alpha));
	stroke(h * .53, "#ffffff", h * .004, alpha);
	ctx.restore();
}
function planet(ctx, x, y, r, c1, c2, ring = false) {
	const halfRing = (from, to) => {
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(-.4);
		[[
			1.7,
			.14,
			"rgba(255,220,150,0.85)"
		], [
			1.95,
			.05,
			"rgba(255,240,200,0.5)"
		]].forEach(([k, lw, c]) => {
			ctx.strokeStyle = c;
			ctx.lineWidth = r * lw;
			ctx.beginPath();
			ctx.ellipse(0, 0, r * k, r * k * .29, 0, from, to);
			ctx.stroke();
		});
		ctx.restore();
	};
	glow(ctx, x, y, r * 1.8, "rgba(180,160,255,0.3)");
	if (ring) halfRing(Math.PI, TAU$5);
	const g = ctx.createRadialGradient(x - r * .4, y - r * .4, r * .05, x, y, r);
	g.addColorStop(0, c1);
	g.addColorStop(.75, c2);
	g.addColorStop(1, "#3b2255");
	ellipse(ctx, x, y, r, r, g);
	ctx.save();
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$5);
	ctx.clip();
	for (let i = -1; i <= 1; i++) ellipse(ctx, x, y + i * r * .42, r * 1.2, r * .09, "rgba(255,255,255,0.14)", -.25);
	ctx.restore();
	if (ring) halfRing(0, Math.PI);
}
function moon(ctx, x, y, r) {
	glow(ctx, x, y, r * 3.5, "rgba(255,247,214,0.35)");
	ellipse(ctx, x, y, r, r, orb(ctx, x, y, r, "#fbefc4"));
	[
		[
			.3,
			-.2,
			.2
		],
		[
			-.3,
			.25,
			.16
		],
		[
			.05,
			.45,
			.11
		],
		[
			-.35,
			-.35,
			.08
		]
	].forEach(([dx, dy, rr]) => {
		ellipse(ctx, x + dx * r, y + dy * r, rr * r, rr * r, "rgba(214,196,150,0.55)");
	});
}
function bunting(ctx, w, h, t) {
	const colors = [
		"#ff5c7a",
		"#ffd166",
		"#4dd4ac",
		"#7aa2ff",
		"#ff9f1c"
	];
	ctx.strokeStyle = "rgba(255,255,255,0.85)";
	ctx.lineWidth = h * .004;
	ctx.beginPath();
	ctx.moveTo(0, h * .06);
	ctx.quadraticCurveTo(w * .5, h * .18, w, h * .06);
	ctx.stroke();
	for (let i = 0; i <= 14; i++) {
		const p = i / 14;
		const x = p * w;
		const y = h * .06 + 4 * p * (1 - p) * h * .06;
		const tip = y + h * .048 + Math.sin(t * 2 + i) * h * .004;
		const c = colors[i % colors.length];
		poly(ctx, [
			[x - w * .014, y],
			[x + w * .014, y],
			[x, tip]
		], vGrad(ctx, y, tip, shade$2(c, .25), shade$2(c, -.1)));
	}
}
function balloons(ctx, w, h, t, n = 5) {
	const colors = [
		"#ff5c7a",
		"#ffd166",
		"#4dd4ac",
		"#7aa2ff",
		"#c48bff"
	];
	for (let i = 0; i < n; i++) {
		const x = w * (.08 + i * .2) + Math.sin(t * .8 + i) * w * .01;
		const y = h * (.32 + i % 3 * .07) + Math.sin(t * 1.1 + i) * h * .012;
		const r = h * .04;
		const c = colors[i % colors.length];
		ctx.strokeStyle = "rgba(255,255,255,0.7)";
		ctx.lineWidth = h * .002;
		ctx.beginPath();
		ctx.moveTo(x, y + r);
		ctx.bezierCurveTo(x + w * .012, y + r + h * .04, x - w * .012, y + r + h * .08, x, y + r + h * .12);
		ctx.stroke();
		poly(ctx, [
			[x, y + r * .9],
			[x - r * .14, y + r * 1.16],
			[x + r * .14, y + r * 1.16]
		], shade$2(c, -.2));
		ellipse(ctx, x, y, r * .82, r, orb(ctx, x, y, r, c));
		ellipse(ctx, x - r * .32, y - r * .42, r * .13, r * .26, "rgba(255,255,255,0.75)", .5);
	}
}
function floatingIsland(ctx, x, y, s) {
	ctx.fillStyle = vGrad(ctx, y, y + s, "#b98a66", "#6f4a3a");
	ctx.beginPath();
	ctx.moveTo(x - s * .95, y + s * .06);
	ctx.quadraticCurveTo(x - s * .5, y + s * .5, x - s * .2, y + s * .6);
	ctx.lineTo(x, y + s * 1.05);
	ctx.lineTo(x + s * .25, y + s * .55);
	ctx.quadraticCurveTo(x + s * .65, y + s * .45, x + s * .95, y + s * .06);
	ctx.closePath();
	ctx.fill();
	ellipse(ctx, x, y + s * .07, s, s * .34, "#4cae6a");
	ellipse(ctx, x, y, s, s * .32, vGrad(ctx, y - s * .32, y + s * .32, "#c2f7b4", "#67d184"));
}
var light = (tint, tintAlpha, rim, rimAlpha) => ({
	tint,
	tintAlpha,
	rim,
	rimAlpha
});
/** Slanting light shafts for forests and water. */
function rays(ctx, w, h, t, n, strength) {
	for (let i = 0; i < n; i++) {
		const x = w * ((i + .3) / n);
		const a = strength * (.75 + .25 * Math.sin(t * .8 + i * 2));
		const spread = w * (.03 + rand(i) * .05);
		poly(ctx, [
			[x, 0],
			[x + spread, 0],
			[x + w * .16 + spread * 2, h * .95],
			[x + w * .1, h * .95]
		], vGrad(ctx, 0, h * .95, `rgba(255,255,240,${a})`, "rgba(255,255,240,0)"));
	}
}
var SCENES = [
	{
		id: "forest",
		name: "Enchanted Forest",
		emoji: "🌳",
		dark: false,
		light: light("#ffd79a", .16, "rgba(255,224,150,0.55)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#7fcdfb"],
				[.45, "#c8f0d2"],
				[.75, "#ffeec2"]
			]);
			glow(ctx, w * .18, h * .1, h * .55, "rgba(255,246,200,0.85)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.65)", 3);
			hills(ctx, w, h, .72, "#5fc47f");
			rays(ctx, w, h, t, 4, .28);
			ground(ctx, w, h, "#8ce99a", "#2f8555");
			for (let i = 0; i < 6; i++) {
				const sway = Math.sin(t * .9 + i) * .015;
				tree(ctx, w * (.06 + i * .19), h * (.8 + i % 2 * .03), h * (.3 + i % 3 * .05), "#54c07a", "#2f8f55", sway);
			}
			for (let i = 0; i < 9; i++) flower(ctx, w * (.04 + i * .11), h * (.93 + i % 2 * .04), h * .022, [
				"#ff8fab",
				"#ffd166",
				"#c48bff"
			][i % 3], Math.sin(t + i) * .06);
			butterflies(ctx, w, h, t);
		}
	},
	{
		id: "rainbow",
		name: "Rainbow World",
		emoji: "🌈",
		dark: false,
		light: light("#ffd6f0", .14, "rgba(255,255,255,0.6)", .85),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#a5d8ff"],
				[.5, "#ffe3f4"],
				[1, "#fff2c9"]
			]);
			glow(ctx, w * .5, h * .75, h * .7, "rgba(255,240,200,0.7)");
			rainbowArc(ctx, w, h, .65);
			clouds(ctx, w, h, t, "rgba(255,255,255,0.92)", 5);
			for (let i = 0; i < 12; i++) {
				const x = w * ((i * .083 + .04) % 1);
				const y = h * (.15 + i * .13 % .55) + Math.sin(t * 1.2 + i) * h * .012;
				glow(ctx, x, y, h * .035, "rgba(255,255,255,0.7)");
				star(ctx, x, y, h * .013, [
					"#ffc233",
					"#ff7fa3",
					"#6b93ff"
				][i % 3]);
			}
			hills(ctx, w, h, .79, "#7ed99a");
			ground(ctx, w, h, "#b4f5c2", "#3fae73", .82);
		}
	},
	{
		id: "space",
		name: "Space",
		emoji: "🚀",
		dark: true,
		light: light("#8fb8ff", .2, "rgba(140,190,255,0.6)", 1),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#0b0726"],
				[.55, "#241663"],
				[1, "#4b2a7a"]
			]);
			glow(ctx, w * .8, h * .2, h * .6, "rgba(160,110,255,0.35)");
			glow(ctx, w * .2, h * .75, h * .6, "rgba(60,170,255,0.25)");
			glow(ctx, w * .45, h * .45, h * .4, "rgba(255,110,190,0.14)");
			twinkles(ctx, w, h, t, 44, 1);
			planet(ctx, w * .14, h * .24, h * .075, "#ffc29a", "#c2502a");
			planet(ctx, w * .86, h * .62, h * .1, "#ffe6ae", "#c98a2f", true);
			moon(ctx, w * .72, h * .16, h * .05);
			const rx = t * .05 % 1.3 * w - w * .15;
			ctx.save();
			ctx.translate(rx, h * .42 + Math.sin(t) * h * .01);
			const flame = 1 + Math.sin(t * 18) * .15;
			glow(ctx, -h * .055, 0, h * .05, "rgba(255,170,60,0.7)");
			poly(ctx, [
				[-h * .035, -h * .01],
				[-h * .035 - h * .04 * flame, 0],
				[-h * .035, h * .01]
			], "#ffc233");
			poly(ctx, [
				[-h * .01, -h * .012],
				[-h * .042, -h * .032],
				[-h * .035, 0],
				[-h * .042, h * .032],
				[-h * .01, h * .012]
			], "#ff5c7a");
			ellipse(ctx, 0, 0, h * .045, h * .02, vGrad(ctx, -h * .02, h * .02, "#ffffff", "#b9c2e8"));
			ellipse(ctx, h * .012, 0, h * .009, h * .009, "#57c8ff");
			ctx.restore();
		}
	},
	{
		id: "underwater",
		name: "Underwater",
		emoji: "🌊",
		dark: true,
		light: light("#7fd8ff", .22, "rgba(120,220,255,0.55)", 1),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#35c0e8"],
				[.5, "#1273ad"],
				[1, "#072f58"]
			]);
			rays(ctx, w, h, t, 6, .24);
			hills(ctx, w, h, .86, "#135f8c");
			ground(ctx, w, h, "#f2dfae", "#b8985f", .88);
			seaweed(ctx, w, h, t);
			coral(ctx, w, h);
			fish(ctx, w, h, t, 5);
			bubbles(ctx, w, h, t, 20);
		}
	},
	{
		id: "dinosaur",
		name: "Dinosaur Land",
		emoji: "🦖",
		dark: false,
		light: light("#ffc08a", .18, "rgba(255,190,120,0.5)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#ffb46b"],
				[.5, "#ffd9a0"],
				[1, "#cfe9a8"]
			]);
			glow(ctx, w * .7, h * .16, h * .45, "rgba(255,230,170,0.85)");
			clouds(ctx, w, h, t, "rgba(255,240,220,0.6)", 3);
			mountains(ctx, w, h, .62, "#8b789b");
			poly(ctx, [
				[w * .12, h * .75],
				[w * .245, h * .42],
				[w * .275, h * .42],
				[w * .4, h * .75]
			], vGrad(ctx, h * .42, h * .75, "#8a5e58", "#54383f"));
			glow(ctx, w * .26, h * .42, h * .08, "rgba(255,130,60,0.8)");
			poly(ctx, [
				[w * .245, h * .42],
				[w * .275, h * .42],
				[w * .283, h * .48],
				[w * .27, h * .47],
				[w * .265, h * .57],
				[w * .255, h * .48],
				[w * .237, h * .47]
			], "#ff7043");
			for (let i = 0; i < 3; i++) puff(ctx, w * .26 + Math.sin(t + i) * w * .01, h * (.35 - i * .065), h * (.024 + i * .007), "rgba(225,210,205,0.65)");
			ground(ctx, w, h, "#a3d177", "#3f7a3d");
			for (let i = 0; i < 4; i++) tree(ctx, w * (.1 + i * .27), h * (.82 + i % 2 * .03), h * .26, "#3f9f5f", "#2b7a45", Math.sin(t * .7 + i) * .012);
			for (let i = 0; i < 5; i++) {
				const x = w * (.08 + i * .22);
				const y = h * (.92 + i % 2 * .04);
				ellipse(ctx, x, y, w * .022, h * .018, orb(ctx, x, y, w * .022, "#9a9187"));
			}
		}
	},
	{
		id: "castle",
		name: "Fairy-Tale Castle",
		emoji: "🏰",
		dark: false,
		light: light("#ffd8f2", .15, "rgba(255,210,245,0.6)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#9d86f5"],
				[.5, "#ffc9e6"],
				[1, "#ffe8c2"]
			]);
			twinkles(ctx, w, h, t, 14, .45);
			glow(ctx, w * .5, h * .55, h * .5, "rgba(255,240,210,0.75)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 4);
			hills(ctx, w, h, .73, "#9fc9a8");
			const cx = w * .5;
			const baseY = h * .76;
			ctx.fillStyle = vGrad(ctx, baseY - h * .16, baseY, "#f4eeff", "#cbb9ee");
			ctx.fillRect(cx - w * .17, baseY - h * .14, w * .34, h * .14);
			for (let i = 0; i < 12; i++) ctx.fillRect(cx - w * .17 + i * w * .0296, baseY - h * .162, w * .015, h * .023);
			[
				[-.18, .24],
				[0, .32],
				[.18, .24]
			].forEach(([dx, hh], i) => {
				const tw = w * .06;
				const x = cx + dx * w;
				const top = baseY - h * hh;
				const g = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0);
				g.addColorStop(0, "#fbf8ff");
				g.addColorStop(1, "#c6b2ea");
				ctx.fillStyle = g;
				ctx.fillRect(x - tw / 2, top, tw, h * hh);
				poly(ctx, [
					[x - tw * .75, top],
					[x, top - h * .12],
					[x + tw * .75, top]
				], vGrad(ctx, top - h * .12, top, "#d9a8ff", "#8e55d8"));
				const fy = top - h * .165;
				const wave = Math.sin(t * 3 + i) * h * .006;
				ctx.fillStyle = "#8a6bb8";
				ctx.fillRect(x - h * .002, fy, h * .004, h * .047);
				poly(ctx, [
					[x, fy],
					[x + w * .028, fy + h * .012 + wave],
					[x, fy + h * .024]
				], "#ff5c7a");
				const wy = top + h * hh * .35;
				glow(ctx, x, wy, h * .045, "rgba(255,214,120,0.7)");
				ellipse(ctx, x, wy, tw * .14, tw * .14, "#ffd166");
				ctx.fillRect(x - tw * .14, wy, tw * .28, h * .035);
			});
			ctx.fillStyle = "#8a5a3b";
			ctx.beginPath();
			ctx.moveTo(cx - w * .035, baseY);
			ctx.lineTo(cx - w * .035, baseY - h * .06);
			ctx.quadraticCurveTo(cx, baseY - h * .12, cx + w * .035, baseY - h * .06);
			ctx.lineTo(cx + w * .035, baseY);
			ctx.closePath();
			ctx.fill();
			ground(ctx, w, h, "#a6f0b8", "#3c9c69", .76);
			poly(ctx, [
				[cx - w * .035, baseY],
				[cx + w * .035, baseY],
				[cx + w * .14, h],
				[cx - w * .14, h]
			], vGrad(ctx, baseY, h, "#fbe6c4", "#e3bd8c"));
			for (let i = 0; i < 8; i++) flower(ctx, w * (.05 + i * .13), h * (.93 + i % 2 * .04), h * .02, ["#ff8fab", "#ffd166"][i % 2], Math.sin(t + i) * .05);
		}
	},
	{
		id: "garden",
		name: "Flower Garden",
		emoji: "🌻",
		dark: false,
		light: light("#ffe6a8", .16, "rgba(255,235,170,0.6)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#8ed4ff"],
				[.55, "#dff7d8"],
				[1, "#fff3c4"]
			]);
			glow(ctx, w * .85, h * .12, h * .46, "rgba(255,246,190,0.9)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 3);
			hills(ctx, w, h, .7, "#79cf8b");
			ground(ctx, w, h, "#a8f5ac", "#2f9160", .72);
			for (let i = 0; i < 4; i++) tree(ctx, w * (.09 + i * .29), h * .78, h * .22, "#63cd85", "#3d9c60", Math.sin(t * .8 + i) * .014);
			for (let row = 0; row < 3; row++) for (let i = 0; i < 11; i++) flower(ctx, w * (.03 + i * .095) + row * w * .03, h * (.84 + row * .07), h * (.018 + row * .007), [
				"#ff8fab",
				"#ffd166",
				"#c48bff",
				"#ff9f1c"
			][(i + row) % 4], Math.sin(t * 1.3 + i + row) * .07);
			butterflies(ctx, w, h, t, 5);
		}
	},
	{
		id: "clouds",
		name: "Cloud Kingdom",
		emoji: "☁️",
		dark: false,
		light: light("#dbeaff", .12, "rgba(255,255,255,0.65)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#5fb4ff"],
				[.6, "#c9e9ff"],
				[1, "#ffe9f2"]
			]);
			glow(ctx, w * .5, h * .95, h * .75, "rgba(255,226,200,0.8)");
			rainbowArc(ctx, w, h, .18);
			clouds(ctx, w, h, t, "rgba(255,255,255,0.95)", 6);
			const bob = Math.sin(t) * h * .008;
			floatingIsland(ctx, w * .18, h * .66 + bob, h * .09);
			floatingIsland(ctx, w * .82, h * .56 + Math.sin(t + 1.6) * h * .008, h * .07);
			tree(ctx, w * .18, h * .66 + bob, h * .14, "#63cd85", "#3d9c60", Math.sin(t) * .02);
			for (let i = 0; i < 9; i++) puff(ctx, (i * .16 + t * .004) % 1.4 * w - w * .2, h * (.88 + i % 2 * .07), h * .08, "#ffffff");
		}
	},
	{
		id: "classroom",
		name: "Cute Classroom",
		emoji: "🏫",
		dark: false,
		light: light("#fff0cf", .12, "rgba(255,240,200,0.55)", .85),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#ffedd0"],
				[.7, "#ffdcae"],
				[1, "#f6c78d"]
			]);
			ctx.fillStyle = "rgba(255,255,255,0.22)";
			for (let i = 0; i < 10; i++) ctx.fillRect(w * (i * .1), 0, w * .05, h * .8);
			ctx.fillStyle = "rgba(120,70,30,0.18)";
			ctx.fillRect(w * .068, h * .115, w * .34, h * .34);
			ctx.fillStyle = vGrad(ctx, h * .1, h * .44, "#b37a50", "#7a4c31");
			ctx.fillRect(w * .06, h * .1, w * .34, h * .34);
			ctx.fillStyle = vGrad(ctx, h * .115, h * .425, "#3b8262", "#255740");
			ctx.fillRect(w * .075, h * .115, w * .31, h * .31);
			ctx.strokeStyle = "rgba(255,255,255,0.8)";
			ctx.lineWidth = h * .006;
			ctx.beginPath();
			ctx.moveTo(w * .11, h * .35);
			ctx.lineTo(w * .2, h * .22);
			ctx.lineTo(w * .28, h * .35);
			ctx.closePath();
			ctx.stroke();
			star(ctx, w * .33, h * .19, h * .025, "rgba(255,230,140,0.9)");
			ctx.fillStyle = "rgba(120,70,30,0.18)";
			ctx.fillRect(w * .625, h * .32, w * .3, h * .015);
			ctx.fillStyle = "#c98a5a";
			ctx.fillRect(w * .62, h * .3, w * .3, h * .022);
			const bookColors = [
				"#ff5c7a",
				"#ffd166",
				"#4dd4ac",
				"#7aa2ff",
				"#c48bff"
			];
			for (let i = 0; i < 9; i++) {
				const c = bookColors[i % 5];
				const bh = h * (.08 + i % 3 * .02);
				const x = w * (.635 + i * .03);
				ctx.fillStyle = vGrad(ctx, h * .3 - bh, h * .3, shade$2(c, .2), shade$2(c, -.15));
				ctx.fillRect(x, h * .3 - bh, w * .022, bh);
				ctx.fillStyle = "rgba(255,255,255,0.7)";
				ctx.fillRect(x, h * .3 - bh * .78, w * .022, h * .008);
			}
			[
				"A",
				"B",
				"C"
			].forEach((c, i) => {
				ctx.save();
				ctx.translate(w * (.46 + i * .055), h * (.14 + Math.sin(t + i) * .006));
				ctx.rotate((i - 1) * .12);
				ctx.fillStyle = "rgba(120,70,30,0.2)";
				ctx.fillRect(-w * .018, -h * .028, w * .044, h * .07);
				ctx.fillStyle = [
					"#ff7fa0",
					"#ffc233",
					"#6b93ff"
				][i];
				ctx.fillRect(-w * .022, -h * .035, w * .044, h * .07);
				ctx.fillStyle = "#ffffff";
				ctx.font = `800 ${h * .045}px 'Baloo 2', system-ui, sans-serif`;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(c, 0, h * .004);
				ctx.restore();
			});
			ctx.fillStyle = vGrad(ctx, h * .8, h, "#e8b98a", "#b87f50");
			ctx.fillRect(0, h * .8, w, h * .2);
			ctx.strokeStyle = "rgba(110,65,30,0.25)";
			ctx.lineWidth = h * .003;
			ctx.beginPath();
			for (let i = -4; i <= 14; i++) {
				ctx.moveTo(w * (.5 + (i - 5) * .075), h * .8);
				ctx.lineTo(w * (.5 + (i - 5) * .14), h);
			}
			ctx.stroke();
			ctx.fillStyle = "#fff3df";
			ctx.fillRect(0, h * .785, w, h * .018);
		}
	},
	{
		id: "lab",
		name: "Science Lab",
		emoji: "🔬",
		dark: false,
		light: light("#d6f2ff", .13, "rgba(190,240,255,0.55)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#e8f7ff"],
				[.7, "#bfe6f7"],
				[1, "#a5d8ef"]
			]);
			ctx.strokeStyle = "rgba(255,255,255,0.55)";
			ctx.lineWidth = h * .003;
			ctx.beginPath();
			for (let x = 0; x <= w; x += h * .13) {
				ctx.moveTo(x, 0);
				ctx.lineTo(x, h * .78);
			}
			for (let y = h * .13; y < h * .78; y += h * .13) {
				ctx.moveTo(0, y);
				ctx.lineTo(w, y);
			}
			ctx.stroke();
			ctx.save();
			ctx.translate(w * .2, h * .22);
			glow(ctx, 0, 0, h * .14, "rgba(122,162,255,0.35)");
			for (let i = 0; i < 3; i++) {
				ctx.save();
				ctx.rotate(i / 3 * Math.PI + t * .3);
				ctx.strokeStyle = "#6b93ff";
				ctx.lineWidth = h * .005;
				ctx.beginPath();
				ctx.ellipse(0, 0, h * .09, h * .032, 0, 0, TAU$5);
				ctx.stroke();
				const a = t * 2 + i * 2;
				ellipse(ctx, Math.cos(a) * h * .09, Math.sin(a) * h * .032, h * .009, h * .009, "#ffb020");
				ctx.restore();
			}
			ellipse(ctx, 0, 0, h * .022, h * .022, orb(ctx, 0, 0, h * .022, "#ff5c7a"));
			ctx.restore();
			const bench = h * .78;
			const beaker = (x, liquid, sc) => {
				const bw = w * .05;
				const bh = h * .14 * sc;
				ctx.fillStyle = "rgba(255,255,255,0.5)";
				ctx.fillRect(x, bench - bh, bw, bh);
				ctx.fillStyle = vGrad(ctx, bench - bh * .55, bench, shade$2(liquid, .25), liquid);
				ctx.fillRect(x, bench - bh * .55, bw, bh * .55);
				ellipse(ctx, x + bw / 2, bench - bh * .55, bw / 2, h * .006, shade$2(liquid, .45));
				for (let i = 0; i < 3; i++) {
					const rise = (t * .3 + i * .3) % 1;
					ellipse(ctx, x + bw * (.25 + i * .25), bench - bh * .55 - rise * h * .06, h * .006, h * .006, `rgba(255,255,255,${1 - rise})`);
				}
				ctx.strokeStyle = "#ffffff";
				ctx.lineWidth = h * .004;
				ctx.strokeRect(x, bench - bh, bw, bh);
				ctx.fillStyle = "rgba(255,255,255,0.55)";
				ctx.fillRect(x + bw * .12, bench - bh * .92, bw * .08, bh * .82);
			};
			beaker(w * .62, "#4dd4ac", 1);
			beaker(w * .7, "#ff8fab", .8);
			beaker(w * .78, "#ffd166", 1.15);
			ctx.fillStyle = vGrad(ctx, bench, h, "#dbe4f0", "#9fadc2");
			ctx.fillRect(0, bench, w, h - bench);
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, bench, w, h * .012);
		}
	},
	{
		id: "winter",
		name: "Winter Wonderland",
		emoji: "🧊",
		dark: false,
		light: light("#d8ecff", .16, "rgba(210,235,255,0.6)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#74b3e8"],
				[.55, "#cfe8fb"],
				[1, "#f2f9ff"]
			]);
			glow(ctx, w * .75, h * .14, h * .45, "rgba(255,244,230,0.85)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.7)", 3);
			mountains(ctx, w, h, .66, "#a9c8e4", true);
			ground(ctx, w, h, "#ffffff", "#c6dcef");
			for (let i = 0; i < 5; i++) {
				const x = w * (.08 + i * .22);
				const s = h * (.24 + i % 2 * .05);
				const base = h * .84;
				ellipse(ctx, x, base, s * .24, s * .035, "rgba(70,110,160,0.22)");
				ctx.fillStyle = "#8a5a3b";
				ctx.fillRect(x - s * .03, base - s * .18, s * .06, s * .18);
				for (let k = 0; k < 3; k++) {
					const by = base - s * (.14 + k * .17);
					const hw = s * (.23 - k * .048);
					const tip = by - s * .27;
					poly(ctx, [
						[x - hw, by],
						[x, tip],
						[x + hw, by]
					], vGrad(ctx, tip, by, "#4fbb7d", "#24704a"));
					poly(ctx, [
						[x, tip],
						[x + hw * .42, tip + s * .11],
						[x + hw * .12, tip + s * .09],
						[x - hw * .1, tip + s * .13],
						[x - hw * .42, tip + s * .11]
					], "#ffffff");
				}
			}
			snowfall(ctx, w, h, t);
		}
	},
	{
		id: "island",
		name: "Tropical Island",
		emoji: "🏝️",
		dark: false,
		light: light("#ffe0a8", .16, "rgba(255,225,160,0.6)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#47b8ff"],
				[.5, "#a9e6ff"],
				[1, "#ffe6b3"]
			]);
			glow(ctx, w * .8, h * .14, h * .45, "rgba(255,246,190,0.95)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.8)", 3);
			ctx.fillStyle = vGrad(ctx, h * .6, h * .82, "#1b86c9", "#55d8d0");
			ctx.fillRect(0, h * .6, w, h * .22);
			for (let i = 0; i < 40; i++) {
				const a = Math.max(0, Math.sin(t * 2.5 + i * 1.7));
				ellipse(ctx, w * (.8 + (rand(i) - .5) * .3), h * (.61 + rand(i + 60) * .16), h * .012, h * .0018, `rgba(255,255,255,${a * .8})`);
			}
			ctx.strokeStyle = "rgba(255,255,255,0.45)";
			ctx.lineWidth = h * .004;
			for (let i = 0; i < 5; i++) {
				ctx.beginPath();
				const y = h * (.63 + i * .032);
				for (let x = 0; x <= w + w / 48; x += w / 48) ctx.lineTo(x, y + Math.sin(x / (w / 24) + t * 1.4 + i) * h * .004);
				ctx.stroke();
			}
			ground(ctx, w, h, "#ffefc4", "#dfb878");
			for (let i = 0; i < 3; i++) {
				const x = w * (.1 + i * .36);
				const s = h * (.3 + i % 2 * .06);
				ellipse(ctx, x, h * .83, s * .22, s * .035, "rgba(120,80,30,0.2)");
				ctx.save();
				ctx.translate(x, h * .83);
				ctx.rotate(Math.sin(t * .8 + i) * .02 - .06);
				ctx.strokeStyle = "#a0714a";
				ctx.lineWidth = s * .07;
				ctx.lineCap = "round";
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.quadraticCurveTo(s * .1, -s * .5, 0, -s);
				ctx.stroke();
				for (let k = 0; k < 7; k++) {
					const a = k / 7 * TAU$5;
					const ex = Math.cos(a) * s * .46;
					const ey = -s + Math.sin(a) * s * .16 + s * .06;
					ctx.fillStyle = k % 2 ? "#3fb872" : "#2f8f55";
					ctx.beginPath();
					ctx.moveTo(0, -s);
					ctx.quadraticCurveTo(ex * .5, ey - s * .3, ex, ey);
					ctx.quadraticCurveTo(ex * .45, ey - s * .12, 0, -s);
					ctx.fill();
				}
				for (const dx of [-.04, .04]) ellipse(ctx, dx * s, -s * .95, s * .04, s * .045, orb(ctx, dx * s, -s * .95, s * .045, "#8a5a3b"));
				ctx.restore();
			}
		}
	},
	{
		id: "volcano",
		name: "Volcano Adventure",
		emoji: "🌋",
		dark: true,
		light: light("#ffb27a", .2, "rgba(255,150,90,0.55)", 1),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#3b1c4c"],
				[.5, "#b83f55"],
				[1, "#ffa24a"]
			]);
			twinkles(ctx, w, h, t, 10, .3);
			glow(ctx, w * .5, h * .35, h * .55, "rgba(255,150,60,0.55)");
			mountains(ctx, w, h, .6, "#4b2f4a");
			poly(ctx, [
				[w * .3, h * .8],
				[w * .46, h * .31],
				[w * .54, h * .31],
				[w * .7, h * .8]
			], vGrad(ctx, h * .3, h * .8, "#5a344a", "#2a1b2c"));
			glow(ctx, w * .5, h * .31, h * .13, `rgba(255,190,80,${.75 + Math.sin(t * 3) * .15})`);
			poly(ctx, [
				[w * .46, h * .31],
				[w * .54, h * .31],
				[w * .535, h * .4],
				[w * .52, h * .38],
				[w * .55, h * .68],
				[w * .52, h * .66],
				[w * .5, h * .46],
				[w * .48, h * .56],
				[w * .465, h * .4]
			], vGrad(ctx, h * .31, h * .68, "#ffd166", "#ff4d3d"));
			for (let i = 0; i < 4; i++) puff(ctx, w * .5 + Math.sin(t * .5 + i) * w * .03, h * (.23 - i * .055), h * (.032 + i * .008), "rgba(130,100,120,0.55)");
			for (let i = 0; i < 24; i++) {
				const p = (t * .45 + rand(i)) % 1;
				glow(ctx, w * .5 + (rand(i + 30) - .5) * w * .26 * p, h * (.31 - Math.sin(p * Math.PI) * (.1 + rand(i + 9) * .12) + p * p * .1), h * .014, `rgba(255,${150 + i % 6 * 15},70,${1 - p})`);
			}
			ground(ctx, w, h, "#5c4a52", "#2a1e27");
			for (let i = 0; i < 6; i++) {
				const x = w * (.06 + i * .18);
				const y = h * (.9 + i % 2 * .05);
				ellipse(ctx, x, y, w * .025, h * .02, orb(ctx, x, y, w * .025, "#55414c"));
			}
		}
	},
	{
		id: "night",
		name: "Night Sky",
		emoji: "🌙",
		dark: true,
		light: light("#9fb8ff", .2, "rgba(180,200,255,0.5)", 1),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#080e33"],
				[.55, "#1e2b6b"],
				[1, "#5a58a8"]
			]);
			glow(ctx, w * .3, h * .35, h * .55, "rgba(120,100,220,0.22)");
			twinkles(ctx, w, h, t, 34, .75);
			const p = t % 6 / 1.2;
			if (p < 1) {
				const x = w * (.15 + p * .3);
				const y = h * (.08 + p * .16);
				const g = ctx.createLinearGradient(x - w * .07, y - h * .04, x, y);
				g.addColorStop(0, "rgba(255,255,255,0)");
				g.addColorStop(1, `rgba(255,255,255,${Math.sin(p * Math.PI)})`);
				ctx.strokeStyle = g;
				ctx.lineWidth = h * .004;
				ctx.lineCap = "round";
				ctx.beginPath();
				ctx.moveTo(x - w * .07, y - h * .04);
				ctx.lineTo(x, y);
				ctx.stroke();
			}
			moon(ctx, w * .8, h * .18, h * .075);
			for (let i = 0; i < 4; i++) puff(ctx, (.1 + i * .35 + t * .004) % 1.4 * w - w * .2, h * (.28 + i % 2 * .1), h * .045, "rgba(180,190,255,0.22)");
			hills(ctx, w, h, .78, "#242d60");
			ground(ctx, w, h, "#2b3566", "#10162f", .85);
			for (let i = 0; i < 16; i++) {
				const x = rand(i) * w + Math.sin(t * .7 + i) * w * .02;
				const y = h * (.72 + rand(i + 20) * .22) + Math.sin(t + i * 3) * h * .02;
				const a = .5 + .5 * Math.sin(t * 2.5 + i * 2);
				glow(ctx, x, y, h * .018, `rgba(255,236,130,${a})`);
			}
		}
	},
	{
		id: "carnival",
		name: "Fun Carnival",
		emoji: "🎪",
		dark: false,
		light: light("#ffd8e6", .15, "rgba(255,220,235,0.6)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#5d48c4"],
				[.5, "#ff8fb8"],
				[1, "#ffd7a0"]
			]);
			twinkles(ctx, w, h, t, 16, .45);
			const fx = w * .5;
			const fy = h * .52;
			const fr = h * .24;
			ctx.save();
			ctx.globalAlpha = .55;
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = h * .006;
			ctx.beginPath();
			ctx.arc(fx, fy, fr, 0, TAU$5);
			for (let i = 0; i < 10; i++) {
				const a = i / 10 * TAU$5 + t * .2;
				ctx.moveTo(fx, fy);
				ctx.lineTo(fx + Math.cos(a) * fr, fy + Math.sin(a) * fr);
			}
			ctx.moveTo(fx - fr * .5, h * .8);
			ctx.lineTo(fx, fy);
			ctx.lineTo(fx + fr * .5, h * .8);
			ctx.stroke();
			for (let i = 0; i < 10; i++) {
				const a = i / 10 * TAU$5 + t * .2;
				ellipse(ctx, fx + Math.cos(a) * fr, fy + Math.sin(a) * fr, h * .018, h * .018, ["#ffd166", "#4dd4ac"][i % 2]);
			}
			ctx.restore();
			const tent = (x, s, c) => {
				const base = h * .8;
				const top = base - s * 1.1;
				poly(ctx, [
					[x - s, base],
					[x, top],
					[x + s, base]
				], "#fff8f0");
				for (let i = -3; i <= 2; i += 2) poly(ctx, [
					[x, top],
					[x + i * s / 3, base],
					[x + (i + 1) * s / 3, base]
				], c);
				poly(ctx, [
					[x, top],
					[x + s, base],
					[x, base]
				], "rgba(60,20,90,0.14)");
				poly(ctx, [
					[x - s * .18, base],
					[x, base - s * .45],
					[x + s * .18, base]
				], "#4a2c6d");
				glow(ctx, x, top, s * .3, "rgba(255,230,140,0.9)");
				ellipse(ctx, x, top, s * .08, s * .08, "#ffd166");
			};
			tent(w * .16, h * .15, "#ff5c7a");
			tent(w * .84, h * .13, "#2fbf96");
			bunting(ctx, w, h, t);
			balloons(ctx, w, h, t, 5);
			ground(ctx, w, h, "#9ce7a8", "#2f9464", .8);
			for (let i = 0; i < 12; i++) {
				const tw = .5 + .5 * Math.sin(t * 4 + i);
				const x = w * (.04 + i * .085);
				glow(ctx, x, h * .82, h * .025, `rgba(255,220,130,${.3 + tw * .6})`);
				ellipse(ctx, x, h * .82, h * .006, h * .006, "#fff3c4");
			}
		}
	},
	{
		id: "ocean",
		name: "Ocean Adventure",
		emoji: "🐠",
		dark: false,
		light: light("#a8ecff", .18, "rgba(160,235,255,0.6)", .95),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#85ecff"],
				[.5, "#39b8e8"],
				[1, "#12699f"]
			]);
			glow(ctx, w * .35, h * .02, h * .6, "rgba(255,255,255,0.6)");
			rays(ctx, w, h, t, 5, .3);
			hills(ctx, w, h, .85, "#2390bd");
			ground(ctx, w, h, "#fff2c8", "#cfae70", .88);
			seaweed(ctx, w, h, t);
			coral(ctx, w, h);
			fish(ctx, w, h, t, 7);
			const tx = t * .02 % 1.3 * w - w * .15;
			const ty = h * .5 + Math.sin(t) * h * .01;
			const paddle = Math.sin(t * 2.5) * .4;
			for (const [dx, dy, rot] of [
				[
					.03,
					-.028,
					-.8
				],
				[
					.03,
					.028,
					.8
				],
				[
					-.035,
					-.024,
					-2.3
				],
				[
					-.035,
					.024,
					2.3
				]
			]) ellipse(ctx, tx + h * dx, ty + h * dy, h * .026, h * .01, "#74d98a", rot + (dy < 0 ? paddle : -paddle));
			ellipse(ctx, tx + h * .064, ty, h * .022, h * .018, orb(ctx, tx + h * .064, ty, h * .022, "#8ce99a"));
			ellipse(ctx, tx + h * .073, ty - h * .005, h * .0035, h * .0035, "#2b1f4a");
			ellipse(ctx, tx, ty, h * .052, h * .035, orb(ctx, tx, ty, h * .052, "#2f9e62"));
			for (const dx of [
				-.022,
				.004,
				.028
			]) ellipse(ctx, tx + h * dx, ty, h * .01, h * .012, "rgba(255,255,255,0.2)");
			bubbles(ctx, w, h, t, 22);
		}
	}
];
/** Shared grade: focus light behind the subject, drifting bokeh and vignette. */
function finish(ctx, scene, w, h, t) {
	glow(ctx, w * .5, h * .55, h * .55, scene.dark ? "rgba(170,190,255,0.14)" : "rgba(255,250,232,0.22)");
	for (let i = 0; i < 16; i++) {
		const x = rand(i + 70) * w + Math.sin(t * .3 + i) * w * .015;
		const y = ((rand(i + 80) - t * (.006 + rand(i) * .008)) % 1 + 1) % 1 * h;
		const a = (.1 + .1 * Math.sin(t + i)) * (scene.dark ? 1.2 : 1.6);
		glow(ctx, x, y, h * (.006 + rand(i + 5) * .016), `rgba(255,252,235,${a})`);
	}
	const r = Math.hypot(w, h) / 2;
	const g = ctx.createRadialGradient(w / 2, h * .48, r * .45, w / 2, h * .48, r * 1.05);
	g.addColorStop(0, "rgba(25,12,60,0)");
	g.addColorStop(1, `rgba(25,12,60,${scene.dark ? .45 : .26})`);
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
}
for (const scene of SCENES) {
	const paint = scene.draw;
	scene.draw = (ctx, w, h, t) => {
		ctx.save();
		paint(ctx, w, h, t);
		finish(ctx, scene, w, h, t);
		ctx.restore();
	};
}
var DEFAULT_BACKGROUND = "forest";
var SCENE_MAP = new Map(SCENES.map((s) => [s.id, s]));
function getScene(id) {
	return SCENE_MAP.get(id ?? "forest") ?? SCENES[0];
}
var OPTION_KEYS = [
	"A",
	"B",
	"C",
	"D"
];
var CATEGORIES = [
	"Animals",
	"Science",
	"Space",
	"Nature",
	"Geography",
	"General Knowledge",
	"Colors",
	"Numbers",
	"Vehicles",
	"Food",
	"Other"
];
var CHARACTERS = [
	{
		id: "owl",
		name: "Owl",
		emoji: "🦉",
		personality: "Smart, curious & teacher-like"
	},
	{
		id: "penguin",
		name: "Penguin",
		emoji: "🐧",
		personality: "Funny, playful & energetic"
	},
	{
		id: "panda",
		name: "Panda",
		emoji: "🐼",
		personality: "Cute, calm & friendly"
	},
	{
		id: "monkey",
		name: "Baby Monkey",
		emoji: "🐵",
		personality: "Mischievous & highly energetic"
	},
	{
		id: "bear",
		name: "Baby Bear",
		emoji: "🐻",
		personality: "Warm, cheerful & adorable"
	},
	{
		id: "bunny",
		name: "Baby Bunny",
		emoji: "🐰",
		personality: "Sweet, curious & playful"
	},
	{
		id: "brain",
		name: "Brain",
		emoji: "🧠",
		personality: "Bright, playful & endlessly curious"
	},
	{
		id: "egg",
		name: "Rounded Egg",
		emoji: "🥚",
		personality: "Sweet, gentle & a little wobbly"
	},
	{
		id: "bulb",
		name: "Bright Bulb",
		emoji: "💡",
		personality: "Bright, cheerful & full of bright ideas"
	}
];
var QUIZ_TYPES = [
	{
		id: "gk",
		name: "GK Quiz",
		emoji: "🧠",
		heading: "GK QUIZ"
	},
	{
		id: "grammar",
		name: "Grammar Quiz",
		emoji: "📝",
		heading: "GRAMMAR QUIZ"
	},
	{
		id: "riddles",
		name: "Riddles Quiz",
		emoji: "🧩",
		heading: "RIDDLES QUIZ"
	},
	{
		id: "interview",
		name: "Interview Quiz",
		emoji: "🎤",
		heading: "INTERVIEW QUIZ"
	},
	{
		id: "aptitude",
		name: "Aptitude Math Quiz",
		emoji: "🧮",
		heading: "APTITUDE MATH QUIZ"
	}
];
var DIFFICULTIES = [
	"Easy",
	"Medium",
	"Hard"
];
var LANGUAGES = [
	"English",
	"Tamil",
	"Hindi",
	"Kannada",
	"Telugu",
	"Malayalam"
];
var VOICE_STYLES = [
	"Cute Child",
	"Friendly Female",
	"Friendly Male",
	"Teacher"
];
var VOICE_TUNING = {
	"Cute Child": {
		pitch: 1.8,
		rate: 1.02
	},
	"Friendly Female": {
		pitch: 1.25,
		rate: .98
	},
	"Friendly Male": {
		pitch: .8,
		rate: .95
	},
	Teacher: {
		pitch: 1.05,
		rate: .88
	}
};
var OUTROS = [{
	id: "none",
	name: "No outro",
	description: "End after the quiz"
}, {
	id: "good-job-clap",
	name: "Good job clap",
	description: "Character claps in the center with “Good job!”"
}];
var DEFAULT_QUIZ = {
	question: "Which planet is known as the Red Planet?",
	options: {
		A: "Earth",
		B: "Mars",
		C: "Jupiter",
		D: "Venus"
	},
	answerMode: "text",
	imageOptions: {
		A: {
			src: "",
			label: "",
			scale: 1,
			x: 0,
			y: 0
		},
		B: {
			src: "",
			label: "",
			scale: 1,
			x: 0,
			y: 0
		},
		C: {
			src: "",
			label: "",
			scale: 1,
			x: 0,
			y: 0
		},
		D: {
			src: "",
			label: "",
			scale: 1,
			x: 0,
			y: 0
		}
	},
	correct: "B",
	character: "owl",
	quizType: "gk",
	category: "Space",
	difficulty: "Easy",
	language: "English",
	timer: 5,
	showExplanation: true,
	explanation: "Mars looks red because its soil is full of rusty iron dust!",
	showBoard: true,
	background: DEFAULT_BACKGROUND,
	outro: "none"
};
var base = (q) => ({
	...DEFAULT_QUIZ,
	...q
});
var PRESETS = [
	{
		emoji: "🐾",
		name: "Animal Quiz",
		quiz: base({
			question: "Which animal says \"Moo\"?",
			options: {
				A: "Dog",
				B: "Cow",
				C: "Cat",
				D: "Lion"
			},
			correct: "B",
			category: "Animals",
			explanation: "That's right! Cows say moo!"
		})
	},
	{
		emoji: "🚀",
		name: "Space Quiz",
		quiz: base({
			question: "Which planet is known as the Red Planet?",
			options: {
				A: "Earth",
				B: "Mars",
				C: "Jupiter",
				D: "Venus"
			},
			correct: "B",
			category: "Space",
			explanation: "Mars is red because of rusty iron dust!"
		})
	},
	{
		emoji: "🦖",
		name: "Dinosaur Quiz",
		quiz: base({
			question: "Which dinosaur had three horns?",
			options: {
				A: "T-Rex",
				B: "Stegosaurus",
				C: "Triceratops",
				D: "Raptor"
			},
			correct: "C",
			category: "Science",
			explanation: "Triceratops means three-horned face!"
		})
	},
	{
		emoji: "🌈",
		name: "Colors Quiz",
		quiz: base({
			question: "What color do you get mixing blue and yellow?",
			options: {
				A: "Green",
				B: "Purple",
				C: "Orange",
				D: "Pink"
			},
			correct: "A",
			category: "Colors",
			explanation: "Blue and yellow make lovely green!"
		})
	},
	{
		emoji: "🌱",
		name: "Nature Quiz",
		quiz: base({
			question: "What do plants need to make their food?",
			options: {
				A: "Moonlight",
				B: "Sunlight",
				C: "Sand",
				D: "Ice"
			},
			correct: "B",
			category: "Nature",
			explanation: "Plants use sunlight to make food. That's photosynthesis!"
		})
	},
	{
		emoji: "🧠",
		name: "Brain Quiz",
		quiz: base({
			question: "How many sides does a triangle have?",
			options: {
				A: "Two",
				B: "Three",
				C: "Four",
				D: "Five"
			},
			correct: "B",
			category: "Numbers",
			explanation: "Tri means three, so a triangle has three sides!"
		})
	},
	{
		emoji: "🚗",
		name: "Vehicle Quiz",
		quiz: base({
			question: "Which vehicle flies in the sky?",
			options: {
				A: "Bus",
				B: "Boat",
				C: "Aeroplane",
				D: "Train"
			},
			correct: "C",
			category: "Vehicles",
			explanation: "Aeroplanes have wings so they can fly!"
		})
	},
	{
		emoji: "🍎",
		name: "Food Quiz",
		quiz: base({
			question: "Which fruit is yellow and curved?",
			options: {
				A: "Apple",
				B: "Banana",
				C: "Grape",
				D: "Plum"
			},
			correct: "B",
			category: "Food",
			explanation: "Bananas are yellow and curved like a smile!"
		})
	}
];
/** Canvas helpers shared by the text-mode and image-mode renderers. */
var DEFAULT_FAMILY = "'Baloo 2', 'Nunito', system-ui, sans-serif";
function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
function wrapLines(ctx, text, maxW) {
	const lines = [];
	const paragraphs = text.split(/\r?\n/);
	for (const paragraph of paragraphs) {
		const words = paragraph.trim().split(/\s+/).filter(Boolean);
		let line = "";
		for (const word of words) {
			const next = line ? `${line} ${word}` : word;
			if (ctx.measureText(next).width <= maxW) {
				line = next;
				continue;
			}
			if (line) lines.push(line);
			line = "";
			for (const character of word) {
				const part = line + character;
				if (line && ctx.measureText(part).width > maxW) {
					lines.push(line);
					line = character;
				} else line = part;
			}
		}
		if (line) lines.push(line);
		if (!words.length) lines.push("");
	}
	return lines.length ? lines : [""];
}
function fitText(ctx, text, maxW, maxH, startSize, weight, family) {
	const minSize = Math.min(12, startSize);
	let size = startSize;
	let lines = [];
	for (; size >= minSize; size -= 1) {
		ctx.font = `${weight} ${size}px ${family}`;
		lines = wrapLines(ctx, text, maxW);
		if (lines.length * size * 1.22 <= maxH) break;
	}
	while (size > 4) {
		ctx.font = `${weight} ${size}px ${family}`;
		lines = wrapLines(ctx, text, maxW);
		if (lines.length * size * 1.22 <= maxH) break;
		size -= .5;
	}
	ctx.font = `${weight} ${size}px ${family}`;
	lines = wrapLines(ctx, text, maxW);
	return {
		size,
		lines
	};
}
var fitTextCache = /* @__PURE__ */ new Map();
function fitTextCached(ctx, text, maxW, maxH, startSize, weight = "800", family = DEFAULT_FAMILY) {
	const key = `${text}|${Math.round(maxW)}|${Math.round(maxH)}|${Math.round(startSize)}|${weight}|${family}`;
	const cached = fitTextCache.get(key);
	if (cached) {
		ctx.font = `${weight} ${cached.size}px ${family}`;
		return cached;
	}
	const result = fitText(ctx, text, maxW, maxH, startSize, weight, family);
	fitTextCache.set(key, result);
	return result;
}
var TAU$4 = Math.PI * 2;
var FONT$1 = "'Baloo 2', 'Nunito', system-ui, sans-serif";
var INK = "#1d1147";
var GOLD = "#ffc93c";
var GREEN = "#1fd47e";
var CORAL = "#ff4d74";
var BADGE_COLORS = [
	"#f0528a",
	"#0fb996",
	"#f59e0b",
	"#4f7cf7"
];
var clamp01$3 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
/** White frame around each photo, in design pixels. */
var FRAME = 10;
var DESIGN = {
	landscape: {
		w: 1920,
		h: 1080,
		question: {
			x: 86,
			y: 86,
			w: 1748,
			h: 200
		},
		grid: {
			x: 86,
			y: 320,
			w: 1300,
			h: 706,
			gap: 26
		},
		status: {
			x: 1624,
			y: 415,
			r: 100
		},
		character: {
			x: 1624,
			y: 1040,
			size: 420
		}
	},
	portrait: {
		w: 1080,
		h: 1920,
		question: {
			x: 58,
			y: 140,
			w: 964,
			h: 290
		},
		grid: {
			x: 58,
			y: 468,
			w: 964,
			h: 900,
			gap: 24
		},
		status: {
			x: 790,
			y: 1590,
			r: 135
		},
		character: {
			x: 330,
			y: 1855,
			size: 400
		}
	}
};
function getImageLayout(w, h) {
	const portrait = h > w;
	const d = DESIGN[portrait ? "portrait" : "landscape"];
	const u = Math.min(w / d.w, h / d.h);
	const s = (v) => v * u;
	const cardW = (d.grid.w - d.grid.gap) / 2;
	const cardH = (d.grid.h - d.grid.gap) / 2;
	return {
		portrait,
		u,
		question: {
			x: s(d.question.x),
			y: s(d.question.y),
			w: s(d.question.w),
			h: s(d.question.h)
		},
		cards: OPTION_KEYS.map((_, i) => ({
			x: s(d.grid.x + i % 2 * (cardW + d.grid.gap)),
			y: s(d.grid.y + Math.floor(i / 2) * (cardH + d.grid.gap)),
			w: s(cardW),
			h: s(cardH)
		})),
		status: {
			x: s(d.status.x),
			y: s(d.status.y),
			r: s(d.status.r)
		},
		character: {
			x: s(d.character.x),
			y: s(d.character.y),
			size: s(d.character.size)
		}
	};
}
/** Width / height of the photo window, so the editor can show the same crop. */
function getImagePhotoAspect(orientation) {
	const { grid } = DESIGN[orientation];
	const cardW = (grid.w - grid.gap) / 2;
	const cardH = (grid.h - grid.gap) / 2;
	return (cardW - 20) / (cardH - 20);
}
var imageCache = /* @__PURE__ */ new Map();
function getCachedImage(src) {
	const cached = imageCache.get(src);
	if (cached) return cached;
	const image = new Image();
	image.src = src;
	imageCache.set(src, image);
	return image;
}
/** Decode all answer images up front so no frame of an export shows a placeholder. */
async function preloadQuizImages(quiz) {
	if (quiz.answerMode !== "image") return;
	await Promise.all(OPTION_KEYS.map(async (key) => {
		const src = quiz.imageOptions[key]?.src;
		if (!src) return;
		try {
			await getCachedImage(src).decode();
		} catch {}
	}));
}
function setShadow(ctx, color, blur, offsetY = 0) {
	ctx.shadowColor = color;
	ctx.shadowBlur = blur;
	ctx.shadowOffsetY = offsetY;
}
function clearShadow(ctx) {
	setShadow(ctx, "transparent", 0, 0);
}
function linear(ctx, x0, y0, x1, y1, stops) {
	const g = ctx.createLinearGradient(x0, y0, x1, y1);
	stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
	return g;
}
/** Centred, auto-sized, multi-line text. */
function centeredText(ctx, text, cx, cy, maxW, maxH, startSize) {
	const fitted = fitTextCached(ctx, text, maxW, maxH, startSize);
	const size = fitted.size;
	let lines = fitted.lines;
	for (let width = maxW * .95; lines.length > 1 && width > maxW * .5; width -= maxW * .05) {
		const next = wrapLines(ctx, text, width);
		if (next.length !== fitted.lines.length) break;
		lines = next;
	}
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	lines.forEach((line, i) => ctx.fillText(line, cx, cy + (i - (lines.length - 1) / 2) * size * 1.18 + size * .04));
}
/** Colour grade over the chosen scene, so photos and type always have contrast. */
function drawBackdrop(ctx, w, h, u, t) {
	ctx.save();
	ctx.fillStyle = linear(ctx, 0, 0, w, h, [
		"rgba(55,174,230,0.84)",
		"rgba(255,105,180,0.82)",
		"rgba(243, 209, 226, 0.82)"
	]);
	ctx.fillRect(0, 0, w, h);
	const cx = w / 2;
	const cy = h * .42;
	const reach = Math.hypot(w, h);
	ctx.fillStyle = "rgba(255,255,255,0.035)";
	for (let i = 0; i < 16; i++) {
		const a = i / 16 * TAU$4 + t * .04;
		ctx.beginPath();
		ctx.moveTo(cx, cy);
		ctx.arc(cx, cy, reach, a, a + TAU$4 / 34);
		ctx.closePath();
		ctx.fill();
	}
	const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .6);
	glow.addColorStop(0, "rgba(150,120,255,0.35)");
	glow.addColorStop(1, "rgba(150,120,255,0)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, w, h);
	for (let i = 0; i < 22; i++) {
		const x = i * .618034 % 1 * w;
		const y = h - (i * .381966 % 1 + t * (.008 + i % 5 * .002)) % 1 * h;
		ctx.globalAlpha = .08 + i % 4 * .035;
		ctx.fillStyle = i % 3 === 0 ? GOLD : "#ffffff";
		ctx.beginPath();
		ctx.arc(x, y, (3 + i % 4 * 2) * u, 0, TAU$4);
		ctx.fill();
	}
	ctx.restore();
}
var headingFor = (quiz) => QUIZ_TYPES.find((q) => q.id === quiz.quizType)?.heading ?? "GK QUIZ";
/** Big title shown while the host walks in and greets, before the question. */
function drawTitle(ctx, quiz, s, l) {
	const alpha = clamp01$3(s.boardIn) * (1 - clamp01$3(s.questionIn * 2));
	if (alpha <= 0) return;
	const u = l.u;
	const cx = l.portrait ? 540 * u : 736 * u;
	const cy = l.portrait ? 760 * u : 540 * u;
	const maxW = (l.portrait ? 940 : 1200) * u;
	ctx.save();
	ctx.globalAlpha = alpha;
	ctx.translate(cx, cy);
	const pop = .9 + .1 * clamp01$3(s.boardIn);
	ctx.scale(pop, pop);
	const { size, lines } = fitTextCached(ctx, headingFor(quiz), maxW, 420 * u, 190 * u);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.lineJoin = "round";
	lines.forEach((line, i) => {
		const y = (i - (lines.length - 1) / 2) * size * 1.05 - 40 * u;
		setShadow(ctx, "rgba(5,0,30,0.55)", 30 * u, 16 * u);
		ctx.strokeStyle = "#170c45";
		ctx.lineWidth = size * .14;
		ctx.strokeText(line, 0, y);
		clearShadow(ctx);
		ctx.fillStyle = linear(ctx, 0, y - size / 2, 0, y + size / 2, [
			"#fff3b0",
			"#ffc93c",
			"#ff9a1f"
		]);
		ctx.fillText(line, 0, y);
	});
	ctx.restore();
}
function drawPill(ctx, text, x, cy, u, align, fill, color, maxW) {
	const h = 64 * u;
	ctx.font = `800 ${36 * u}px ${FONT$1}`;
	const textW = Math.min(ctx.measureText(text).width, maxW - 60 * u);
	const w = textW + 60 * u;
	const left = align === "center" ? x - w / 2 : x - w;
	setShadow(ctx, "rgba(10,3,40,0.35)", 16 * u, 6 * u);
	ctx.fillStyle = linear(ctx, 0, cy - h / 2, 0, cy + h / 2, fill);
	roundRect(ctx, left, cy - h / 2, w, h, h / 2);
	ctx.fill();
	clearShadow(ctx);
	ctx.strokeStyle = "#ffffff";
	ctx.lineWidth = 4 * u;
	ctx.stroke();
	ctx.fillStyle = color;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(text, left + w / 2, cy + 2 * u, textW);
}
function drawQuestion(ctx, quiz, s, l) {
	const p = clamp01$3(s.questionIn);
	if (p <= 0) return;
	const u = l.u;
	const q = l.question;
	const explaining = s.beat?.kind === "explanation";
	const swap = explaining && s.beat ? clamp01$3((s.t - s.beat.start) / .35) : 1;
	ctx.save();
	ctx.globalAlpha = p;
	ctx.translate(0, (1 - p) * -70 * u);
	setShadow(ctx, "rgba(8,2,35,0.5)", 40 * u, 18 * u);
	ctx.fillStyle = linear(ctx, 0, q.y, 0, q.y + q.h, [
		"#ffffff",
		"#ffffff",
		"#ece6ff"
	]);
	roundRect(ctx, q.x, q.y, q.w, q.h, 46 * u);
	ctx.fill();
	clearShadow(ctx);
	ctx.strokeStyle = explaining ? GREEN : GOLD;
	ctx.lineWidth = 7 * u;
	ctx.stroke();
	ctx.save();
	ctx.globalAlpha *= swap;
	ctx.fillStyle = INK;
	centeredText(ctx, explaining ? quiz.explanation : quiz.question, q.x + q.w / 2, q.y + q.h / 2 + 14 * u, q.w - 110 * u, q.h - 70 * u, (explaining ? 58 : l.portrait ? 76 : 80) * u);
	ctx.restore();
	const half = q.w / 2 - 60 * u;
	const headingText = explaining ? "Did you know?" : headingFor(quiz);
	ctx.font = `800 ${36 * u}px ${FONT$1}`;
	const headingW = Math.min(ctx.measureText(headingText).width, half - 60 * u) + 60 * u;
	drawPill(ctx, headingText, q.x + 44 * u + headingW / 2, q.y, u, "center", explaining ? ["#5cf0ac", "#1fd47e"] : ["#ffe27a", "#ffab1f"], INK, half);
	ctx.restore();
}
function drawPhoto(ctx, quiz, key, box, u) {
	const option = quiz.imageOptions[key];
	ctx.fillStyle = linear(ctx, box.x, box.y, box.x, box.y + box.h, ["#f6f3ff", "#d9d0f7"]);
	ctx.fillRect(box.x, box.y, box.w, box.h);
	const image = option.src ? getCachedImage(option.src) : null;
	if (image && image.complete && image.naturalWidth) {
		const zoom = Math.max(.5, Math.min(2.5, option.scale || 1));
		const scale = Math.min(box.w / image.naturalWidth, box.h / image.naturalHeight) * zoom;
		const dw = image.naturalWidth * scale;
		const dh = image.naturalHeight * scale;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		const panX = Math.max(-40, Math.min(40, option.x)) / 80;
		const panY = Math.max(-40, Math.min(40, option.y)) / 80;
		const dx = dw > box.w ? (box.w - dw) * (.5 - panX) : (box.w - dw) / 2;
		const dy = dh > box.h ? (box.h - dh) * (.5 - panY) : (box.h - dh) / 2;
		ctx.drawImage(image, box.x + dx, box.y + dy, dw, dh);
		return;
	}
	ctx.fillStyle = "#8a7fb5";
	ctx.font = `800 ${46 * u}px ${FONT$1}`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(`Image ${key}`, box.x + box.w / 2, box.y + box.h / 2);
}
function drawCheck(ctx, x, y, r) {
	setShadow(ctx, "rgba(0,40,20,0.45)", r * .4, r * .12);
	ctx.fillStyle = linear(ctx, x, y - r, x, y + r, ["#4cf0a3", "#0fae60"]);
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$4);
	ctx.fill();
	clearShadow(ctx);
	ctx.strokeStyle = "#ffffff";
	ctx.lineWidth = r * .13;
	ctx.stroke();
	ctx.lineWidth = r * .22;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.beginPath();
	ctx.moveTo(x - r * .45, y + r * .02);
	ctx.lineTo(x - r * .12, y + r * .34);
	ctx.lineTo(x + r * .48, y - r * .3);
	ctx.stroke();
}
function drawCard(ctx, quiz, s, l, index) {
	const key = OPTION_KEYS[index];
	const p = clamp01$3(s.optionsIn[index]);
	if (p <= 0) return;
	const u = l.u;
	const card = l.cards[index];
	const isCorrect = key === quiz.correct;
	const reveal = clamp01$3(s.reveal);
	const win = isCorrect ? reveal : 0;
	const lose = isCorrect ? 0 : reveal;
	const reading = s.beat?.kind === "read-option" && s.beat.option === key ? clamp01$3((s.t - s.beat.start) / .25) : 0;
	const color = BADGE_COLORS[index];
	const radius = 38 * u;
	const scale = .82 + .18 * p + Math.sin(p * Math.PI) * .06 + reading * .035 + win * (.035 + Math.sin(s.t * 6) * .006) - lose * .025;
	ctx.save();
	ctx.globalAlpha = clamp01$3(p * 1.5);
	ctx.translate(card.x + card.w / 2, card.y + card.h / 2 + (1 - p) * 80 * u);
	ctx.scale(scale, scale);
	ctx.translate(-(card.x + card.w / 2), -(card.y + card.h / 2));
	if (win > 0) setShadow(ctx, "rgba(31,212,126,0.95)", 56 * u * win);
	else if (reading > 0) setShadow(ctx, color, 50 * u * reading);
	else setShadow(ctx, "rgba(8,2,35,0.5)", 30 * u, 14 * u);
	ctx.fillStyle = "#ffffff";
	roundRect(ctx, card.x, card.y, card.w, card.h, radius);
	ctx.fill();
	clearShadow(ctx);
	const f = FRAME * u;
	const photo = {
		x: card.x + f,
		y: card.y + f,
		w: card.w - f * 2,
		h: card.h - f * 2
	};
	ctx.save();
	roundRect(ctx, photo.x, photo.y, photo.w, photo.h, radius - f);
	ctx.clip();
	drawPhoto(ctx, quiz, key, photo, u);
	const label = quiz.imageOptions[key].label.trim();
	if (label && reveal <= 0) {
		const scrimH = 130 * u;
		const top = photo.y + photo.h - scrimH;
		ctx.fillStyle = linear(ctx, 0, top, 0, photo.y + photo.h, win > .5 ? [
			"rgba(5,110,60,0)",
			"rgba(5,120,66,0.88)",
			"rgba(5,110,60,0.97)"
		] : [
			"rgba(14,6,45,0)",
			"rgba(14,6,45,0.72)",
			"rgba(14,6,45,0.92)"
		]);
		ctx.fillRect(photo.x, top, photo.w, scrimH);
		ctx.fillStyle = "#ffffff";
		centeredText(ctx, label, photo.x + photo.w / 2, photo.y + photo.h - 48 * u, photo.w - 48 * u, 78 * u, 50 * u);
	}
	if (lose > 0) {
		ctx.fillStyle = `rgba(20,10,55,${.66 * lose})`;
		ctx.fillRect(photo.x, photo.y, photo.w, photo.h);
	}
	if (win >= 1) {
		const sweep = s.t % 1.8 / 1.8 * 2.4 - .7;
		const x = photo.x + photo.w * sweep;
		ctx.fillStyle = linear(ctx, x - 90 * u, photo.y, x + 90 * u, photo.y + 70 * u, [
			"rgba(255,255,255,0)",
			"rgba(255,255,255,0.38)",
			"rgba(255,255,255,0)"
		]);
		ctx.fillRect(photo.x, photo.y, photo.w, photo.h);
	}
	ctx.restore();
	ctx.strokeStyle = "rgba(29,17,71,0.14)";
	ctx.lineWidth = 2 * u;
	roundRect(ctx, photo.x, photo.y, photo.w, photo.h, radius - f);
	ctx.stroke();
	if (win > 0 || reading > 0) {
		ctx.strokeStyle = win > 0 ? GREEN : color;
		ctx.lineWidth = 12 * u;
		roundRect(ctx, card.x, card.y, card.w, card.h, radius);
		ctx.stroke();
	}
	const br = 40 * u;
	const bx = card.x + 52 * u;
	const by = card.y + 52 * u;
	ctx.globalAlpha *= 1 - lose * .45;
	setShadow(ctx, "rgba(8,2,35,0.45)", 14 * u, 5 * u);
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.arc(bx, by, br, 0, TAU$4);
	ctx.fill();
	clearShadow(ctx);
	ctx.strokeStyle = "#ffffff";
	ctx.lineWidth = 6 * u;
	ctx.stroke();
	ctx.fillStyle = "#ffffff";
	ctx.font = `800 ${48 * u}px ${FONT$1}`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(key, bx, by + 3 * u);
	if (win > 0) drawCheck(ctx, card.x + card.w - 58 * u, card.y + 58 * u, 48 * u * (win + Math.sin(win * Math.PI) * .25));
	ctx.restore();
}
/** Background grade, title, question and the four answer cards. */
function drawImageScene(ctx, quiz, s, w, h) {
	const l = getImageLayout(w, h);
	drawBackdrop(ctx, w, h, l.u, s.t);
	drawTitle(ctx, quiz, s, l);
	drawQuestion(ctx, quiz, s, l);
	const order = OPTION_KEYS.map((_, i) => i).sort((a, b) => Number(OPTION_KEYS[a] === quiz.correct) - Number(OPTION_KEYS[b] === quiz.correct));
	for (const i of order) drawCard(ctx, quiz, s, l, i);
}
function drawImageStatus(ctx, quiz, s, w, h) {
	const l = getImageLayout(w, h);
	const { x, y, r } = l.status;
	const u = l.u;
	ctx.save();
	ctx.translate(x, y);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	if (s.countdown != null && s.countdown > 0 && s.beat?.kind === "countdown") {
		const left = 1 - clamp01$3((s.t - s.beat.start) / s.beat.dur);
		const color = left > .4 ? GOLD : left > .2 ? "#ff8a2a" : CORAL;
		setShadow(ctx, "rgba(8,2,35,0.55)", 30 * u, 12 * u);
		ctx.fillStyle = "#1d1147";
		ctx.beginPath();
		ctx.arc(0, 0, r, 0, TAU$4);
		ctx.fill();
		clearShadow(ctx);
		ctx.lineWidth = r * .15;
		ctx.lineCap = "round";
		ctx.strokeStyle = "rgba(255,255,255,0.16)";
		ctx.beginPath();
		ctx.arc(0, 0, r * .82, 0, TAU$4);
		ctx.stroke();
		ctx.strokeStyle = color;
		ctx.beginPath();
		ctx.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU$4 * left);
		ctx.stroke();
		const beat = 1.22 - Math.min(1, s.countdownPulse * 3) * .22;
		ctx.scale(beat, beat);
		ctx.fillStyle = "#ffffff";
		ctx.font = `800 ${r * .98}px ${FONT$1}`;
		ctx.fillText(String(s.countdown), 0, r * .07);
	} else if (s.reveal > 0) {
		const p = clamp01$3(s.reveal);
		const pop = p + Math.sin(p * Math.PI) * .18;
		ctx.scale(pop, pop);
		setShadow(ctx, "rgba(31,212,126,0.8)", 45 * u);
		ctx.fillStyle = linear(ctx, 0, -r, 0, r, ["#4cf0a3", "#0c9c56"]);
		ctx.beginPath();
		ctx.arc(0, 0, r, 0, TAU$4);
		ctx.fill();
		clearShadow(ctx);
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = 10 * u;
		ctx.stroke();
		ctx.fillStyle = "#ffffff";
		ctx.font = `800 ${r * 1.15}px ${FONT$1}`;
		ctx.fillText(quiz.correct, 0, r * .08);
	}
	ctx.restore();
}
var MAX_IMAGE_SIDE = 2048;
/** Read an upload and shrink very large photos while preserving a usable image. */
async function readImageFile(file) {
	const dataUrl = await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? ""));
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
	const image = new Image();
	image.src = dataUrl;
	await image.decode();
	const ratio = MAX_IMAGE_SIDE / Math.max(image.naturalWidth, image.naturalHeight);
	if (!(ratio < 1)) return dataUrl;
	const canvas = document.createElement("canvas");
	canvas.width = Math.round(image.naturalWidth * ratio);
	canvas.height = Math.round(image.naturalHeight * ratio);
	const ctx = canvas.getContext("2d");
	if (!ctx) return dataUrl;
	ctx.imageSmoothingQuality = "high";
	ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", .92);
}
function Thumb({ scene, selected, onSelect }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const ctx = ref.current?.getContext("2d");
		if (!ctx) return;
		let raf = 0;
		const start = performance_default.now();
		const loop = (now) => {
			ctx.clearRect(0, 0, 320, 180);
			scene.draw(ctx, 320, 180, (now - start) / 1e3);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [scene]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onSelect,
		"aria-pressed": selected,
		"aria-label": `Use ${scene.name} background`,
		className: `group relative overflow-hidden rounded-2xl border-2 transition-transform hover:-translate-y-0.5 ${selected ? "border-primary shadow-[var(--shadow-pop)]" : "border-transparent shadow-[var(--shadow-soft)]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref,
				width: 320,
				height: 180,
				className: "block aspect-video w-full"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "absolute inset-x-0 bottom-0 flex items-center gap-1 bg-foreground/60 px-2 py-1 text-left text-[11px] font-bold leading-tight text-background",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scene.emoji }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: scene.name
				})]
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
			})
		]
	});
}
function BackgroundPicker({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-lg font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "size-5 text-primary" }), " Backgrounds"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-muted-foreground",
					children: [SCENES.length, " scenes"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Tap a scene to change the video world instantly. Lighting on the owl adapts automatically."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid max-h-[340px] grid-cols-2 gap-2 overflow-y-auto pr-1",
				children: SCENES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
					scene: s,
					selected: s.id === value,
					onSelect: () => onChange(s.id)
				}, s.id))
			})
		]
	});
}
function CharacterSelector({ value, onChange }) {
	const selected = CHARACTERS.find((c) => c.id === value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-extrabold text-foreground",
				children: "Choose Your Character"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2",
				children: CHARACTERS.map((c) => {
					const active = c.id === value;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onChange(c.id),
						className: `relative flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center transition-all ${active ? "border-primary bg-primary/10 shadow-[var(--shadow-pop)]" : "border-transparent bg-muted hover:border-border"}`,
						children: [
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl leading-none",
								children: c.emoji
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold leading-tight",
								children: c.name
							})
						]
					}, c.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-2xl bg-muted px-3 py-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold",
						children: "Selected Character:"
					}),
					" ",
					selected.name,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted-foreground",
						children: selected.personality
					})
				]
			})
		]
	});
}
function QuizTypeSelector({ value, onChange }) {
	const selected = QUIZ_TYPES.find((q) => q.id === value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-extrabold text-foreground",
				children: "Choose Quiz Type"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: QUIZ_TYPES.map((q) => {
					const active = q.id === value;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onChange(q.id),
						className: `relative flex items-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-left transition-all ${active ? "border-primary bg-primary/10 shadow-[var(--shadow-pop)]" : "border-transparent bg-muted hover:border-border"}`,
						children: [
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl leading-none",
								children: q.emoji
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold leading-tight",
								children: q.name
							})
						]
					}, q.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-2xl bg-muted px-3 py-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold",
						children: "Heading on video:"
					}),
					" \"",
					selected.heading,
					"\""
				]
			})
		]
	});
}
var IMAGE_BADGE = {
	A: "bg-[#f0528a]",
	B: "bg-[#0fb996]",
	C: "bg-[#f59e0b]",
	D: "bg-[#4f7cf7]"
};
var OPTION_TINT = {
	A: "bg-[#ff8fab]",
	B: "bg-[#4dd4ac]",
	C: "bg-[#ffc75f]",
	D: "bg-[#7aa2ff]"
};
function QuizEditor({ quiz, onChange, audio, onAudioChange, issues, orientation = "landscape" }) {
	const quizRef = (0, import_react.useRef)(quiz);
	quizRef.current = quiz;
	const photoAspect = getImagePhotoAspect(orientation);
	const set = (key, value) => onChange({
		...quiz,
		[key]: value
	});
	const setOption = (key, value) => onChange({
		...quiz,
		options: {
			...quiz.options,
			[key]: value
		}
	});
	const setImageOption = (key, value) => {
		const latest = quizRef.current;
		onChange({
			...latest,
			imageOptions: {
				...latest.imageOptions,
				[key]: {
					...latest.imageOptions[key],
					...value
				}
			}
		});
	};
	const uploadImage = async (key, file) => {
		if (!file) return;
		try {
			const src = await readImageFile(file);
			setImageOption(key, {
				src,
				scale: 1,
				x: 0,
				y: 0
			});
		} catch {
			toast.error("That image couldn't be opened. Try a JPG, PNG or WebP file.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterSelector, {
				value: quiz.character,
				onChange: (id) => set("character", id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-extrabold",
					children: "Outro"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2",
					children: OUTROS.map((outro) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => set("outro", outro.id),
						className: `rounded-2xl border px-4 py-3 text-left transition ${quiz.outro === outro.id ? "border-primary bg-primary/10 ring-2 ring-primary/20" : "border-border bg-background hover:bg-muted"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-bold",
							children: outro.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: outro.description
						})]
					}, outro.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizTypeSelector, {
				value: quiz.quizType,
				onChange: (id) => set("quizType", id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-3 flex items-center gap-2 font-display text-lg font-extrabold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5 text-primary" }), " Quick presets"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "preset",
						size: "sm",
						onClick: () => onChange({
							...p.quiz,
							language: quiz.language,
							timer: quiz.timer,
							background: quiz.background,
							character: quiz.character,
							quizType: quiz.quizType
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base",
								children: p.emoji
							}),
							" ",
							p.name
						]
					}, p.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackgroundPicker, {
				value: quiz.background,
				onChange: (id) => set("background", id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-extrabold",
						children: "Quiz editor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 rounded-2xl bg-muted p-1",
						children: [["text", "Text Options"], ["image", "Image Options"]].map(([mode, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => set("answerMode", mode),
							className: `rounded-xl px-3 py-2 text-sm font-bold transition ${quiz.answerMode === mode ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground"}`,
							children: label
						}, mode))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "question",
							children: "Question"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "question",
							value: quiz.question,
							rows: 2,
							placeholder: "Enter GK question",
							onChange: (e) => set("question", e.target.value),
							className: "rounded-2xl text-base"
						})]
					}),
					quiz.answerMode === "text" ? OPTION_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: `opt-${key}`,
							children: ["Option ", key]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `grid size-10 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold text-white ${OPTION_TINT[key]}`,
								children: key
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `opt-${key}`,
								value: quiz.options[key],
								placeholder: `Answer ${key}`,
								onChange: (e) => setOption(key, e.target.value),
								className: "rounded-2xl text-base"
							})]
						})]
					}, key)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3",
						children: OPTION_KEYS.map((key) => {
							const option = quiz.imageOptions[key];
							const correct = quiz.correct === key;
							const position = `${50 - option.x * 1.25}% ${50 - option.y * 1.25}%`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `space-y-2 rounded-3xl border-2 bg-background p-2 shadow-sm transition ${correct ? "border-emerald-500 ring-4 ring-emerald-200" : "border-border"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "relative grid cursor-pointer place-items-center overflow-hidden rounded-2xl bg-muted focus-within:ring-2 focus-within:ring-primary",
												style: { aspectRatio: photoAspect },
												children: [option.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: option.src,
													alt: option.label || `Option ${key}`,
													className: "absolute inset-0 h-full w-full",
													style: {
														objectFit: "contain",
														objectPosition: position,
														transformOrigin: position,
														transform: `scale(${option.scale})`
													}
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex flex-col items-center gap-1 text-xs font-bold text-muted-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-5" }), " Upload image"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													accept: "image/*",
													"aria-label": `Upload image for option ${key}`,
													className: "absolute inset-0 cursor-pointer opacity-0",
													onChange: (e) => {
														uploadImage(key, e.target.files?.[0]);
														e.target.value = "";
													}
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `pointer-events-none absolute left-1.5 top-1.5 grid size-8 place-items-center rounded-full border-2 border-white font-display text-sm font-extrabold text-white shadow ${IMAGE_BADGE[key]}`,
												children: key
											}),
											correct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "pointer-events-none absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white shadow",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }), " Correct"]
											}),
											option.src && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Remove image ${key}`,
												onClick: () => setImageOption(key, {
													src: "",
													scale: 1,
													x: 0,
													y: 0
												}),
												className: "absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: option.label,
										placeholder: "Optional label",
										"aria-label": `Label for option ${key}`,
										onChange: (e) => setImageOption(key, { label: e.target.value }),
										className: "rounded-xl"
									}),
									option.src && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1 px-1 text-xs text-muted-foreground",
										children: [
											[
												"Zoom",
												"scale",
												.5,
												2.5,
												.05
											],
											[
												"Left / right",
												"x",
												-40,
												40,
												1
											],
											[
												"Up / down",
												"y",
												-40,
												40,
												1
											]
										].map(([name, field, min, max, step]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [name === "Zoom" ? `Zoom (${Math.round(option.scale * 100)}%)` : name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												min,
												max,
												step,
												value: option[field],
												onChange: (e) => setImageOption(key, { [field]: Number(e.target.value) }),
												className: "w-full accent-primary"
											})]
										}, field))
									})
								]
							}, key);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Correct answer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2",
							children: OPTION_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: quiz.correct === key ? "fun" : "outline",
								className: "rounded-2xl font-display text-base",
								onClick: () => set("correct", key),
								children: key
							}, key))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: quiz.category,
									onValueChange: (v) => set("category", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "rounded-2xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Difficulty" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: quiz.difficulty,
									onValueChange: (v) => set("difficulty", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "rounded-2xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: DIFFICULTIES.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: d,
										children: d
									}, d)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Language" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: quiz.language,
									onValueChange: (v) => set("language", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "rounded-2xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: LANGUAGES.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: l,
										children: l
									}, l)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Timer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: String(quiz.timer),
									onValueChange: (v) => set("timer", Number(v)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "rounded-2xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
										3,
										5,
										7,
										10
									].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: String(s),
										children: [s, " seconds"]
									}, s)) })]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl bg-muted px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "expl",
							className: "cursor-pointer",
							children: "Show explanation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "expl",
							checked: quiz.showExplanation,
							onCheckedChange: (v) => set("showExplanation", v)
						})]
					}),
					quiz.showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: quiz.explanation,
						rows: 2,
						placeholder: "That's right! Cows say moo!",
						onChange: (e) => set("explanation", e.target.value),
						className: "rounded-2xl"
					}),
					quiz.answerMode === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl bg-muted px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "show-board",
							className: "cursor-pointer",
							children: "Show board"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "show-board",
							checked: quiz.showBoard,
							onCheckedChange: (v) => set("showBoard", v)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-lg font-extrabold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music4, { className: "size-5 text-primary" }), " Audio"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Narrator voice" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: audio.voice,
							onValueChange: (v) => onAudioChange({
								...audio,
								voice: v
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "rounded-2xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: VOICE_STYLES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: v,
								children: v
							}, v)) })]
						})]
					}),
					[
						["Voice", "voiceVolume"],
						["Music", "musicVolume"],
						["Sound effects", "sfxVolume"]
					].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [Math.round(audio[key] * 100), "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							value: [audio[key] * 100],
							max: 100,
							step: 5,
							onValueChange: ([v]) => onAudioChange({
								...audio,
								[key]: (v ?? 0) / 100
							})
						})]
					}, key)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl bg-muted px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "music",
							className: "cursor-pointer",
							children: "Background music"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "music",
							checked: audio.music,
							onCheckedChange: (v) => onAudioChange({
								...audio,
								music: v
							})
						})]
					})
				]
			}),
			issues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-extrabold",
					children: "Checks"
				}), issues.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `flex items-start gap-2 rounded-2xl px-3 py-2 text-sm ${i.level === "error" ? "bg-destructive/10 text-destructive" : "bg-accent/60 text-accent-foreground"}`,
					children: [i.level === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 size-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0" }), i.message]
				}, idx))]
			})
		]
	});
}
var TAU$3 = Math.PI * 2;
function poseToLook(s, t) {
	const idleB = Math.sin(t * 3.1) * .5 + .5;
	const blink = Math.sin(t * 1.7) > .985 || Math.sin(t * 2.9 + 1.3) > .99 ? .1 : 1;
	const look = {
		bounce: idleB * .02,
		tilt: Math.sin(t * 1.4) * .03,
		armL: .25 + Math.sin(t * 2.4) * .06,
		armR: .25 + Math.sin(t * 2.4 + 1) * .06,
		handLUp: 0,
		handRUp: 0,
		eyeOpen: blink,
		eyeScale: 1,
		pupilX: 0,
		pupilY: 0,
		browL: 0,
		browR: 0,
		mouth: "smile",
		mouthOpen: 0,
		sweat: s.sweat,
		shakeX: s.shake ? Math.sin(t * 34) * s.shake * .012 : 0,
		legPhase: 0,
		spin: 0,
		gesture: s.pose
	};
	switch (s.lookAt) {
		case "viewer":
			look.pupilX = Math.sin(t * .7) * .08;
			break;
		case "board":
			look.pupilX = -.45;
			break;
		case "up":
			look.pupilY = -.4;
			look.pupilX = -.2;
			break;
		case "A":
			look.pupilX = -.5;
			look.pupilY = -.15;
			break;
		case "B":
			look.pupilX = -.3;
			look.pupilY = -.15;
			break;
		case "C":
			look.pupilX = -.5;
			look.pupilY = .25;
			break;
		case "D":
			look.pupilX = -.3;
			look.pupilY = .25;
	}
	switch (s.pose) {
		case "walk":
			look.legPhase = t * 9;
			look.bounce = Math.abs(Math.sin(t * 9)) * .05;
			look.armL = .5 + Math.sin(t * 9) * .5;
			look.armR = .5 - Math.sin(t * 9) * .5;
			break;
		case "wave":
			look.armR = 2.3 + Math.sin(t * 9) * .35;
			look.handRUp = 1;
			look.mouth = "big";
			look.bounce = Math.abs(Math.sin(t * 4)) * .035;
			break;
		case "point-board":
		case "point-option":
			look.armR = 1.75;
			look.handRUp = 1;
			look.mouth = "small";
			look.browL = -.1;
			look.bounce = Math.abs(Math.sin(t * 4.2)) * .02;
			break;
		case "think":
			look.armR = 2.05;
			look.handRUp = 1;
			look.browL = .28;
			look.browR = .14;
			look.mouth = "wavy";
			look.pupilY = -.35;
			break;
		case "confident":
			look.armL = 1.35;
			look.armR = 1.35;
			look.mouth = "grin";
			look.tilt = .09;
			look.bounce = Math.abs(Math.sin(t * 3.4)) * .03;
			break;
		case "unsure":
			look.browL = -.26;
			look.browR = -.26;
			look.eyeScale = 1.12;
			look.mouth = "wavy";
			look.legPhase = t * 12;
			break;
		case "nervous":
			look.armL = 1.9;
			look.armR = 1.9;
			look.handLUp = 1;
			look.handRUp = 1;
			look.browL = -.3;
			look.browR = -.3;
			look.eyeScale = 1.2;
			look.mouth = "wavy";
			break;
		case "shocked":
			look.armL = 2.7;
			look.armR = 2.7;
			look.handLUp = 1;
			look.handRUp = 1;
			look.eyeScale = 1.6;
			look.browL = -.45;
			look.browR = -.45;
			look.mouth = "o";
			look.mouthOpen = 1;
			look.bounce = Math.abs(Math.sin(t * 12)) * .05;
			break;
		case "celebrate":
			look.armL = 2.55 + Math.sin(t * 10) * .25;
			look.armR = 2.55 - Math.sin(t * 10) * .25;
			look.handLUp = 1;
			look.handRUp = 1;
			look.mouth = "big";
			look.mouthOpen = .6;
			look.bounce = Math.abs(Math.sin(t * 7)) * .1;
			look.spin = Math.sin(t * 3) * .08;
			break;
		case "clap": {
			const c = Math.abs(Math.sin(t * 11));
			look.armL = 1.5 + c * .4;
			look.armR = 1.5 + c * .4;
			look.handLUp = 1;
			look.handRUp = 1;
			look.mouth = "big";
			look.bounce = Math.abs(Math.sin(t * 5.5)) * .05;
			break;
		}
		default: look.mouth = "smile";
	}
	if (s.speaking) {
		const v = (Math.sin(t * 17) + Math.sin(t * 26.4) * .6) * .5 + .5;
		look.mouthOpen = Math.max(look.mouthOpen, .15 + v * .75);
		look.mouth = look.mouth === "smile" ? "big" : look.mouth;
		look.browL += Math.sin(t * 5) * .06;
		look.browR += Math.sin(t * 5 + .7) * .06;
	}
	if (s.reaction === "curious") look.tilt += .13;
	if (s.reaction === "shy") look.tilt -= .1;
	if (s.reaction === "sleepy") look.eyeOpen = Math.min(look.eyeOpen, .5);
	return look;
}
var C = {
	light: "#d9bcff",
	mid: "#9c6ae8",
	dark: "#5b32a8",
	deep: "#3a1d75",
	cream: "#fff8ea",
	tan: "#f4d5ac",
	gold: "#ffd35a",
	orange: "#f59a1b",
	navy: "#241a4d"
};
function radial(ctx, x, y, r, stops, fx = x, fy = y) {
	const g = ctx.createRadialGradient(fx, fy, 0, x, y, r);
	stops.forEach(([at, color]) => g.addColorStop(at, color));
	return g;
}
function vertical(ctx, y0, y1, top, bottom) {
	const g = ctx.createLinearGradient(0, y0, 0, y1);
	g.addColorStop(0, top);
	g.addColorStop(1, bottom);
	return g;
}
function oval$1(ctx, x, y, rx, ry, angle = 0) {
	ctx.beginPath();
	ctx.ellipse(x, y, rx, ry, angle, 0, TAU$3);
}
/** Round head flowing into a plump body. */
function bodyPath(ctx) {
	ctx.beginPath();
	ctx.moveTo(0, -.99);
	ctx.bezierCurveTo(.26, -.995, .43, -.86, .425, -.67);
	ctx.bezierCurveTo(.42, -.56, .385, -.52, .405, -.4);
	ctx.bezierCurveTo(.45, -.17, .29, -.06, 0, -.06);
	ctx.bezierCurveTo(-.29, -.06, -.45, -.17, -.405, -.4);
	ctx.bezierCurveTo(-.385, -.52, -.42, -.56, -.425, -.67);
	ctx.bezierCurveTo(-.43, -.86, -.26, -.995, 0, -.99);
	ctx.closePath();
}
/** Heart-shaped owl face. */
function facePath(ctx) {
	ctx.beginPath();
	ctx.moveTo(0, -.825);
	ctx.bezierCurveTo(.08, -.945, .365, -.93, .36, -.7);
	ctx.bezierCurveTo(.358, -.53, .2, -.44, 0, -.425);
	ctx.bezierCurveTo(-.2, -.44, -.358, -.53, -.36, -.7);
	ctx.bezierCurveTo(-.365, -.93, -.08, -.945, 0, -.825);
	ctx.closePath();
}
function drawFoot(ctx, x, swing) {
	const fx = x + swing * .8;
	ctx.lineCap = "round";
	ctx.strokeStyle = C.orange;
	ctx.lineWidth = .055;
	ctx.beginPath();
	ctx.moveTo(x, -.13);
	ctx.lineTo(fx, -.03);
	ctx.stroke();
	[
		-1,
		0,
		1
	].forEach((i) => {
		const tx = fx + i * .058;
		const ty = -.008 + (i === 0 ? .008 : 0);
		ctx.strokeStyle = "#e8840f";
		ctx.lineWidth = .046;
		ctx.beginPath();
		ctx.moveTo(fx, -.032);
		ctx.lineTo(tx, ty);
		ctx.stroke();
		ctx.strokeStyle = "#ffbe45";
		ctx.lineWidth = .026;
		ctx.beginPath();
		ctx.moveTo(fx, -.037);
		ctx.lineTo(tx, ty - .006);
		ctx.stroke();
	});
}
/** Layered ear tuft; `side` is -1 (left) or 1 (right). */
function drawTuft(ctx, side) {
	ctx.save();
	ctx.scale(side, 1);
	const feather = (tipX, tipY, baseX, baseY, fill) => {
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.moveTo(baseX - .13, baseY - .03);
		ctx.quadraticCurveTo(tipX - .14, tipY + .005, tipX, tipY);
		ctx.quadraticCurveTo(tipX - .01, tipY + .12, baseX + .02, baseY + .1);
		ctx.closePath();
		ctx.fill();
	};
	feather(.47, -.95, .33, -.89, C.deep);
	feather(.43, -1.06, .29, -.92, vertical(ctx, -1.06, -.82, C.mid, C.dark));
	feather(.37, -1.01, .27, -.92, "rgba(217,188,255,0.55)");
	ctx.restore();
}
/**
* One wing, hanging from the shoulder. `angle` is how far it is lifted:
* positive swings away from the body, negative folds across the chest.
*/
function drawWing(ctx, side, angle, spread, reach = true) {
	const out = reach ? Math.max(0, Math.min(1, (angle - 1.2) / 1)) * .085 : 0;
	ctx.save();
	ctx.translate(side * (.315 + out), -.47);
	ctx.scale(side, 1);
	ctx.rotate(-angle);
	const shape = () => {
		ctx.beginPath();
		ctx.moveTo(-.045, -.035);
		ctx.bezierCurveTo(.09, -.07, .17, .09, .135, .235);
		ctx.quadraticCurveTo(.14 + spread * .04, .315, .075, .29);
		ctx.quadraticCurveTo(.075 + spread * .02, .385, .015, .32);
		ctx.quadraticCurveTo(-.025, .38 + spread * .015, -.055, .285);
		ctx.bezierCurveTo(-.105, .18, -.095, .02, -.045, -.035);
		ctx.closePath();
	};
	ctx.save();
	ctx.translate(-.018, .014);
	shape();
	ctx.fillStyle = "rgba(35,12,80,0.28)";
	ctx.fill();
	ctx.restore();
	shape();
	const g = ctx.createLinearGradient(-.08, -.03, .14, .36);
	g.addColorStop(0, C.mid);
	g.addColorStop(.55, "#7a47cb");
	g.addColorStop(1, C.deep);
	ctx.fillStyle = g;
	ctx.fill();
	ctx.strokeStyle = "rgba(58,29,117,0.7)";
	ctx.lineWidth = .008;
	ctx.stroke();
	ctx.lineCap = "round";
	ctx.strokeStyle = "rgba(230,210,255,0.55)";
	ctx.lineWidth = .011;
	[
		[
			.085,
			.12,
			.075,
			.245
		],
		[
			.025,
			.15,
			.015,
			.275
		],
		[
			-.035,
			.13,
			-.04,
			.235
		]
	].forEach(([x0, y0, x1, y1]) => {
		ctx.beginPath();
		ctx.moveTo(x0, y0);
		ctx.quadraticCurveTo(x0 + .012, (y0 + y1) / 2, x1, y1);
		ctx.stroke();
	});
	oval$1(ctx, .015, .035, .055, .04, .6);
	ctx.fillStyle = "rgba(255,255,255,0.2)";
	ctx.fill();
	ctx.restore();
}
/** Wing angles for each pose. Poses not listed use the shared arm values. */
function wingAngles(look) {
	switch (look.gesture) {
		case "point-board":
		case "point-option": return [2.15, .2];
		case "think": return [.2, -1.55];
		case "clap": {
			const fold = -(.85 + (look.armL - 1.5) * 1.4);
			return [fold, fold];
		}
		case "nervous": return [-.8 + look.shakeX * 8, -.8 - look.shakeX * 8];
		case "confident": return [.75, .75];
		default: return [look.armL - .1, look.armR - .1];
	}
}
function drawEye(ctx, side, look) {
	const x = side * .165;
	const y = -.672;
	const r = .116 * (1 + (look.eyeScale - 1) * .3);
	const pupilScale = look.eyeScale > 1.3 ? .78 : 1;
	oval$1(ctx, x, y, r + .014, r + .014);
	ctx.fillStyle = vertical(ctx, y - r, y + r, C.dark, C.mid);
	ctx.fill();
	if (look.eyeOpen <= .3) {
		oval$1(ctx, x, y, r, r);
		ctx.fillStyle = vertical(ctx, y - r, y + r, "#f7e3c4", C.cream);
		ctx.fill();
		ctx.strokeStyle = C.deep;
		ctx.lineWidth = .022;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.arc(x, y - r * .35, r * .7, Math.PI * .18, Math.PI * .82);
		ctx.stroke();
		return;
	}
	ctx.save();
	oval$1(ctx, x, y, r, r);
	ctx.fillStyle = radial(ctx, x, y, r, [
		[0, "#ffffff"],
		[.75, "#ffffff"],
		[1, "#dcd3f2"]
	]);
	ctx.fill();
	ctx.clip();
	const ix = x + look.pupilX * r * .5;
	const iy = y + look.pupilY * r * .5 + r * .04;
	const ir = r * .7 * pupilScale;
	oval$1(ctx, ix, iy, ir, ir);
	ctx.fillStyle = radial(ctx, ix, iy, ir, [
		[0, "#ffc94d"],
		[.65, "#e8860c"],
		[1, "#7a3b06"]
	], ix, iy + ir * .45);
	ctx.fill();
	oval$1(ctx, ix, iy, ir * .66, ir * .66);
	ctx.fillStyle = "#170c2e";
	ctx.fill();
	ctx.fillStyle = "#ffffff";
	oval$1(ctx, ix - ir * .34, iy - ir * .36, ir * .27, ir * .3, -.5);
	ctx.fill();
	oval$1(ctx, ix + ir * .34, iy + ir * .3, ir * .11, ir * .11);
	ctx.fill();
	ctx.fillStyle = vertical(ctx, y - r, y - r * .3, "rgba(60,30,110,0.32)", "rgba(60,30,110,0)");
	ctx.fillRect(x - r, y - r, r * 2, r);
	if (look.eyeOpen < .98) {
		const lid = y - r + (1 - look.eyeOpen) * r * 2;
		ctx.fillStyle = "#b18ae6";
		ctx.fillRect(x - r, y - r, r * 2, lid - (y - r));
		ctx.fillStyle = C.dark;
		ctx.fillRect(x - r, lid - .012, r * 2, .012);
	}
	ctx.restore();
}
function drawBrow(ctx, side, brow) {
	ctx.save();
	ctx.translate(side * .175, -.842 - brow * .035);
	ctx.rotate(brow * side * .8);
	ctx.scale(side, 1);
	ctx.fillStyle = C.deep;
	ctx.beginPath();
	ctx.moveTo(-.095, .006);
	ctx.quadraticCurveTo(.005, -.062, .125, -.022);
	ctx.quadraticCurveTo(.012, -.024, -.095, .006);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
}
/** The beak is the only mouth: expression comes from its shape. */
function drawBeak(ctx, look) {
	const open = look.mouth === "o" ? 1 : look.mouthOpen;
	const w = .058 * (look.mouth === "big" || look.mouth === "grin" ? 1.14 : look.mouth === "o" ? .85 : 1);
	ctx.save();
	ctx.translate(0, -.578);
	if (look.mouth === "wavy") ctx.rotate(.12);
	if (open > .1) {
		const depth = .045 + open * .085;
		ctx.beginPath();
		ctx.moveTo(-w * .85, .012);
		ctx.bezierCurveTo(-w * .75, depth, w * .75, depth, w * .85, .012);
		ctx.closePath();
		ctx.fillStyle = "#7c1f3d";
		ctx.fill();
		ctx.save();
		ctx.clip();
		oval$1(ctx, 0, depth * .82, w * .55, depth * .3);
		ctx.fillStyle = "#ff7f9b";
		ctx.fill();
		ctx.restore();
		ctx.strokeStyle = "#d9740c";
		ctx.lineWidth = .014;
		ctx.beginPath();
		ctx.moveTo(-w * .85, .012);
		ctx.bezierCurveTo(-w * .75, depth, w * .75, depth, w * .85, .012);
		ctx.stroke();
	}
	ctx.beginPath();
	ctx.moveTo(-w, 0);
	ctx.bezierCurveTo(-w * .6, -.034, w * .6, -.034, w, 0);
	ctx.quadraticCurveTo(w * .42, .018, 0, .062);
	ctx.quadraticCurveTo(-w * .42, .018, -w, 0);
	ctx.closePath();
	ctx.fillStyle = vertical(ctx, -.03, .06, "#ffe08a", C.orange);
	ctx.fill();
	ctx.strokeStyle = "rgba(160,80,10,0.55)";
	ctx.lineWidth = .006;
	ctx.stroke();
	oval$1(ctx, -w * .28, -.008, w * .3, .008, -.25);
	ctx.fillStyle = "rgba(255,255,255,0.7)";
	ctx.fill();
	ctx.restore();
}
function drawCap(ctx, look) {
	ctx.save();
	ctx.translate(.015, -1.005);
	ctx.rotate(.05);
	ctx.beginPath();
	ctx.moveTo(-.18, -.02);
	ctx.quadraticCurveTo(-.19, .055, -.17, .065);
	ctx.quadraticCurveTo(0, .03, .17, .065);
	ctx.quadraticCurveTo(.19, .055, .18, -.02);
	ctx.closePath();
	ctx.fillStyle = vertical(ctx, -.02, .065, "#1a1238", "#3d2f74");
	ctx.fill();
	const board = (drop) => {
		ctx.beginPath();
		ctx.moveTo(-.3, -.03 + drop);
		ctx.lineTo(0, -.11 + drop);
		ctx.lineTo(.3, -.03 + drop);
		ctx.lineTo(0, .04 + drop);
		ctx.closePath();
	};
	ctx.lineJoin = "round";
	ctx.lineWidth = .014;
	board(.022);
	ctx.fillStyle = "#120c2b";
	ctx.strokeStyle = "#120c2b";
	ctx.fill();
	ctx.stroke();
	board(0);
	const g = ctx.createLinearGradient(-.3, -.1, .3, .04);
	g.addColorStop(0, "#5a48a0");
	g.addColorStop(.45, "#35286c");
	g.addColorStop(1, C.navy);
	ctx.fillStyle = g;
	ctx.strokeStyle = "#6e5bb8";
	ctx.fill();
	ctx.lineWidth = .007;
	ctx.stroke();
	const swing = look.tilt * .5 + look.spin * .8 + look.bounce * .3;
	ctx.strokeStyle = C.gold;
	ctx.lineWidth = .014;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(0, -.038);
	ctx.quadraticCurveTo(.17, -.05, .255, -.012);
	ctx.quadraticCurveTo(.285, .02, .28 + swing * .3, .075);
	ctx.stroke();
	oval$1(ctx, 0, -.038, .028, .018);
	ctx.fillStyle = C.gold;
	ctx.fill();
	ctx.translate(.28 + swing * .3, .075);
	ctx.rotate(-swing);
	ctx.beginPath();
	ctx.moveTo(-.014, 0);
	ctx.lineTo(-.033, .085);
	ctx.quadraticCurveTo(0, .102, .033, .085);
	ctx.lineTo(.014, 0);
	ctx.closePath();
	ctx.fillStyle = vertical(ctx, 0, .095, C.gold, "#e99a14");
	ctx.fill();
	oval$1(ctx, 0, .003, .022, .016);
	ctx.fillStyle = "#fff0b0";
	ctx.fill();
	ctx.restore();
}
function drawBody(ctx) {
	bodyPath(ctx);
	ctx.fillStyle = radial(ctx, 0, -.5, .66, [
		[0, C.light],
		[.42, C.mid],
		[.82, "#7443c6"],
		[1, C.dark]
	], -.19, -.76);
	ctx.fill();
	ctx.save();
	bodyPath(ctx);
	ctx.clip();
	ctx.fillStyle = vertical(ctx, -.22, -.05, "rgba(45,18,95,0)", "rgba(45,18,95,0.45)");
	ctx.fillRect(-.5, -.22, 1, .2);
	ctx.strokeStyle = "rgba(236,220,255,0.22)";
	ctx.lineWidth = .013;
	ctx.lineCap = "round";
	[-1, 1].forEach((side) => {
		for (let row = 0; row < 4; row++) for (let col = 0; col < 2; col++) {
			ctx.beginPath();
			ctx.arc(side * (.29 + col * .09 - row % 2 * .03), -.44 + row * .085, .038, .15 * Math.PI, .85 * Math.PI);
			ctx.stroke();
		}
	});
	ctx.lineWidth = .045;
	const rim = ctx.createLinearGradient(-.45, 0, .45, 0);
	rim.addColorStop(0, "rgba(190,225,255,0.55)");
	rim.addColorStop(.3, "rgba(190,225,255,0)");
	rim.addColorStop(.7, "rgba(255,150,210,0)");
	rim.addColorStop(1, "rgba(255,165,215,0.75)");
	ctx.strokeStyle = rim;
	bodyPath(ctx);
	ctx.stroke();
	oval$1(ctx, -.21, -.9, .13, .05, -.55);
	ctx.fillStyle = "rgba(255,255,255,0.22)";
	ctx.fill();
	ctx.restore();
	bodyPath(ctx);
	ctx.strokeStyle = "rgba(48,22,100,0.55)";
	ctx.lineWidth = .01;
	ctx.stroke();
}
function drawBelly(ctx) {
	ctx.beginPath();
	ctx.moveTo(0, -.475);
	ctx.bezierCurveTo(.19, -.49, .29, -.34, .265, -.22);
	ctx.bezierCurveTo(.24, -.1, .11, -.08, 0, -.08);
	ctx.bezierCurveTo(-.11, -.08, -.24, -.1, -.265, -.22);
	ctx.bezierCurveTo(-.29, -.34, -.19, -.49, 0, -.475);
	ctx.closePath();
	ctx.fillStyle = radial(ctx, 0, -.27, .3, [
		[0, "#ffffff"],
		[.55, C.cream],
		[1, C.tan]
	], -.06, -.34);
	ctx.fill();
	ctx.strokeStyle = "rgba(196,138,86,0.45)";
	ctx.lineWidth = .013;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	[
		[-.09, -.35],
		[.09, -.35],
		[-.15, -.26],
		[0, -.26],
		[.15, -.26],
		[-.085, -.17],
		[.085, -.17]
	].forEach(([x, y]) => {
		ctx.beginPath();
		ctx.moveTo(x - .032, y);
		ctx.quadraticCurveTo(x, y + .045, x + .032, y);
		ctx.stroke();
	});
}
function drawFace(ctx, look) {
	ctx.save();
	ctx.translate(0, -.69);
	ctx.scale(1.07, 1.075);
	ctx.translate(0, .69);
	facePath(ctx);
	ctx.fillStyle = vertical(ctx, -.92, -.44, C.deep, "#8452d4");
	ctx.fill();
	ctx.restore();
	facePath(ctx);
	ctx.fillStyle = radial(ctx, 0, -.68, .4, [
		[0, "#ffffff"],
		[.6, C.cream],
		[1, C.tan]
	], 0, -.64);
	ctx.fill();
	[-1, 1].forEach((side) => {
		drawEye(ctx, side, look);
		drawBrow(ctx, side, side === -1 ? look.browL : look.browR);
		const cx = side * .265;
		oval$1(ctx, cx, -.535, .07, .045);
		ctx.fillStyle = radial(ctx, cx, -.535, .07, [[0, "rgba(255,105,145,0.65)"], [1, "rgba(255,105,145,0)"]]);
		ctx.fill();
	});
	drawBeak(ctx, look);
}
function drawSweat(ctx, look) {
	if (look.sweat <= 0) return;
	ctx.save();
	ctx.globalAlpha *= Math.min(1, look.sweat);
	[-1, 1].forEach((side, i) => {
		const x = side * .43;
		const y = -.8 + i * .07 + Math.abs(look.shakeX) * 2;
		ctx.beginPath();
		ctx.moveTo(x, y - .055);
		ctx.bezierCurveTo(x + .045, y, x + .035, y + .04, x, y + .04);
		ctx.bezierCurveTo(x - .035, y + .04, x - .045, y, x, y - .055);
		ctx.fillStyle = vertical(ctx, y - .055, y + .04, "#d8f4ff", "#4bb4f5");
		ctx.fill();
		oval$1(ctx, x - .012, y + .008, .007, .012);
		ctx.fillStyle = "#ffffff";
		ctx.fill();
	});
	ctx.restore();
}
/** Draw the owl. (x, y) is the point where the feet touch the floor. */
function drawOwl(ctx, x, y, size, look) {
	ctx.save();
	ctx.translate(x + look.shakeX * size, y);
	ctx.scale(size, size);
	const lift = Math.min(1, look.bounce * 8);
	oval$1(ctx, 0, .008, .42 - lift * .08, .052 - lift * .012);
	ctx.fillStyle = `rgba(20,8,50,${.26 - lift * .09})`;
	ctx.fill();
	ctx.translate(0, -look.bounce);
	ctx.rotate(look.tilt * .6 + look.spin);
	const stretch = look.bounce * .3;
	ctx.scale(1 - stretch, 1 + stretch);
	const swing = Math.sin(look.legPhase) * .05;
	drawFoot(ctx, -.135, swing);
	drawFoot(ctx, .135, -swing);
	drawTuft(ctx, -1);
	drawTuft(ctx, 1);
	drawBody(ctx);
	drawBelly(ctx);
	drawFace(ctx, look);
	drawCap(ctx, look);
	const [left, right] = wingAngles(look);
	const spread = look.handLUp || look.handRUp ? 1 : 0;
	const reach = look.gesture !== "point-board" && look.gesture !== "point-option";
	drawWing(ctx, -1, left, look.handLUp ? spread : 0, reach);
	drawWing(ctx, 1, right, look.handRUp ? spread : 0, reach);
	drawSweat(ctx, look);
	ctx.restore();
}
/** Set `accessories` to false for the plain characters. */
var CHARACTER_STYLE = { accessories: true };
var TAU$2 = Math.PI * 2;
/** Draw any built-in character at (x, y) = feet position, `size` = body height. */
function drawCharacter(ctx, id, x, y, size, look) {
	ctx.save();
	switch (id) {
		case "owl":
			drawOwl(ctx, x, y, size, look);
			break;
		case "penguin":
			drawPenguin(ctx, x, y, size, look);
			break;
		case "panda":
			drawPanda(ctx, x, y, size, look);
			break;
		case "monkey":
			drawMonkey(ctx, x, y, size, look);
			break;
		case "bear":
			drawBear(ctx, x, y, size, look);
			break;
		case "bunny":
			drawBunny(ctx, x, y, size, look);
			break;
		case "brain":
			drawBrain(ctx, x, y, size, look);
			break;
		case "egg":
			drawEgg(ctx, x, y, size, look);
			break;
		case "bulb": drawBulb(ctx, x, y, size, look);
	}
	ctx.restore();
}
/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
function shade$1(hex, amt) {
	const n = parseInt(hex.slice(1), 16);
	const target = amt > 0 ? 255 : 0;
	const k = Math.abs(amt);
	const mix = (c) => Math.round(c + (target - c) * k);
	return `rgb(${mix(n >> 16 & 255)},${mix(n >> 8 & 255)},${mix(n & 255)})`;
}
function oval(ctx, cx, cy, rx, ry, fill, rot = 0) {
	ctx.fillStyle = fill;
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU$2);
	ctx.fill();
}
var ovalPath = (ctx, cx, cy, rx, ry, rot = 0) => () => {
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU$2);
};
/** The signature 3D material: key light, core shadow, back rim light, soft outline. */
function volume(ctx, path, cx, cy, r, color, depth = .3) {
	const g = ctx.createRadialGradient(cx - r * .35, cy - r * .45, r * .05, cx, cy, r * 1.25);
	g.addColorStop(0, shade$1(color, .32));
	g.addColorStop(.52, color);
	g.addColorStop(1, shade$1(color, -depth));
	path();
	ctx.fillStyle = g;
	ctx.fill();
	ctx.save();
	path();
	ctx.clip();
	ctx.translate(-r * .055, -r * .055);
	path();
	ctx.strokeStyle = "rgba(255,244,225,0.42)";
	ctx.lineWidth = r * .075;
	ctx.stroke();
	ctx.restore();
	path();
	ctx.strokeStyle = shade$1(color, -.55);
	ctx.globalAlpha = .55;
	ctx.lineWidth = Math.max(1, r * .035);
	ctx.lineJoin = "round";
	ctx.stroke();
	ctx.globalAlpha = 1;
}
function ball(ctx, cx, cy, rx, ry, color, depth = .3, rot = 0) {
	volume(ctx, ovalPath(ctx, cx, cy, rx, ry, rot), cx, cy, Math.max(rx, ry), color, depth);
}
/** Rounded tube limb with outline and highlight. */
function limb(ctx, x0, y0, x1, y1, width, color) {
	const line = (dx, w, c) => {
		ctx.strokeStyle = c;
		ctx.lineWidth = w;
		ctx.beginPath();
		ctx.moveTo(x0 + dx, y0);
		ctx.lineTo(x1 + dx, y1);
		ctx.stroke();
	};
	ctx.lineCap = "round";
	line(0, width * 1.14, shade$1(color, -.45));
	line(0, width, color);
	line(-width * .17, width * .28, shade$1(color, .22));
}
function drawGroundShadow(ctx, w, h, alpha = .18) {
	const layer = (rx, ry, a) => {
		ctx.save();
		ctx.translate(0, 6);
		ctx.scale(1, ry / rx);
		const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
		g.addColorStop(0, `rgba(27,16,51,${a})`);
		g.addColorStop(1, "rgba(27,16,51,0)");
		oval(ctx, 0, 0, rx, rx, g);
		ctx.restore();
	};
	layer(w * .68, h * .065, alpha * 1.3);
	layer(w * .4, h * .03, alpha * 1.8);
}
/** Soft dark wash where a limb or head tucks behind another form. */
function contactShadow(ctx, cx, cy, rx, ry, rot = 0, alpha = .16) {
	ctx.save();
	ctx.globalAlpha = alpha;
	const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
	g.addColorStop(0, "#2a1810");
	g.addColorStop(1, "rgba(42,24,16,0)");
	oval(ctx, cx, cy, rx, ry, g, rot);
	ctx.restore();
}
function gloss(ctx, cx, cy, rx, ry, alpha = .45, rot = -.45) {
	oval(ctx, cx, cy, rx, ry, `rgba(255,255,255,${alpha})`, rot);
	oval(ctx, cx + rx * 1.15, cy - ry * .25, rx * .18, rx * .18, `rgba(255,255,255,${alpha})`);
}
function pawPad(ctx, cx, cy, r, color) {
	oval(ctx, cx, cy, r * .55, r * .42, color);
	[
		-1,
		0,
		1
	].forEach((i) => oval(ctx, cx + i * r * .42, cy - r * .55, r * .16, r * .15, color));
}
function drawExpressiveEyes(ctx, exL, exR, eyeY, discR, look, irisLight = "#5aa0e6", irisDark = "#1d2b52") {
	const eyeR = discR * .68 * look.eyeScale;
	[exL, exR].forEach((ex) => {
		oval(ctx, ex, eyeY + discR * .1, discR * 1.07, discR * 1.07, "rgba(43,31,74,0.16)");
		const wg = ctx.createRadialGradient(ex, eyeY - discR * .25, discR * .1, ex, eyeY, discR);
		wg.addColorStop(0, "#ffffff");
		wg.addColorStop(1, "#ece8f0");
		oval(ctx, ex, eyeY, discR, discR, wg);
		if (look.eyeOpen > .3) {
			const ry = eyeR * 1.06 * Math.min(1, look.eyeOpen);
			ctx.save();
			ovalPath(ctx, ex, eyeY, eyeR, ry)();
			ctx.fillStyle = "#ffffff";
			ctx.fill();
			ctx.clip();
			const px = ex + look.pupilX * eyeR * .55;
			const py = eyeY + look.pupilY * eyeR * .55;
			const ir = eyeR * .78;
			const ig = ctx.createRadialGradient(px, py + ir * .45, ir * .05, px, py, ir);
			ig.addColorStop(0, irisLight);
			ig.addColorStop(.65, irisDark);
			ig.addColorStop(1, "#0b0712");
			oval(ctx, px, py, ir, ir, ig);
			oval(ctx, px, py, ir * .48, ir * .52, "#0b0712");
			oval(ctx, px - ir * .3, py - ir * .34, ir * .3, ir * .3, "#ffffff");
			oval(ctx, px + ir * .32, py + ir * .3, ir * .13, ir * .13, "rgba(255,255,255,0.9)");
			oval(ctx, ex, eyeY - ry * 1.25, eyeR * 1.4, ry * .55, "rgba(40,20,60,0.18)");
			ctx.restore();
			ctx.strokeStyle = "#2a1c30";
			ctx.lineWidth = discR * .11;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.ellipse(ex, eyeY, eyeR, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
			ctx.stroke();
		} else {
			ctx.strokeStyle = "#2a1c30";
			ctx.lineWidth = discR * .15;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.arc(ex, eyeY, eyeR * .85, Math.PI * .15, Math.PI * .85);
			ctx.stroke();
		}
	});
}
function drawBrows(ctx, exL, exR, browY, discR, look, color) {
	ctx.strokeStyle = color;
	ctx.lineWidth = discR * .19;
	ctx.lineCap = "round";
	[[
		exL,
		look.browL,
		-1
	], [
		exR,
		look.browR,
		1
	]].forEach(([ex, brow, s]) => {
		ctx.save();
		ctx.translate(ex, browY - brow * discR * .35);
		ctx.rotate(brow * s);
		ctx.beginPath();
		ctx.moveTo(-discR * .52, 0);
		ctx.quadraticCurveTo(0, -discR * .3, discR * .52, 0);
		ctx.stroke();
		ctx.restore();
	});
}
/** Shared mouth: wavy when unsure, open with tongue when speaking, else a smile. */
function drawMouth(ctx, cx, y, hw, look, color) {
	ctx.strokeStyle = color;
	ctx.lineWidth = hw * .26;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.beginPath();
	if (look.mouth === "wavy") {
		ctx.moveTo(cx - hw, y + hw * .15);
		ctx.quadraticCurveTo(cx - hw * .5, y - hw * .3, cx, y + hw * .15);
		ctx.quadraticCurveTo(cx + hw * .5, y + hw * .6, cx + hw, y + hw * .15);
		ctx.stroke();
	} else if (look.mouthOpen > .25) {
		const depth = hw * (.7 + look.mouthOpen * 1.3);
		ctx.moveTo(cx - hw, y);
		ctx.quadraticCurveTo(cx, y + hw * .2, cx + hw, y);
		ctx.bezierCurveTo(cx + hw * .8, y + depth, cx - hw * .8, y + depth, cx - hw, y);
		ctx.closePath();
		ctx.fillStyle = "#6b1f38";
		ctx.fill();
		ctx.save();
		ctx.clip();
		oval(ctx, cx, y + depth * .78, hw * .6, depth * .3, "#ff7f96");
		ctx.restore();
		ctx.stroke();
	} else {
		ctx.moveTo(cx - hw, y);
		ctx.quadraticCurveTo(cx, y + hw * (.75 + look.mouthOpen), cx + hw, y);
		ctx.stroke();
	}
}
function cheekBlush(ctx, cx, cy, rx, ry, alpha = .55) {
	const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx * 1.2);
	g.addColorStop(0, `rgba(255,110,140,${alpha})`);
	g.addColorStop(1, "rgba(255,110,140,0)");
	oval(ctx, cx, cy, rx * 1.2, ry * 1.2, g);
	oval(ctx, cx - rx * .25, cy - ry * .25, rx * .14, ry * .18, "rgba(255,255,255,0.7)");
}
/** Nose with a specular dot. */
function nose(ctx, cx, cy, rx, ry, color) {
	ball(ctx, cx, cy, rx, ry, color);
	oval(ctx, cx - rx * .3, cy - ry * .35, rx * .3, ry * .22, "rgba(255,255,255,0.85)", -.3);
}
/** Small hair tuft that bounces with the walk cycle. */
function tuft(ctx, x, y, r, color, look) {
	ctx.fillStyle = color;
	[
		-1,
		0,
		1
	].forEach((i) => {
		ctx.save();
		ctx.translate(x + i * r * .22, y);
		ctx.rotate(i * .55 + Math.sin(look.legPhase) * .08);
		const len = r * (i === 0 ? 1 : .72);
		ctx.beginPath();
		ctx.moveTo(-r * .2, 0);
		ctx.quadraticCurveTo(-r * .18, -len * .75, r * .14, -len);
		ctx.quadraticCurveTo(r * .04, -len * .5, r * .2, 0);
		ctx.fill();
		ctx.restore();
	});
}
function sweatDrop(ctx, x, y, size, amount) {
	if (amount <= 0) return;
	ctx.save();
	ctx.globalAlpha = Math.min(1, amount);
	ctx.beginPath();
	ctx.moveTo(x, y - size * .045);
	ctx.bezierCurveTo(x + size * .008, y - size * .02, x + size * .028, y, x + size * .024, y + size * .012);
	ctx.arc(x, y + size * .012, size * .024, 0, Math.PI);
	ctx.bezierCurveTo(x - size * .028, y, x - size * .008, y - size * .02, x, y - size * .045);
	ctx.fillStyle = "#7fd0ff";
	ctx.fill();
	oval(ctx, x - size * .008, y + size * .008, size * .006, size * .01, "#ffffff");
	ctx.restore();
}
function sparkle(ctx, x, y, r, rot, color) {
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(rot);
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.moveTo(0, -r);
	ctx.quadraticCurveTo(0, 0, r, 0);
	ctx.quadraticCurveTo(0, 0, 0, r);
	ctx.quadraticCurveTo(0, 0, -r, 0);
	ctx.quadraticCurveTo(0, 0, 0, -r);
	ctx.fill();
	ctx.restore();
}
function drawPenguin(ctx, x, y, size, look) {
	const w = size * .58;
	const h = size;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .45 + look.spin);
	drawGroundShadow(ctx, w * .95, h);
	const waddle = Math.sin(look.legPhase);
	const sway = waddle * size * .035;
	const bottom = -size * .12;
	const top = -h * .9;
	ctx.save();
	ctx.rotate(waddle * .06);
	[-1, 1].forEach((s) => {
		const fx = s * w * .2 + sway * .6;
		ball(ctx, fx, -size * .008, size * .095, size * .036, "#f5a623", .3, s * .08);
		[
			-1,
			0,
			1
		].forEach((toe) => ball(ctx, fx + toe * size * .032, size * .018, size * .022, size * .015, "#f5a623"));
	});
	const body = () => {
		ctx.beginPath();
		ctx.moveTo(sway - w * .16, top + h * .06);
		ctx.bezierCurveTo(sway - w * .46, top + h * .16, sway - w * .58, bottom - h * .42, sway - w * .52, bottom - h * .1);
		ctx.bezierCurveTo(sway - w * .4, bottom + h * .04, sway - w * .18, bottom, sway, bottom);
		ctx.bezierCurveTo(sway + w * .18, bottom, sway + w * .4, bottom + h * .04, sway + w * .52, bottom - h * .1);
		ctx.bezierCurveTo(sway + w * .58, bottom - h * .42, sway + w * .46, top + h * .16, sway + w * .16, top + h * .06);
		ctx.bezierCurveTo(sway + w * .1, top - h * .05, sway - w * .1, top - h * .05, sway - w * .16, top + h * .06);
		ctx.closePath();
	};
	const swing = Math.sin(look.legPhase) * .22;
	const flipper = (side, angle) => {
		const len = size * .43;
		ctx.save();
		ctx.translate(sway + side * w * .47, top + h * .3);
		ctx.rotate(side * (.15 + angle * .55) - swing * side);
		const path = () => {
			ctx.beginPath();
			ctx.moveTo(-size * .055, 0);
			ctx.bezierCurveTo(-size * .13, len * .22, -size * .1, len * .8, -size * .025, len);
			ctx.quadraticCurveTo(0, len * 1.04, size * .025, len);
			ctx.bezierCurveTo(size * .1, len * .8, size * .13, len * .22, size * .055, 0);
			ctx.closePath();
		};
		volume(ctx, path, 0, len * .45, len * .55, "#2c4560", .4);
		ctx.restore();
	};
	volume(ctx, body, sway, -size * .48, size * .44, "#2c4560", .55);
	ctx.save();
	body();
	ctx.clip();
	ball(ctx, sway, bottom - h * .2, w * .35, h * .33, "#f6f7fa", .16);
	[-1, 1].forEach((s) => ball(ctx, sway + s * w * .17, top + h * .17, w * .23, h * .17, "#f8f9fc", .1, s * .16));
	oval(ctx, sway, top + h * .2, w * .2, h * .11, "#f8f9fc");
	ctx.restore();
	gloss(ctx, sway - w * .2, top + h * .06, w * .08, h * .025, .35);
	tuft(ctx, sway, top, size * .09, "#2c4560", look);
	flipper(-1, look.armL);
	flipper(1, look.armR);
	if (CHARACTER_STYLE.accessories) {
		const sy = top + h * .34;
		const flutter = Math.sin(look.legPhase * 2) * size * .015;
		limb(ctx, sway + w * .2, sy + size * .02, sway + w * .28 + flutter, sy + size * .17, size * .075, "#ef476f");
		ctx.lineCap = "round";
		[
			["#b92f52", .092],
			["#ef476f", .076],
			["#ff7d9b", .016]
		].forEach(([c, lw]) => {
			ctx.strokeStyle = c;
			ctx.lineWidth = size * lw;
			ctx.beginPath();
			ctx.moveTo(sway - w * .4, sy - size * .012);
			ctx.quadraticCurveTo(sway, sy + size * .065, sway + w * .4, sy - size * .012);
			ctx.stroke();
		});
	}
	ctx.restore();
	const eyeY = top + h * .135;
	const discR = size * .115;
	const eyeDX = w * .2;
	cheekBlush(ctx, sway - w * .31, eyeY + discR * .85, w * .065, h * .028);
	cheekBlush(ctx, sway + w * .31, eyeY + discR * .85, w * .065, h * .028);
	drawExpressiveEyes(ctx, sway - eyeDX, sway + eyeDX, eyeY, discR, look);
	drawBrows(ctx, sway - eyeDX, sway + eyeDX, eyeY - discR * 1.02, discR, look, "#8fa6bd");
	const beakW = size * .055;
	const my = eyeY + discR * .82;
	const open = size * .035 * look.mouthOpen;
	if (look.mouthOpen > .15) oval(ctx, sway, my + open * .7, beakW * .62, open, "#7a2438");
	const lower = () => {
		ctx.beginPath();
		ctx.moveTo(sway - beakW * .7, my + open);
		ctx.quadraticCurveTo(sway, my + size * .045 + open * 1.6, sway + beakW * .7, my + open);
		ctx.closePath();
	};
	volume(ctx, lower, sway, my + open, beakW, "#e8861e");
	const upper = () => {
		ctx.beginPath();
		ctx.moveTo(sway - beakW, my);
		ctx.quadraticCurveTo(sway, my + size * .04, sway + beakW, my);
		ctx.quadraticCurveTo(sway, my - size * .045, sway - beakW, my);
		ctx.closePath();
	};
	volume(ctx, upper, sway, my, beakW, "#ffac33");
	sweatDrop(ctx, sway + w * .46, top + h * .1, size, look.sweat);
}
function drawPanda(ctx, x, y, size, look) {
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .35 + look.spin * .8);
	drawGroundShadow(ctx, size * .7, size);
	const bodyR = size * .32;
	const bodyCY = -size * .42;
	const headR = size * .29;
	const headCY = -size * .82;
	const black = "#2b2b36";
	const lift = Math.abs(Math.sin(look.legPhase) * size * .018);
	[-1, 1].forEach((s) => {
		ball(ctx, s * size * .19, -size * .045 + lift, size * .12, size * .092, black, .45);
		pawPad(ctx, s * size * .19, -size * .02 + lift, size * .09, "#8d7f8c");
	});
	ball(ctx, 0, bodyCY, bodyR * 1.02, bodyR, "#f4f1ee", .2);
	const arm = (side, angle, handUp) => {
		const len = size * .24;
		ctx.save();
		ctx.translate(side * bodyR * .85, bodyCY - bodyR * .1);
		ctx.rotate(side * (angle - .2));
		limb(ctx, 0, 0, 0, len, size * .13, black);
		ball(ctx, 0, len, size * (.075 + handUp * .02), size * (.075 + handUp * .02), black, .45);
		pawPad(ctx, 0, len + size * .01, size * .07, "#8d7f8c");
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, headCY + headR * .85, headR * .85, headR * .3, 0, .3);
	[-1, 1].forEach((s) => {
		ball(ctx, s * headR * .72, headCY - headR * .78, headR * .38, headR * .38, black, .45);
		oval(ctx, s * headR * .72, headCY - headR * .8, headR * .19, headR * .19, "#4a4152");
	});
	ball(ctx, 0, headCY, headR * 1.04, headR, "#f8f5f2", .18);
	const eyeDX = headR * .42;
	const eyeY = headCY + headR * .04;
	[-1, 1].forEach((s) => ball(ctx, s * eyeDX, eyeY + headR * .02, headR * .3, headR * .39, black, .4, s * .45));
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .23, look, "#b98656", "#2b1b10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .5, headR * .24, look, black);
	cheekBlush(ctx, -headR * .64, eyeY + headR * .45, headR * .16, headR * .1);
	cheekBlush(ctx, headR * .64, eyeY + headR * .45, headR * .16, headR * .1);
	const muzzleCY = eyeY + headR * .43;
	ball(ctx, 0, muzzleCY + headR * .03, headR * .31, headR * .23, "#fffdfa", .12);
	nose(ctx, 0, muzzleCY - headR * .07, headR * .1, headR * .065, black);
	drawMouth(ctx, 0, muzzleCY + headR * .05, headR * .13, look, "#3a2a35");
	if (CHARACTER_STYLE.accessories) {
		const bx = headR * .62;
		const by = headCY - headR * .82;
		const wave = Math.sin(look.legPhase) * .12;
		ball(ctx, bx + headR * .16, by - headR * .14, headR * .2, headR * .075, "#59c46a", .3, -.8 + wave);
		ball(ctx, bx + headR * .24, by + headR * .06, headR * .19, headR * .07, "#7fd873", .3, .05 + wave);
	}
	sweatDrop(ctx, headR * 1.05, headCY - headR * .35, size, look.sweat);
}
function drawMonkey(ctx, x, y, size, look) {
	const w = size * .55;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .65 + look.spin);
	drawGroundShadow(ctx, size * .55, size, .16);
	const bodyR = size * .2;
	const bodyCY = -size * .4;
	const headR = size * .24;
	const headCY = -size * .72;
	const fur = "#a96f3c";
	const skin = "#f7ddb9";
	const tension = Math.abs(look.shakeX) + look.sweat * .6;
	const sway = Math.sin(look.legPhase * 1.8 + look.spin * 6) * (.4 + tension * .9);
	const tail = (lw, c) => {
		ctx.strokeStyle = c;
		ctx.lineWidth = lw;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(w * .18, bodyCY + bodyR * .3);
		ctx.bezierCurveTo(w * .6, bodyCY + size * (.15 + sway * .13), w * .55, bodyCY - size * (.15 - sway * .2), w * (.32 + sway * .32), bodyCY - size * (.35 + Math.abs(sway) * .16));
		ctx.stroke();
	};
	tail(size * .062, shade$1(fur, -.45));
	tail(size * .048, fur);
	tail(size * .014, shade$1(fur, .25));
	[-1, 1].forEach((s, i) => {
		const step = Math.sin(look.legPhase * 1.3 + i * Math.PI) * size * .05;
		const lx = s * w * .16;
		limb(ctx, lx, bodyCY + bodyR * .7, lx + step, 0, size * .065, fur);
		ball(ctx, lx + step, size * .008, size * .052, size * .028, skin, .2);
	});
	const arm = (side, angle, handUp) => {
		const len = size * .42;
		ctx.save();
		ctx.translate(side * bodyR * .95, bodyCY - bodyR * .1);
		ctx.rotate(side * (angle - .1));
		limb(ctx, 0, 0, 0, len, size * .067, fur);
		ball(ctx, 0, len, size * (.048 + handUp * .015), size * (.048 + handUp * .015), skin, .2);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	ball(ctx, 0, bodyCY, bodyR * .9, bodyR, fur);
	ball(ctx, 0, bodyCY + bodyR * .15, bodyR * .55, bodyR * .62, skin, .16);
	contactShadow(ctx, 0, headCY + headR * .9, headR * .75, headR * .25, 0, .25);
	[-1, 1].forEach((s) => {
		ball(ctx, s * headR * .97, headCY - headR * .05, headR * .32, headR * .32, fur);
		ball(ctx, s * headR * 1, headCY - headR * .05, headR * .2, headR * .2, "#f2b9a0", .2);
	});
	tuft(ctx, 0, headCY - headR * .9, headR * .5, fur, look);
	ball(ctx, 0, headCY, headR, headR, fur);
	const mask = () => {
		ctx.beginPath();
		ctx.moveTo(0, headCY - headR * .35);
		ctx.bezierCurveTo(headR * .45, headCY - headR * .8, headR * .98, headCY - headR * .15, headR * .6, headCY + headR * .3);
		ctx.bezierCurveTo(headR * .72, headCY + headR * .95, -headR * .72, headCY + headR * .95, -headR * .6, headCY + headR * .3);
		ctx.bezierCurveTo(-headR * .98, headCY - headR * .15, -headR * .45, headCY - headR * .8, 0, headCY - headR * .35);
	};
	volume(ctx, mask, 0, headCY, headR * .85, skin, .14);
	const eyeDX = headR * .34;
	const eyeY = headCY - headR * .03;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .23, look, "#a86a40", "#241a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .34, headR * .26, look, "#6b4020");
	const muzzleCY = headCY + headR * .38;
	cheekBlush(ctx, -headR * .5, muzzleCY, headR * .13, headR * .08);
	cheekBlush(ctx, headR * .5, muzzleCY, headR * .13, headR * .08);
	[-1, 1].forEach((s) => oval(ctx, s * headR * .06, muzzleCY - headR * .08, headR * .028, headR * .035, "#7a4a2c", s * .4));
	drawMouth(ctx, 0, muzzleCY + headR * .06, headR * .17, look, "#7a4a25");
	sweatDrop(ctx, headR * 1.05, headCY - headR * .55, size, look.sweat);
}
function drawBear(ctx, x, y, size, look) {
	ctx.translate(x + look.shakeX * size, y - look.bounce * size * .7);
	ctx.rotate(look.tilt * .3 + look.spin * .7);
	drawGroundShadow(ctx, size * .85, size, .2);
	const bodyRX = size * .37;
	const bodyRY = size * .34;
	const bodyCY = -size * .38;
	const headR = size * .27;
	const headCY = -size * .76;
	const fur = "#c4814a";
	const cream = "#fae3bf";
	const stomp = Math.abs(Math.sin(look.legPhase * .8)) * size * .015;
	ball(ctx, 0, bodyCY, bodyRX, bodyRY, fur);
	ball(ctx, 0, bodyCY + bodyRY * .15, bodyRX * .55, bodyRY * .6, cream, .16);
	[-1, 1].forEach((s) => {
		ball(ctx, s * size * .22, -size * .045 + stomp, size * .135, size * .102, fur);
		oval(ctx, s * size * .22, -size * .035 + stomp, size * .09, size * .07, cream);
		pawPad(ctx, s * size * .22, -size * .018 + stomp, size * .1, "#9a5f3a");
	});
	const arm = (side, angle, handUp) => {
		const len = size * .2;
		ctx.save();
		ctx.translate(side * bodyRX * .95, bodyCY - bodyRY * .05);
		ctx.rotate(side * (angle - .25));
		limb(ctx, 0, 0, 0, len, size * .15, fur);
		ball(ctx, 0, len, size * (.09 + handUp * .02), size * (.09 + handUp * .02), fur);
		pawPad(ctx, 0, len + size * .012, size * .085, cream);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, headCY + headR * .95, headR * .85, headR * .3, 0, .3);
	if (CHARACTER_STYLE.accessories) {
		const bandana = () => {
			ctx.beginPath();
			ctx.moveTo(-headR * .85, headCY + headR * .6);
			ctx.quadraticCurveTo(0, headCY + headR * 1.05, headR * .85, headCY + headR * .6);
			ctx.quadraticCurveTo(headR * .35, headCY + headR * 1.25, 0, headCY + headR * 1.5);
			ctx.quadraticCurveTo(-headR * .35, headCY + headR * 1.25, -headR * .85, headCY + headR * .6);
			ctx.closePath();
		};
		volume(ctx, bandana, 0, headCY + headR, headR * .8, "#3d8bfd");
		[
			[-.22, 1.1],
			[.2, 1.12],
			[0, 1.32]
		].forEach(([dx, dy]) => oval(ctx, headR * dx, headCY + headR * dy, headR * .04, headR * .04, "#ffffff"));
	}
	[-1, 1].forEach((s) => {
		ball(ctx, s * headR * .72, headCY - headR * .78, headR * .3, headR * .3, fur);
		ball(ctx, s * headR * .72, headCY - headR * .8, headR * .16, headR * .16, "#f4c9a0", .2);
	});
	ball(ctx, 0, headCY, headR * 1.05, headR, fur);
	tuft(ctx, 0, headCY - headR * .93, headR * .3, shade$1(fur, .12), look);
	const eyeDX = headR * .42;
	const eyeY = headCY - headR * .05;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .23, look, "#a86a40", "#241a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .34, headR * .28, look, "#6b3f20");
	cheekBlush(ctx, -headR * .62, eyeY + headR * .42, headR * .16, headR * .1);
	cheekBlush(ctx, headR * .62, eyeY + headR * .42, headR * .16, headR * .1);
	const muzzleCY = eyeY + headR * .47;
	ball(ctx, 0, muzzleCY, headR * .38, headR * .27, cream, .14);
	nose(ctx, 0, muzzleCY - headR * .11, headR * .11, headR * .07, "#4a2c18");
	drawMouth(ctx, 0, muzzleCY + headR * .04, headR * .13, look, "#5a3a22");
	sweatDrop(ctx, headR * 1.1, headCY - headR * .35, size, look.sweat);
}
function drawBunny(ctx, x, y, size, look) {
	const hop = Math.max(0, Math.sin(look.legPhase)) * size * .06;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size - hop);
	ctx.rotate(look.tilt * .5 + look.spin);
	const airborne = hop / (size * .06);
	drawGroundShadow(ctx, size * .4, size, .18 * (1 - airborne * .6));
	const bodyR = size * .24;
	const bodyCY = -size * .4;
	const headR = size * .27;
	const headCY = -size * .76;
	const fur = "#f7f3f8";
	[-1, 1].forEach((s) => {
		ball(ctx, s * size * .19, -size * .11 * (1 - airborne * .3), size * (.11 - airborne * .02), size * (.13 - airborne * .02), fur, .18);
		ball(ctx, s * size * .21, size * .012, size * .08, size * .033, fur, .14);
		pawPad(ctx, s * size * .21, size * .022, size * .045, "#f4b6c4");
	});
	ball(ctx, bodyR * .82, bodyCY + bodyR * .55, size * .065, size * .065, "#ffffff", .14);
	ball(ctx, 0, bodyCY, bodyR * .82, bodyR, fur, .18);
	ball(ctx, 0, bodyCY + bodyR * .2, bodyR * .48, bodyR * .55, "#fff2f4", .08);
	const arm = (side, angle, handUp) => {
		const len = size * .14;
		ctx.save();
		ctx.translate(side * bodyR * .72, bodyCY + bodyR * .05);
		ctx.rotate(side * (angle - .3));
		limb(ctx, 0, 0, 0, len, size * .065, fur);
		ball(ctx, 0, len, size * (.04 + handUp * .012), size * (.04 + handUp * .012), "#ffffff", .14);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, headCY + headR * .95, headR * .7, headR * .22, 0, .18);
	const earLift = look.eyeScale > 1.2 ? 1.15 : look.mouth === "wavy" ? .2 : .75;
	[-1, 1].forEach((s) => {
		ctx.save();
		ctx.translate(s * headR * .45, headCY - headR * .68);
		ctx.rotate(s * (.28 - earLift * .2) + Math.sin(look.legPhase * .4 + s) * .04);
		const cy = -size * .3 * (.5 + earLift * .5);
		ball(ctx, 0, cy, size * .075, size * .3, fur, .18);
		ball(ctx, 0, cy + size * .015, size * .038, size * .22, "#ffbccb", .14);
		ctx.restore();
	});
	ball(ctx, 0, headCY, headR * 1.03, headR, fur, .16);
	tuft(ctx, 0, headCY - headR * .93, headR * .32, "#ffffff", look);
	if (CHARACTER_STYLE.accessories) {
		const fx = headR * .66;
		const fy = headCY - headR * .66;
		for (let i = 0; i < 5; i++) {
			const a = i / 5 * TAU$2;
			ball(ctx, fx + Math.cos(a) * headR * .13, fy + Math.sin(a) * headR * .13, headR * .12, headR * .085, "#ff8fb1", .2, a);
		}
		ball(ctx, fx, fy, headR * .09, headR * .09, "#ffc83d");
	}
	const eyeDX = headR * .4;
	const eyeY = headCY + headR * .03;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .25, look, "#b0764e", "#2a1a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .38, headR * .26, look, "#b98a98");
	cheekBlush(ctx, -headR * .63, eyeY + headR * .4, headR * .17, headR * .1, .6);
	cheekBlush(ctx, headR * .63, eyeY + headR * .4, headR * .17, headR * .1, .6);
	ctx.strokeStyle = "rgba(150,120,140,0.5)";
	ctx.lineWidth = headR * .018;
	ctx.lineCap = "round";
	ctx.beginPath();
	[-1, 1].forEach((s) => {
		[-.03, .09].forEach((dy) => {
			ctx.moveTo(s * headR * .5, eyeY + headR * (.56 + dy));
			ctx.lineTo(s * headR * 1.08, eyeY + headR * (.52 + dy * 2));
		});
	});
	ctx.stroke();
	const noseCY = eyeY + headR * .38;
	nose(ctx, 0, noseCY, headR * .08, headR * .055, "#ff7f9b");
	drawMouth(ctx, 0, noseCY + headR * .11, headR * .11, look, "#d6607c");
	if (look.mouthOpen <= .25 && look.mouth !== "wavy") {
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(-headR * .055, noseCY + headR * .155, headR * .052, headR * .08);
		ctx.fillRect(headR * .003, noseCY + headR * .155, headR * .052, headR * .08);
	}
	sweatDrop(ctx, headR * 1.1, headCY - headR * .35, size, look.sweat);
}
function drawBrain(ctx, x, y, size, look) {
	const w = size * .86;
	const h = size * .82;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .7);
	drawGroundShadow(ctx, w * .8, size, .16);
	const cy = -size * .46;
	const pink = "#f28aa3";
	const lift = Math.abs(Math.sin(look.legPhase) * size * .02);
	[-1, 1].forEach((s) => {
		limb(ctx, s * w * .18, cy + h * .4, s * w * .18, -size * .03 + lift, size * .06, pink);
		ball(ctx, s * w * .18, -size * .008 + lift, size * .075, size * .038, pink);
	});
	const thinking = look.mouth === "wavy" && look.browL > .15;
	const arm = (side, angle, handUp) => {
		const len = size * .24;
		ctx.save();
		ctx.translate(side * w * .46, cy + h * .02);
		ctx.rotate(side * (angle - .2));
		limb(ctx, 0, 0, 0, len, size * .055, pink);
		ball(ctx, 0, len, size * (.048 + handUp * .014), size * (.048 + handUp * .014), "#ffb3c4", .2);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	if (!thinking) arm(1, look.armR, look.handRUp);
	const path = () => {
		ctx.beginPath();
		ctx.moveTo(-w * .035, cy - h * .5);
		ctx.bezierCurveTo(-w * .2, cy - h * .59, -w * .43, cy - h * .5, -w * .49, cy - h * .26);
		ctx.bezierCurveTo(-w * .56, cy - h * .16, -w * .5, cy - h * .02, -w * .43, cy + h * .08);
		ctx.bezierCurveTo(-w * .51, cy + h * .18, -w * .43, cy + h * .31, -w * .32, cy + h * .33);
		ctx.bezierCurveTo(-w * .36, cy + h * .46, -w * .2, cy + h * .51, -w * .065, cy + h * .4);
		ctx.bezierCurveTo(-w * .03, cy + h * .47, -w * .01, cy + h * .47, 0, cy + h * .42);
		ctx.bezierCurveTo(w * .06, cy + h * .51, w * .23, cy + h * .46, w * .31, cy + h * .34);
		ctx.bezierCurveTo(w * .43, cy + h * .3, w * .51, cy + h * .17, w * .44, cy + h * .07);
		ctx.bezierCurveTo(w * .53, cy - h * .03, w * .55, cy - h * .17, w * .48, cy - h * .29);
		ctx.bezierCurveTo(w * .39, cy - h * .51, w * .2, cy - h * .57, w * .035, cy - h * .5);
		ctx.bezierCurveTo(w * .015, cy - h * .57, -w * .015, cy - h * .57, -w * .035, cy - h * .5);
		ctx.closePath();
	};
	volume(ctx, path, 0, cy, w * .55, pink);
	ctx.save();
	path();
	ctx.clip();
	ctx.lineCap = "round";
	const folds = [
		[
			.07,
			-.4,
			.2,
			-.53,
			.3,
			-.35
		],
		[
			.24,
			-.27,
			.42,
			-.36,
			.44,
			-.18
		],
		[
			.08,
			-.24,
			.2,
			-.14,
			.32,
			-.23
		],
		[
			.35,
			-.08,
			.45,
			.04,
			.52,
			-.06
		],
		[
			.32,
			.2,
			.42,
			.14,
			.4,
			.3
		],
		[
			.08,
			.35,
			.2,
			.27,
			.27,
			.38
		]
	];
	[[
		pink,
		-.3,
		.028,
		0
	], [
		"#ffb8c8",
		0,
		.012,
		-.012
	]].forEach(([c, amt, lw, off]) => {
		ctx.strokeStyle = shade$1(c, amt);
		ctx.lineWidth = size * lw;
		[-1, 1].forEach((s) => {
			folds.forEach(([ax, ay, bx, by, ex, ey]) => {
				ctx.beginPath();
				ctx.moveTo(s * w * ax, cy + h * ay + size * off);
				ctx.quadraticCurveTo(s * w * bx, cy + h * by + size * off, s * w * ex, cy + h * ey + size * off);
				ctx.stroke();
			});
		});
		ctx.beginPath();
		ctx.moveTo(off * size, cy - h * .5);
		ctx.bezierCurveTo(w * .05, cy - h * .42, -w * .05, cy - h * .32, off * size, cy - h * .2);
		ctx.stroke();
	});
	ctx.restore();
	gloss(ctx, -w * .27, cy - h * .36, w * .07, h * .035);
	const eyeY = cy + h * .08;
	const discR = size * .135;
	const eyeDX = w * .19;
	cheekBlush(ctx, -w * .34, eyeY + discR * .85, w * .065, h * .033);
	cheekBlush(ctx, w * .34, eyeY + discR * .85, w * .065, h * .033);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6fb4f5", "#1a2c52");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.02, discR, look, "#a93a5c");
	drawMouth(ctx, 0, eyeY + discR * 1.05, size * .052, look, "#9c2f50");
	if (thinking) {
		limb(ctx, w * .44, cy + h * .14, w * .6, cy + h * .06, size * .055, pink);
		limb(ctx, w * .6, cy + h * .06, w * .44, cy - h * .14, size * .055, pink);
		ball(ctx, w * .43, cy - h * .16, size * .05, size * .05, "#ffb3c4", .2);
	}
	if (look.mouth === "big" && look.mouthOpen > .4) [
		[-.46, -.52],
		[.48, -.46],
		[0, -.66]
	].forEach(([sx, sy]) => sparkle(ctx, w * sx, cy + h * sy, size * .04, look.spin * 3, "#ffe27a"));
	sweatDrop(ctx, w * .54, cy - h * .38, size, look.sweat);
}
function drawEgg(ctx, x, y, size, look) {
	const wTop = size * .42;
	const wBot = size * .58;
	const h = size * .92;
	const halfTop = wTop * .78;
	const half = wBot * .68;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .6);
	drawGroundShadow(ctx, wBot * 1.3, size, .18);
	const cy = -h * .52;
	const bottom = -size * .08;
	const top = cy - h * .48;
	const gold = "#f4c23f";
	const lift = Math.abs(Math.sin(look.legPhase) * size * .018);
	[-1, 1].forEach((s) => {
		limb(ctx, s * half * .45, bottom, s * half * .45, -size * .01 + lift, size * .05, gold);
		ball(ctx, s * half * .45, size * .006 + lift, size * .07, size * .034, gold);
	});
	const arm = (side, angle, handUp) => {
		const len = size * .18;
		ctx.save();
		ctx.translate(side * half * .92, cy + h * .12);
		ctx.rotate(side * (angle - .25));
		limb(ctx, 0, 0, 0, len, size * .05, gold);
		ball(ctx, 0, len, size * (.042 + handUp * .012), size * (.042 + handUp * .012), "#ffd766", .2);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	if (CHARACTER_STYLE.accessories) {
		const wave = Math.sin(look.legPhase) * size * .012;
		limb(ctx, 0, top + size * .02, wave, top - size * .07, size * .018, "#3f9f55");
		ball(ctx, wave - size * .045, top - size * .08, size * .05, size * .025, "#62cc6c", .3, .45);
		ball(ctx, wave + size * .045, top - size * .09, size * .055, size * .028, "#7fdd7a", .3, -.5);
	}
	const egg = () => {
		ctx.beginPath();
		ctx.moveTo(0, top);
		ctx.bezierCurveTo(halfTop, top, half * 1.04, cy - h * .02, half, cy + h * .17);
		ctx.bezierCurveTo(half * .96, bottom + h * .08, -half * .96, bottom + h * .08, -half, cy + h * .17);
		ctx.bezierCurveTo(-half * 1.04, cy - h * .02, -halfTop, top, 0, top);
		ctx.closePath();
	};
	volume(ctx, egg, 0, cy + h * .02, h * .5, "#fff0cc", .24);
	gloss(ctx, -halfTop * .5, top + h * .18, wTop * .13, h * .08, .8, .55);
	[
		[
			.55,
			-.22,
			.014
		],
		[
			.68,
			-.1,
			.009
		],
		[
			-.66,
			.2,
			.012
		],
		[
			-.5,
			.29,
			.008
		]
	].forEach(([dx, dy, r]) => oval(ctx, half * dx, cy + h * dy, size * r, size * r, "rgba(214,160,70,0.45)"));
	const eyeY = cy + h * .08;
	const discR = size * .12;
	const eyeDX = half * .44;
	cheekBlush(ctx, -eyeDX * 1.55, eyeY + discR * .95, half * .16, h * .03);
	cheekBlush(ctx, eyeDX * 1.55, eyeY + discR * .95, half * .16, h * .03);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#7fdc8e", "#1c3d24");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.05, discR, look, "#c4902c");
	drawMouth(ctx, 0, eyeY + discR * 1.12, size * .048, look, "#b5651d");
	sweatDrop(ctx, half * 1.05, cy - h * .2, size, look.sweat);
}
function drawBulb(ctx, x, y, size, look) {
	const w = size * .68;
	const h = size * .88;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .6);
	drawGroundShadow(ctx, w * 1.1, size, .18);
	const pulse = .6 + .4 * Math.sin(look.legPhase * 1.4 + look.spin * 2);
	const bottom = -size * .02;
	const baseTop = bottom - h * .16;
	const cy = -h * .5;
	const top = cy - h * .46;
	const halo = ctx.createRadialGradient(0, cy, size * .05, 0, cy, w * 1.25);
	const a = .45 + pulse * .25 + (look.mouthOpen > .5 ? .15 : 0);
	halo.addColorStop(0, `rgba(255,232,120,${a})`);
	halo.addColorStop(1, "rgba(255,232,120,0)");
	oval(ctx, 0, cy, w * 1.25, w * 1.25, halo);
	const brass = "#dcae45";
	const lift = Math.abs(Math.sin(look.legPhase) * size * .02);
	[-1, 1].forEach((s) => {
		limb(ctx, s * w * .18, bottom - size * .02, s * w * .18, -size * .008 + lift, size * .05, brass);
		ball(ctx, s * w * .18, size * .006 + lift, size * .068, size * .033, brass);
	});
	const arm = (side, angle, handUp) => {
		const len = size * .18;
		ctx.save();
		ctx.translate(side * w * .5, cy + h * .1);
		ctx.rotate(side * (angle - .25));
		limb(ctx, 0, 0, 0, len, size * .05, brass);
		ball(ctx, 0, len, size * (.042 + handUp * .012), size * (.042 + handUp * .012), "#ffe27a", .2);
		ctx.restore();
	};
	arm(-1, look.armL, look.handLUp);
	arm(1, look.armR, look.handRUp);
	ball(ctx, 0, bottom - h * .015, w * .17, h * .035, "#7c7f8c");
	for (let i = 3; i >= 0; i--) {
		const ty = baseTop + h * .032 * i;
		const tw = w * (.3 - i * .022);
		const metal = ctx.createLinearGradient(-tw, 0, tw, 0);
		metal.addColorStop(0, "#8d909c");
		metal.addColorStop(.3, "#f2f3f7");
		metal.addColorStop(.65, "#a9acb8");
		metal.addColorStop(1, "#6c6f7c");
		oval(ctx, 0, ty + h * .018, tw, h * .022, metal);
	}
	const glass = () => {
		ctx.beginPath();
		ctx.moveTo(-w * .32, baseTop + h * .02);
		ctx.bezierCurveTo(-w * .62, baseTop - h * .14, -w * .62, cy - h * .1, -w * .5, cy - h * .28);
		ctx.bezierCurveTo(-w * .36, cy - h * .5, -w * .16, top, 0, top);
		ctx.bezierCurveTo(w * .16, top, w * .36, cy - h * .5, w * .5, cy - h * .28);
		ctx.bezierCurveTo(w * .62, cy - h * .1, w * .62, baseTop - h * .14, w * .32, baseTop + h * .02);
		ctx.closePath();
	};
	volume(ctx, glass, 0, cy, w * .66, "#ffdf66", .18);
	const fy = cy - h * .23;
	const glowG = ctx.createRadialGradient(0, fy, 0, 0, fy, w * .3);
	glowG.addColorStop(0, `rgba(255,255,235,${.7 + pulse * .3})`);
	glowG.addColorStop(1, "rgba(255,255,235,0)");
	oval(ctx, 0, fy, w * .3, w * .3, glowG);
	ctx.strokeStyle = "#f28c18";
	ctx.lineWidth = size * .016;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.beginPath();
	ctx.moveTo(-w * .13, fy + h * .035);
	[
		-.09,
		-.045,
		0,
		.045,
		.09,
		.13
	].forEach((px, i) => ctx.lineTo(w * px, fy + h * (i % 2 ? .035 : -.035)));
	ctx.stroke();
	gloss(ctx, -w * .31, cy - h * .25, w * .07, h * .11, .8, .5);
	if (look.mouth === "big" || pulse > .75) {
		ctx.save();
		ctx.globalAlpha = look.mouthOpen > .4 ? .95 : .4 + pulse * .4;
		for (let i = 0; i < 8; i++) {
			const ang = i / 8 * TAU$2 + look.spin * 2;
			const r1 = w * .72;
			const r2 = w * (i % 2 ? .84 : .93);
			const oy = cy - h * .1;
			limb(ctx, Math.cos(ang) * r1, oy + Math.sin(ang) * r1 * .7, Math.cos(ang) * r2, oy + Math.sin(ang) * r2 * .7, size * .018, "#ffd23f");
		}
		ctx.restore();
		sparkle(ctx, w * .56, top + h * .04, size * .035, look.spin * 3, "#fff6c8");
	}
	const eyeY = cy + h * .04;
	const discR = size * .125;
	const eyeDX = w * .23;
	cheekBlush(ctx, -w * .39, eyeY + discR * .9, w * .085, h * .03);
	cheekBlush(ctx, w * .39, eyeY + discR * .9, w * .085, h * .03);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6fb4f5", "#1a2c52");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.02, discR, look, "#c4861f");
	drawMouth(ctx, 0, eyeY + discR * 1.08, size * .05, look, "#a8561a");
	sweatDrop(ctx, w * .58, cy - h * .3, size, look.sweat);
}
var TAU$1 = Math.PI * 2;
var TEXT = "GOOD JOB! BRILLIANT KIDS";
var FONT = "'Baloo 2', 'Nunito', system-ui, sans-serif";
var LETTER_COLORS = [
	"#ff3b30",
	"#ff9500",
	"#ffcc00",
	"#34c759",
	"#00c7be",
	"#007aff",
	"#5856d6",
	"#af52de",
	"#ff2d55",
	"#64d2ff",
	"#30d158",
	"#bf5af2",
	"#ffd60a",
	"#ff453a",
	"#32ade6",
	"#0a84ff",
	"#ac8e68",
	"#ff6482",
	"#63e6be",
	"#da77f2"
];
var clamp01$2 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var easeOut$1 = (v) => 1 - Math.pow(1 - clamp01$2(v), 3);
var easeOutBack = (v) => {
	const x = clamp01$2(v) - 1;
	return 1 + 2.9 * x * x * x + 1.9 * x * x;
};
function drawRays(ctx, r, local) {
	ctx.save();
	ctx.globalAlpha = .55 * easeOut$1(local / .6);
	ctx.rotate(local * .25);
	const g = ctx.createRadialGradient(0, 0, r * .1, 0, 0, r);
	g.addColorStop(0, "rgba(255,244,190,0.95)");
	g.addColorStop(1, "rgba(255,210,90,0)");
	ctx.fillStyle = g;
	ctx.beginPath();
	for (let i = 0; i < 14; i++) {
		const a = i / 14 * TAU$1;
		ctx.moveTo(0, 0);
		ctx.arc(0, 0, r, a, a + TAU$1 / 32);
		ctx.closePath();
	}
	ctx.fill();
	ctx.restore();
}
function drawSparkle(ctx, x, y, r) {
	if (r <= 0) return;
	ctx.beginPath();
	ctx.moveTo(x, y - r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.quadraticCurveTo(x, y, x, y + r);
	ctx.quadraticCurveTo(x, y, x - r, y);
	ctx.quadraticCurveTo(x, y, x, y - r);
	ctx.fill();
}
function drawOutroTitle(ctx, local, w, h) {
	const portrait = h > w;
	const cx = w * .5;
	const cy = h * (portrait ? .2 : .19);
	ctx.save();
	ctx.translate(cx, cy);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.lineJoin = "round";
	let size = Math.min(w * (portrait ? .17 : .11), h * .2);
	ctx.font = `800 ${size}px ${FONT}`;
	const gap = size * .03;
	const measured = ctx.measureText(TEXT).width + gap * 23;
	size *= Math.min(1, w * .86 / measured);
	ctx.font = `800 ${size}px ${FONT}`;
	const widths = [...TEXT].map((ch) => ctx.measureText(ch).width + size * .03);
	const total = widths.reduce((a, b) => a + b, 0);
	drawRays(ctx, total * .72, local);
	const sweep = -total * .75 + (local - .9) % 1.6 / .7 * total * 1.5;
	let cursor = -total / 2;
	let letterColorIndex = 0;
	const letters = [...TEXT].map((ch, i) => {
		const x = cursor + widths[i] / 2;
		cursor += widths[i];
		const p = clamp01$2((local - i * .22) / .55);
		const wave = local > 1 ? Math.sin((local - 1) * 5 - i * .6) * size * .035 : 0;
		const arch = Math.pow(x / (total / 2), 2) * size * .16;
		return {
			i,
			colorIndex: ch === " " ? -1 : letterColorIndex++,
			ch,
			x,
			p,
			y: arch + wave - (1 - easeOutBack(p)) * size * 1.3,
			tilt: x / total * .16 + (1 - p) * (i % 2 ? .4 : -.4),
			scale: .3 + .7 * easeOutBack(p)
		};
	});
	const each = (paint) => {
		for (const l of letters) {
			if (l.p <= 0 || l.ch === " ") continue;
			ctx.save();
			ctx.globalAlpha = clamp01$2(l.p * 3);
			ctx.translate(l.x, l.y);
			ctx.rotate(l.tilt);
			ctx.scale(l.scale, l.scale);
			paint(l);
			ctx.restore();
		}
	};
	each(({ ch }) => {
		ctx.strokeStyle = "#3a1466";
		ctx.lineWidth = size * .26;
		ctx.shadowColor = "rgba(25,5,55,0.45)";
		ctx.shadowBlur = size * .18;
		ctx.shadowOffsetY = size * .1;
		ctx.strokeText(ch, 0, size * .1);
		ctx.shadowColor = "transparent";
		for (let d = 8; d >= 0; d--) ctx.strokeText(ch, 0, d / 8 * size * .1);
	});
	each(({ ch }) => {
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = size * .15;
		ctx.strokeText(ch, 0, 0);
	});
	each(({ ch, x, colorIndex }) => {
		ctx.strokeStyle = "#b85c00";
		ctx.lineWidth = size * .055;
		ctx.strokeText(ch, 0, 0);
		ctx.fillStyle = LETTER_COLORS[colorIndex];
		ctx.fillText(ch, 0, 0);
		if (local > .9) {
			const s = sweep - x;
			const shine = ctx.createLinearGradient(s - size * .35, -size * .2, s + size * .35, size * .2);
			shine.addColorStop(0, "rgba(255,255,255,0)");
			shine.addColorStop(.5, "rgba(255,255,255,0.9)");
			shine.addColorStop(1, "rgba(255,255,255,0)");
			ctx.fillStyle = shine;
			ctx.fillText(ch, 0, 0);
		}
	});
	const burst = clamp01$2((local - .6) / .9);
	if (burst > 0 && burst < 1) {
		ctx.globalAlpha = 1 - burst;
		for (let i = 0; i < 24; i++) {
			const a = i / 24 * TAU$1;
			const d = easeOut$1(burst) * (i % 2 ? .75 : .6) * total;
			ctx.fillStyle = [
				"#ffd83d",
				"#ff6fb5",
				"#4dd4ac",
				"#ffffff"
			][i % 4];
			drawSparkle(ctx, Math.cos(a) * d, Math.sin(a) * d * .45, size * .14);
		}
		ctx.globalAlpha = 1;
	}
	if (local > .8) {
		ctx.fillStyle = "#ffffff";
		ctx.shadowColor = "#ffe066";
		ctx.shadowBlur = size * .2;
		[
			[-.53, -.5],
			[-.3, .7],
			[-.08, -.75],
			[.2, .72],
			[.38, -.62],
			[.54, .3]
		].forEach(([sx, sy], i) => {
			const tw = Math.max(0, Math.sin(local * 4 + i * 1.9));
			drawSparkle(ctx, sx * total, sy * size, tw * size * .17);
		});
	}
	ctx.restore();
}
var TAU = Math.PI * 2;
var clamp01$1 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var OPTION_COLORS = [
	"#ff8fab",
	"#4dd4ac",
	"#ffc75f",
	"#7aa2ff"
];
var layoutCache = null;
function computeLayout(w, h) {
	const key = `${w}x${h}`;
	if (layoutCache && layoutCache.key === key) return layoutCache.layout;
	const portrait = h > w;
	let layout;
	if (!portrait) {
		const board = {
			x: w * .045,
			y: h * .07,
			w: w * .63,
			h: h * .82
		};
		const pad = board.w * .05;
		const ow = (board.w - pad * 3) / 2;
		const oh = board.h * .19;
		const oy = board.y + board.h * .5;
		layout = {
			board,
			options: OPTION_KEYS.map((_, i) => ({
				x: board.x + pad + i % 2 * (ow + pad),
				y: oy + Math.floor(i / 2) * (oh + board.h * .045),
				w: ow,
				h: oh
			})),
			owl: {
				x: w * .845,
				y: h * .93,
				size: h * .46
			},
			portrait
		};
	} else {
		const board = {
			x: w * .05,
			y: h * .06,
			w: w * .9,
			h: h * .56
		};
		const pad = board.w * .05;
		const ow = (board.w - pad * 3) / 2;
		const oh = board.h * .17;
		const oy = board.y + board.h * .52;
		layout = {
			board,
			options: OPTION_KEYS.map((_, i) => ({
				x: board.x + pad + i % 2 * (ow + pad),
				y: oy + Math.floor(i / 2) * (oh + board.h * .05),
				w: ow,
				h: oh
			})),
			owl: {
				x: w * .5,
				y: h * .97,
				size: h * .3
			},
			portrait
		};
	}
	layoutCache = {
		key,
		layout
	};
	return layout;
}
function drawStar(ctx, x, y, r, color) {
	ctx.fillStyle = color;
	ctx.beginPath();
	for (let i = 0; i < 10; i++) {
		const rad = i % 2 === 0 ? r : r * .45;
		const a = i / 10 * TAU - Math.PI / 2;
		ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
	}
	ctx.closePath();
	ctx.fill();
}
var boardBgCache = null;
function getBoardBackground(l, needsScrim, heading) {
	const b = l.board;
	const key = `${b.x}|${b.y}|${b.w}|${b.h}|${needsScrim}|${heading}`;
	if (boardBgCache && boardBgCache.key === key) return boardBgCache;
	const padX = b.w * .12;
	const padY = b.h * .28;
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.ceil(b.w + padX * 2));
	canvas.height = Math.max(1, Math.ceil(b.h + padY * 2));
	const c = canvas.getContext("2d");
	c.translate(padX, padY);
	if (needsScrim) {
		c.save();
		c.globalAlpha = .38;
		c.fillStyle = "#120a26";
		roundRect(c, -b.w * .03, -b.h * .09, b.w * 1.06, b.h * 1.18, b.h * .12);
		c.fill();
		c.restore();
	}
	c.save();
	c.shadowColor = "rgba(40,20,70,0.35)";
	c.shadowBlur = b.h * .06;
	c.shadowOffsetY = b.h * .02;
	c.fillStyle = "#ffffff";
	roundRect(c, 0, 0, b.w, b.h, b.h * .08);
	c.fill();
	c.restore();
	c.strokeStyle = "#7c5cff";
	c.lineWidth = b.h * .014;
	roundRect(c, 0, 0, b.w, b.h, b.h * .08);
	c.stroke();
	const hh = b.h * .13;
	const hg = c.createLinearGradient(b.w * .06, -hh * .42, b.w * .94, hh * .58);
	hg.addColorStop(0, "#132a5c");
	hg.addColorStop(1, "#0b1a3d");
	c.fillStyle = hg;
	roundRect(c, b.w * .06, -hh * .42, b.w * .88, hh, hh * .5);
	c.fill();
	c.fillStyle = "#ffffff";
	c.textAlign = "center";
	c.textBaseline = "middle";
	const { size } = fitTextCached(c, heading, b.w * .8, hh * .62, hh * .52);
	c.font = `800 ${size}px 'Baloo 2', 'Nunito', system-ui, sans-serif`;
	c.fillText(heading, b.w * .5, hh * .08);
	boardBgCache = {
		key,
		canvas,
		padX,
		padY
	};
	return boardBgCache;
}
function drawHeadingRibbon(ctx, b, heading) {
	const hh = b.h * .13;
	const hg = ctx.createLinearGradient(b.x + b.w * .06, b.y - hh * .42, b.x + b.w * .94, b.y + hh * .58);
	hg.addColorStop(0, "#132a5c");
	hg.addColorStop(1, "#0b1a3d");
	ctx.fillStyle = hg;
	roundRect(ctx, b.x + b.w * .06, b.y - hh * .42, b.w * .88, hh, hh * .5);
	ctx.fill();
	ctx.fillStyle = "#ffffff";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	const { size } = fitTextCached(ctx, heading, b.w * .8, hh * .62, hh * .52);
	ctx.font = `800 ${size}px 'Baloo 2', 'Nunito', system-ui, sans-serif`;
	ctx.fillText(heading, b.x + b.w * .5, b.y + hh * .08);
}
function drawBoard(ctx, quiz, s, l, t, needsScrim = false) {
	const b = l.board;
	const inP = clamp01$1(s.boardIn);
	const yOff = (1 - inP) * -l.board.h * 1.3 + Math.sin(inP * Math.PI) * -l.board.h * .04;
	ctx.save();
	ctx.globalAlpha = Math.min(1, inP * 1.5);
	ctx.translate(0, yOff);
	const heading = QUIZ_TYPES.find((q) => q.id === quiz.quizType)?.heading ?? "GK QUIZ";
	if (quiz.showBoard !== false) {
		const bg = getBoardBackground(l, needsScrim, heading);
		ctx.drawImage(bg.canvas, b.x - bg.padX, b.y - bg.padY);
	} else drawHeadingRibbon(ctx, b, heading);
	const qArea = {
		x: b.x + b.w * .06,
		y: b.y + b.h * .16,
		w: b.w * .88,
		h: b.h * .28
	};
	const qIn = clamp01$1(s.questionIn);
	if (qIn > 0) {
		ctx.save();
		const pop = .85 + qIn * .15 + Math.sin(qIn * Math.PI) * .05;
		ctx.translate(qArea.x + qArea.w / 2, qArea.y + qArea.h / 2);
		ctx.scale(pop, pop);
		ctx.globalAlpha = qIn;
		ctx.beginPath();
		ctx.rect(-qArea.w / 2, -qArea.h / 2, qArea.w, qArea.h);
		ctx.clip();
		const { size, lines } = fitTextCached(ctx, quiz.question, qArea.w, qArea.h, b.h * .13);
		ctx.fillStyle = "#2b1f4a";
		ctx.textAlign = "center";
		lines.forEach((ln, i) => {
			ctx.fillText(ln, 0, (i - (lines.length - 1) / 2) * size * 1.2);
		});
		ctx.restore();
	}
	OPTION_KEYS.forEach((key, i) => {
		const o = l.options[i];
		const p = clamp01$1(s.optionsIn[i]);
		if (p <= 0) return;
		const isCorrect = key === quiz.correct;
		const revealed = s.reveal > 0;
		const glow = s.highlight === key ? .5 + .5 * Math.sin(t * 6) : 0;
		ctx.save();
		ctx.globalAlpha = revealed && !isCorrect ? .45 : 1;
		const scale = (.7 + p * .3) * (revealed && isCorrect ? 1 + .06 * Math.min(1, s.reveal) + Math.sin(t * 7) * .015 : 1);
		ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
		ctx.scale(scale, scale);
		ctx.translate(-(o.x + o.w / 2), -(o.y + o.h / 2));
		if (glow > 0 || revealed && isCorrect) {
			ctx.shadowColor = revealed && isCorrect ? "rgba(48,209,88,0.95)" : "rgba(255,209,102,0.95)";
			ctx.shadowBlur = o.h * (.35 + glow * .35);
		}
		const cg = ctx.createLinearGradient(o.x, o.y, o.x, o.y + o.h);
		const base = revealed && isCorrect ? "#38d97a" : OPTION_COLORS[i];
		cg.addColorStop(0, base);
		cg.addColorStop(1, shade(base, -.18));
		ctx.fillStyle = cg;
		roundRect(ctx, o.x, o.y, o.w, o.h, o.h * .32);
		ctx.fill();
		ctx.shadowBlur = 0;
		ctx.strokeStyle = revealed && isCorrect ? "#0f8f45" : "rgba(255,255,255,0.85)";
		ctx.lineWidth = o.h * (revealed && isCorrect ? .07 : .04);
		roundRect(ctx, o.x, o.y, o.w, o.h, o.h * .32);
		ctx.stroke();
		const br = o.h * .3;
		ctx.fillStyle = "rgba(255,255,255,0.92)";
		ctx.beginPath();
		ctx.arc(o.x + o.h * .42, o.y + o.h / 2, br, 0, TAU);
		ctx.fill();
		ctx.fillStyle = "#2b1f4a";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.font = `800 ${br * 1.05}px 'Baloo 2', system-ui, sans-serif`;
		ctx.fillText(key, o.x + o.h * .42, o.y + o.h / 2 + br * .04);
		const tx = o.x + o.h * .82;
		const tw = o.w - o.h * 1.15 - (revealed && isCorrect ? o.h * .5 : 0);
		ctx.save();
		ctx.beginPath();
		ctx.rect(tx, o.y + o.h * .1, tw, o.h * .8);
		ctx.clip();
		const { size, lines } = fitTextCached(ctx, quiz.options[key] || "—", tw, o.h * .8, o.h * .42);
		ctx.fillStyle = "#ffffff";
		ctx.textAlign = "left";
		lines.forEach((ln, li) => {
			ctx.fillText(ln, tx, o.y + o.h / 2 + (li - (lines.length - 1) / 2) * size * 1.15);
		});
		ctx.restore();
		if (revealed && isCorrect) {
			const cx = o.x + o.w - o.h * .42;
			const cy = o.y + o.h / 2;
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(cx, cy, o.h * .26, 0, TAU);
			ctx.fill();
			ctx.strokeStyle = "#0f8f45";
			ctx.lineWidth = o.h * .075;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(cx - o.h * .13, cy);
			ctx.lineTo(cx - o.h * .03, cy + o.h * .1);
			ctx.lineTo(cx + o.h * .14, cy - o.h * .12);
			ctx.stroke();
		}
		ctx.restore();
	});
	ctx.restore();
}
function shade(hex, amt) {
	const n = parseInt(hex.slice(1), 16);
	const r = Math.max(0, Math.min(255, (n >> 16 & 255) + amt * 255));
	const g = Math.max(0, Math.min(255, (n >> 8 & 255) + amt * 255));
	const b = Math.max(0, Math.min(255, (n & 255) + amt * 255));
	return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function drawCountdown(ctx, s, w, h, l) {
	if (s.countdown == null || s.countdown <= 0) return;
	const cx = l.portrait ? w * .5 : (l.board.x + l.board.w + w) / 2;
	const cy = l.portrait ? h * .68 : h * .24;
	const pulse = s.countdownPulse;
	const scale = 1.35 - Math.min(1, pulse * 1.6) * .35 + (s.countdown === 1 ? Math.sin(pulse * 12) * .05 : 0);
	const size = Math.min(w, h) * (l.portrait ? .2 : .19);
	ctx.save();
	ctx.translate(cx, cy);
	ctx.scale(scale, scale);
	ctx.globalAlpha = .92;
	ctx.fillStyle = "rgba(43,31,74,0.35)";
	ctx.beginPath();
	ctx.arc(0, 0, size * .72, 0, TAU);
	ctx.fill();
	ctx.font = `900 ${size}px 'Baloo 2', system-ui, sans-serif`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.lineWidth = size * .09;
	ctx.strokeStyle = "#ffffff";
	ctx.strokeText(String(s.countdown), 0, size * .05);
	const g = ctx.createLinearGradient(0, -size * .5, 0, size * .5);
	g.addColorStop(0, s.countdown === 1 ? "#ff5c7a" : "#ffd166");
	g.addColorStop(1, s.countdown === 1 ? "#c9184a" : "#ff9f1c");
	ctx.fillStyle = g;
	ctx.fillText(String(s.countdown), 0, size * .05);
	ctx.restore();
}
var confetti = [];
var confettiKey = -1;
function drawCelebration(ctx, s, w, h, key) {
	if (s.celebrate <= 0 && s.reveal <= 0) {
		confetti = [];
		confettiKey = -1;
		return;
	}
	if (confettiKey !== key) {
		confettiKey = key;
		confetti = Array.from({ length: 110 }, (_, i) => ({
			x: Math.random() * w,
			y: -Math.random() * h * .6,
			vx: (Math.random() - .5) * w * .05,
			vy: h * (.12 + Math.random() * .22),
			rot: Math.random() * TAU,
			color: [
				"#ff6fb5",
				"#ffd166",
				"#4dd4ac",
				"#7aa2ff",
				"#ff9f1c"
			][i % 5],
			shape: i % 3
		}));
	}
	const dt = 1 / 60;
	ctx.save();
	for (const c of confetti) {
		c.x += c.vx * dt;
		c.y += c.vy * dt;
		c.vy += h * .12 * dt;
		c.rot += dt * 4;
		if (c.y > h + 20) {
			c.y = -20;
			c.vy = h * .12;
			c.x = Math.random() * w;
		}
		ctx.save();
		ctx.translate(c.x, c.y);
		ctx.rotate(c.rot);
		ctx.fillStyle = c.color;
		const sz = h * .014;
		if (c.shape === 0) ctx.fillRect(-sz / 2, -sz / 2, sz, sz * 1.6);
		else if (c.shape === 1) {
			ctx.beginPath();
			ctx.arc(0, 0, sz * .6, 0, TAU);
			ctx.fill();
		} else drawStar(ctx, 0, 0, sz * .9, c.color);
		ctx.restore();
	}
	ctx.restore();
}
function drawThoughtBubble(ctx, x, y, r, t) {
	ctx.save();
	ctx.globalAlpha = .9;
	ctx.fillStyle = "#ffffff";
	[
		.28,
		.45,
		1
	].forEach((f, i) => {
		ctx.beginPath();
		ctx.arc(x - (1 - f) * r * 1.4, y + (1 - f) * r * 1.6 + Math.sin(t * 3 + i) * r * .05, r * f, 0, TAU);
		ctx.fill();
	});
	ctx.fillStyle = "#2b1f4a";
	ctx.font = `800 ${r * .9}px 'Baloo 2', system-ui, sans-serif`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText("?", x, y + r * .05);
	ctx.restore();
}
var litCanvas = null;
/** Draw the selected character, then wash it with the scene's light colour so it sits in the world. */
function drawCharacterLit(ctx, characterId, x, y, size, look, tint, tintAlpha, w, h) {
	if (tintAlpha <= 0 || typeof document === "undefined") {
		drawCharacter(ctx, characterId, x, y, size, look);
		return;
	}
	if (!litCanvas) litCanvas = document.createElement("canvas");
	if (litCanvas.width !== w || litCanvas.height !== h) {
		litCanvas.width = w;
		litCanvas.height = h;
	}
	const lc = litCanvas.getContext("2d");
	if (!lc) {
		drawCharacter(ctx, characterId, x, y, size, look);
		return;
	}
	lc.setTransform(1, 0, 0, 1, 0, 0);
	lc.clearRect(0, 0, w, h);
	lc.globalCompositeOperation = "source-over";
	drawCharacter(lc, characterId, x, y, size, look);
	lc.globalCompositeOperation = "source-atop";
	lc.globalAlpha = tintAlpha;
	lc.fillStyle = tint;
	lc.fillRect(0, 0, w, h);
	lc.globalAlpha = 1;
	lc.globalCompositeOperation = "source-over";
	ctx.drawImage(litCanvas, 0, 0);
}
/** Draw one full frame. */
function drawFrame(ctx, quiz, s, w, h, runKey = 0) {
	const t = s.t;
	const l = computeLayout(w, h);
	const isOutro = s.beat?.kind === "outro";
	const image = quiz.answerMode === "image" ? getImageLayout(w, h) : null;
	const host = image ? image.character : l.owl;
	ctx.save();
	ctx.clearRect(0, 0, w, h);
	if (s.cameraZoom !== 1) {
		ctx.translate(w / 2, h / 2);
		ctx.scale(s.cameraZoom, s.cameraZoom);
		ctx.translate(-w / 2, -h / 2);
	}
	const scene = getScene(quiz.background);
	scene.draw(ctx, w, h, t);
	if (!isOutro && image) drawImageScene(ctx, quiz, s, w, h);
	else if (!isOutro) drawBoard(ctx, quiz, s, l, t, scene.dark);
	const sway = image && s.beat?.kind !== "enter" ? w * (l.portrait ? .08 : .03) : w * (l.portrait ? .22 : .12);
	const charX = isOutro ? w * .5 : host.x + s.owlX * sway;
	if (isOutro) drawOutroTitle(ctx, t - (s.beat?.start ?? 0), w, h);
	ctx.save();
	ctx.globalAlpha = clamp01$1(s.owlEnter * 1.4);
	const rim = ctx.createRadialGradient(charX, host.y - host.size * .45, host.size * .1, charX, host.y - host.size * .45, host.size * .85);
	rim.addColorStop(0, scene.light.rim);
	rim.addColorStop(1, "rgba(255,255,255,0)");
	ctx.save();
	ctx.globalAlpha *= scene.light.rimAlpha;
	ctx.fillStyle = rim;
	ctx.beginPath();
	ctx.arc(charX, host.y - host.size * .45, host.size * .85, 0, TAU);
	ctx.fill();
	ctx.restore();
	drawCharacterLit(ctx, quiz.character, charX, host.y, host.size, poseToLook(s, t), scene.light.tint, scene.light.tintAlpha, w, h);
	ctx.restore();
	if (s.pose === "think" || s.reaction === "thinking") drawThoughtBubble(ctx, charX - host.size * .42, host.y - host.size * 1.05, host.size * .11, t);
	if (!isOutro) {
		if (image) drawImageStatus(ctx, quiz, s, w, h);
		else drawCountdown(ctx, s, w, h, l);
		drawCelebration(ctx, s, w, h, runKey);
	}
	ctx.restore();
}
var NARRATION_REACTIONS = [
	"curious",
	"thinking",
	"excited",
	"detective",
	"overconfident",
	"shy",
	"confident",
	"surprised"
];
function mulberry(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 >>> 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var speakTime = (text) => Math.max(1.4, Math.min(7, text.split(/\s+/).length * .42 + .9));
/**
* Build the timeline for one quiz video.
*
* isFirstQuestion:
*   true  -> Owl entrance + intro + question
*   false -> Start directly with question
*
* This is important for CSV batch generation:
* Question 1 gets the full introduction.
* Question 2+ starts directly with the question.
*/
function buildTimeline(quiz, seed = Date.now(), isFirstQuestion = true, isLastQuestion = true) {
	const rnd = mulberry(seed);
	const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
	const beats = [];
	let t = 0;
	const push = (b) => {
		beats.push({
			...b,
			start: t
		});
		t += b.dur;
	};
	if (isFirstQuestion) {
		push({
			kind: "enter",
			dur: 1.8,
			scene: 1,
			label: "Owl enters"
		});
		const intro = pick(["Hello friends! Lets play a quiz game together!"]);
		push({
			kind: "intro",
			dur: speakTime(intro),
			say: intro,
			scene: 2,
			label: "Intro",
			reaction: "excited"
		});
	}
	push({
		kind: "question-in",
		dur: 1.1,
		scene: isFirstQuestion ? 3 : 1,
		label: "Question appears"
	});
	push({
		kind: "read-question",
		dur: speakTime(quiz.question),
		say: quiz.question,
		scene: isFirstQuestion ? 4 : 2,
		label: "Owl reads the question",
		reaction: pick(NARRATION_REACTIONS)
	});
	push({
		kind: "options-in",
		dur: 1.1,
		scene: isFirstQuestion ? 5 : 3,
		label: "Options appear"
	});
	for (const key of OPTION_KEYS) {
		const text = quiz.answerMode === "image" ? quiz.imageOptions[key]?.label.trim() ? `${key}. ${quiz.imageOptions[key].label.trim()}` : `Option ${key}.` : `${key}. ${quiz.options[key]}`;
		push({
			kind: "read-option",
			dur: Math.max(1.5, speakTime(text) * .8),
			say: text,
			option: key,
			scene: isFirstQuestion ? 6 : 4,
			label: `Reads option ${key}`,
			reaction: pick(NARRATION_REACTIONS)
		});
	}
	push({
		kind: "countdown",
		dur: quiz.timer,
		scene: isFirstQuestion ? 7 : 5,
		label: `${quiz.timer}s countdown`
	});
	push({
		kind: "reveal",
		dur: 2.2,
		say: `Yay! It's ${quiz.answerMode === "image" ? quiz.imageOptions[quiz.correct]?.label.trim() || `option ${quiz.correct}` : quiz.options[quiz.correct]}!`,
		scene: isFirstQuestion ? 9 : 7,
		label: "Answer reveal"
	});
	push({
		kind: "celebrate",
		dur: 2.6,
		scene: isFirstQuestion ? 10 : 8,
		label: "Celebration"
	});
	if (quiz.showExplanation && quiz.explanation.trim()) push({
		kind: "explanation",
		dur: speakTime(quiz.explanation),
		say: quiz.explanation,
		scene: isFirstQuestion ? 11 : 9,
		label: "Explanation"
	});
	if (isLastQuestion && quiz.outro === "good-job-clap") push({
		kind: "outro",
		dur: 8,
		scene: 12,
		label: "Good job outro",
		reaction: "excited"
	});
	return {
		beats,
		duration: t,
		seed
	};
}
var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var easeOut = (v) => 1 - Math.pow(1 - clamp01(v), 3);
function getState(tl, quiz, t) {
	const beat = tl.beats.find((b) => t >= b.start && t < b.start + b.dur) ?? tl.beats[tl.beats.length - 1] ?? null;
	const local = beat ? t - beat.start : 0;
	const p = beat ? clamp01(local / beat.dur) : 1;
	const after = (kind) => {
		const b = tl.beats.find((x) => x.kind === kind);
		return b ? clamp01((t - b.start) / b.dur) : 0;
	};
	const optionBeats = tl.beats.filter((b) => b.kind === "read-option");
	const optionsInBeat = tl.beats.find((b) => b.kind === "options-in");
	const optionsIn = OPTION_KEYS.map((_, i) => easeOut((t - (optionsInBeat.start + i * .22)) / .55));
	const state = {
		t,
		boardIn: easeOut((t - .35) / 1.2),
		questionIn: easeOut(after("question-in") * 1.4),
		optionsIn,
		highlight: null,
		countdown: null,
		countdownPulse: 0,
		reveal: 0,
		celebrate: 0,
		cameraZoom: 1,
		caption: beat?.say ?? "",
		speaking: 0,
		reaction: beat?.reaction ?? null,
		owlX: 0,
		owlEnter: easeOut(t / 1.5),
		pose: "idle",
		lookAt: "viewer",
		sweat: 0,
		shake: 0,
		beat
	};
	switch (beat?.kind) {
		case "enter":
			state.pose = p < .68 ? "walk" : "wave";
			state.owlX = -1.1 + easeOut(p / .68) * 1.1;
			state.lookAt = "viewer";
			break;
		case "intro":
			state.pose = "idle";
			state.speaking = 1;
			state.lookAt = "viewer";
			break;
		case "question-in":
			state.pose = "point-board";
			state.lookAt = "board";
			break;
		case "read-question":
			state.pose = p < .35 ? "point-board" : beat.reaction === "thinking" ? "think" : "idle";
			state.speaking = 1;
			state.lookAt = p < .6 ? "board" : "viewer";
			break;
		case "options-in":
			state.pose = "idle";
			state.lookAt = "board";
			break;
		case "read-option": {
			const idx = optionBeats.indexOf(beat);
			state.pose = "point-option";
			state.speaking = 1;
			state.highlight = beat.option ?? null;
			state.lookAt = beat.option ?? "board";
			state.owlX = -.12 + idx % 2 * .16;
			break;
		}
		case "countdown": {
			const remain = beat.dur - local;
			state.countdown = Math.ceil(remain);
			state.countdownPulse = 1 - (remain - Math.floor(remain));
			const phase = remain / beat.dur;
			if (phase > .8) {
				state.pose = "confident";
				state.lookAt = "board";
			} else if (phase > .6) {
				state.pose = "think";
				state.lookAt = "up";
			} else if (phase > .4) {
				state.pose = "unsure";
				state.lookAt = OPTION_KEYS[Math.floor(t * 3) % 4];
			} else if (phase > .2) {
				state.pose = "nervous";
				state.sweat = .6;
				state.shake = .5;
				state.lookAt = OPTION_KEYS[Math.floor(t * 6) % 4];
			} else {
				state.pose = "shocked";
				state.sweat = 1;
				state.shake = .9;
				state.cameraZoom = 1 + (1 - phase / .2) * .08;
				state.lookAt = "viewer";
			}
			break;
		}
		case "reveal":
			state.reveal = easeOut(Math.max(0, (local - .25) / .7));
			state.pose = local < .3 ? "shocked" : "celebrate";
			state.speaking = local > .4 ? 1 : 0;
			state.lookAt = quiz.correct;
			state.highlight = quiz.correct;
			break;
		case "celebrate":
			state.reveal = 1;
			state.celebrate = 1;
			state.pose = p < .5 ? "celebrate" : "clap";
			state.highlight = quiz.correct;
			state.lookAt = "viewer";
			break;
		case "explanation":
			state.reveal = 1;
			state.celebrate = .35;
			state.pose = "point-option";
			state.speaking = 1;
			state.highlight = quiz.correct;
			state.lookAt = quiz.correct;
			break;
		case "outro":
			state.pose = "clap";
			state.speaking = 1;
			state.lookAt = "viewer";
	}
	if (beat && beat.kind !== "enter") state.owlEnter = 1;
	return state;
}
function buildCues(tl) {
	const cues = [];
	for (const b of tl.beats) {
		if (b.say) cues.push({
			t: b.start + .12,
			kind: "say",
			text: b.say
		});
		if (b.kind === "question-in") cues.push({
			t: b.start,
			kind: "sfx",
			sfx: "board"
		});
		if (b.kind === "options-in") [
			0,
			.22,
			.44,
			.66
		].forEach((d) => cues.push({
			t: b.start + d,
			kind: "sfx",
			sfx: "pop"
		}));
		if (b.kind === "read-option") cues.push({
			t: b.start,
			kind: "sfx",
			sfx: "point"
		});
		if (b.kind === "countdown") for (let i = 0; i < b.dur; i++) {
			const last = i === b.dur - 1;
			cues.push({
				t: b.start + i,
				kind: "sfx",
				sfx: last ? "final" : "tick"
			});
		}
		if (b.kind === "reveal") {
			cues.push({
				t: b.start + .25,
				kind: "sfx",
				sfx: "correct"
			});
			cues.push({
				t: b.start + .45,
				kind: "sfx",
				sfx: "confetti"
			});
		}
		if (b.kind === "celebrate") cues.push({
			t: b.start,
			kind: "sfx",
			sfx: "cheer"
		});
	}
	return cues.sort((a, b) => a.t - b.t);
}
function QuizPlayer({ quiz, timeline, orientation, playing, time, audio, audioSettings, onTime, onEnded }) {
	const canvasRef = (0, import_react.useRef)(null);
	const timeRef = (0, import_react.useRef)(time);
	const cueRef = (0, import_react.useRef)(0);
	const rafRef = (0, import_react.useRef)(null);
	const runKeyRef = (0, import_react.useRef)(Math.random());
	const lastPaintRef = (0, import_react.useRef)(0);
	const lastUiTimeRef = (0, import_react.useRef)(-Infinity);
	const w = orientation === "landscape" ? 1920 : 1080;
	const h = orientation === "landscape" ? 1080 : 1920;
	const paint = (0, import_react.useCallback)((t) => {
		const ctx = canvasRef.current?.getContext("2d");
		if (!ctx) return;
		drawFrame(ctx, quiz, getState(timeline, quiz, t), w, h, runKeyRef.current);
	}, [
		quiz,
		timeline,
		w,
		h
	]);
	(0, import_react.useEffect)(() => {
		if (!playing) {
			timeRef.current = time;
			cueRef.current = buildCues(timeline).findIndex((c) => c.t > time);
			paint(time);
		}
	}, [
		time,
		playing,
		paint,
		timeline
	]);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		const cues = buildCues(timeline);
		if (timeRef.current <= .02) {
			cueRef.current = 0;
			runKeyRef.current = Math.random();
		}
		audio.apply(audioSettings);
		if (audioSettings.music && !audioSettings.muted) audio.startMusic();
		let last = performance_default.now();
		lastPaintRef.current = 0;
		lastUiTimeRef.current = -Infinity;
		const loop = (now) => {
			const dt = Math.min(.06, (now - last) / 1e3);
			last = now;
			let t = timeRef.current + dt;
			if (t >= timeline.duration) {
				t = timeline.duration;
				timeRef.current = t;
				paint(t);
				onTime(t);
				audio.stopMusic();
				audio.stopSpeech();
				onEnded();
				return;
			}
			while (cueRef.current < cues.length && cues[cueRef.current].t <= t) {
				const cue = cues[cueRef.current];
				if (cue.kind === "sfx" && cue.sfx) audio.sfx(cue.sfx);
				if (cue.kind === "say" && cue.text) audio.speak(cue.text, quiz.language, audioSettings);
				cueRef.current++;
			}
			timeRef.current = t;
			if (now - lastPaintRef.current >= 1e3 / 30) {
				lastPaintRef.current = now;
				paint(t);
				if (now - lastUiTimeRef.current >= 1e3 / 15) {
					lastUiTimeRef.current = now;
					onTime(t);
				}
			}
			rafRef.current = requestAnimationFrame(loop);
		};
		rafRef.current = requestAnimationFrame(loop);
		return () => {
			if (rafRef.current) cancelAnimationFrame(rafRef.current);
			audio.stopMusic();
			audio.stopSpeech();
		};
	}, [
		playing,
		timeline,
		quiz,
		audio,
		audioSettings,
		paint,
		onTime,
		onEnded
	]);
	(0, import_react.useEffect)(() => {
		paint(timeRef.current);
	}, [paint]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		width: w,
		height: h,
		className: "h-full w-full rounded-2xl bg-[#a5e3ff] object-contain"
	});
}
var REQUIRED_COLUMNS = [
	"question",
	"option_a",
	"option_b",
	"option_c",
	"option_d",
	"answer",
	"explanation"
];
function parseCsv(text) {
	const rows = [];
	let row = [];
	let field = "";
	let quoted = false;
	for (let index = 0; index < text.length; index += 1) {
		const character = text[index];
		const next = text[index + 1];
		if (character === "\"") {
			if (quoted && next === "\"") {
				field += "\"";
				index += 1;
			} else quoted = !quoted;
		} else if (character === "," && !quoted) {
			row.push(field);
			field = "";
		} else if ((character === "\n" || character === "\r") && !quoted) {
			if (character === "\r" && next === "\n") index += 1;
			row.push(field);
			if (row.some((value) => value.trim())) rows.push(row);
			row = [];
			field = "";
		} else field += character;
	}
	if (field || row.length) {
		row.push(field);
		if (row.some((value) => value.trim())) rows.push(row);
	}
	return rows;
}
function parseQuizCsv(text) {
	const parsed = parseCsv(text);
	if (parsed.length === 0) return {
		rows: [],
		errors: ["The CSV file is empty."]
	};
	const headers = parsed[0].map((header) => header.trim().toLowerCase());
	const missing = REQUIRED_COLUMNS.filter((column) => !headers.includes(column));
	if (missing.length) return {
		rows: [],
		errors: [`Missing required columns: ${missing.join(", ")}.`]
	};
	const column = (name) => headers.indexOf(name);
	const rows = [];
	const errors = [];
	parsed.slice(1).forEach((values, index) => {
		const rowNumber = index + 2;
		const get = (name) => (values[column(name)] ?? "").trim();
		const answer = get("answer").toUpperCase();
		const rowErrors = [];
		if (!get("question")) rowErrors.push("question is required");
		for (const option of [
			"a",
			"b",
			"c",
			"d"
		]) if (!get(`option_${option}`)) rowErrors.push(`option_${option} is required`);
		if (![
			"A",
			"B",
			"C",
			"D"
		].includes(answer)) rowErrors.push("answer must be A, B, C, or D");
		if (!get("explanation")) rowErrors.push("explanation is required");
		if (rowErrors.length) {
			errors.push(`Row ${rowNumber}: ${rowErrors.join("; ")}.`);
			return;
		}
		rows.push({
			question: get("question"),
			options: {
				A: get("option_a"),
				B: get("option_b"),
				C: get("option_c"),
				D: get("option_d")
			},
			correct: answer,
			explanation: get("explanation")
		});
	});
	if (!rows.length && !errors.length) errors.push("The CSV contains no question rows.");
	return {
		rows,
		errors
	};
}
function csvRowToQuiz(row, base, character = base.character, imageOptions) {
	return {
		...DEFAULT_QUIZ,
		...base,
		character,
		question: row.question,
		options: row.options,
		imageOptions: imageOptions ?? base.imageOptions,
		correct: row.correct,
		explanation: row.explanation,
		showExplanation: true
	};
}
var VIDEO_QUALITY_CONFIG = {
	"1080p": {
		width: 1920,
		bitrate: 8e6
	},
	"2k": {
		width: 2560,
		bitrate: 16e6
	},
	"4k": {
		width: 3840,
		bitrate: 32e6
	}
};
var AUDIO_BITRATE = 16e4;
function getVideoDimensions(quality, orientation) {
	const { width } = VIDEO_QUALITY_CONFIG[quality];
	return orientation === "landscape" ? {
		width,
		height: width * 9 / 16
	} : {
		width: width * 9 / 16,
		height: width
	};
}
function getVideoBitrate(quality) {
	return VIDEO_QUALITY_CONFIG[quality].bitrate;
}
async function pickCodecs(width, height, videoBitrate) {
	const videoCodec = await getFirstEncodableVideoCodec([
		"avc",
		"hevc",
		"vp9",
		"vp8"
	], {
		width,
		height,
		bitrate: videoBitrate
	});
	if (!videoCodec) throw new Error("This browser cannot encode video (WebCodecs unsupported).");
	const useMp4 = videoCodec === "avc" || videoCodec === "hevc";
	return {
		videoCodec,
		audioCodec: await getFirstEncodableAudioCodec(useMp4 ? ["aac"] : ["opus"], {
			numberOfChannels: 2,
			sampleRate: 48e3,
			bitrate: AUDIO_BITRATE
		}),
		useMp4
	};
}
function nextFrame() {
	return new Promise((resolve) => {
		requestAnimationFrame(() => resolve());
	});
}
async function renderVideo(opts) {
	const { quiz, timeline, width, height, audio, audioSettings, onProgress } = opts;
	const videoBitrate = opts.videoBitrate ?? getVideoBitrate("1080p");
	onProgress({
		stage: "Preparing animation...",
		percent: 2
	});
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Canvas is not available in this browser.");
	onProgress({
		stage: "Adding voice...",
		percent: 3
	});
	const narrationOk = await audio.captureNarration();
	console.log("[export] Narration capture:", narrationOk);
	audio.ensure();
	audio.apply(audioSettings);
	const { videoCodec, audioCodec, useMp4 } = await pickCodecs(width, height, videoBitrate);
	console.log("[export] Codecs selected:", {
		videoCodec,
		audioCodec,
		useMp4
	});
	const target = new BufferTarget();
	const output = new Output({
		format: useMp4 ? new Mp4OutputFormat() : new WebMOutputFormat(),
		target
	});
	const fps = 30;
	const videoSource = new CanvasSource(canvas, {
		codec: videoCodec,
		bitrate: videoBitrate
	});
	output.addVideoTrack(videoSource, { frameRate: fps });
	const audioTracks = audio.dest ? audio.dest.stream.getAudioTracks() : [];
	let audioSource = null;
	if (audioCodec && audioTracks[0]) {
		audioSource = new MediaStreamAudioTrackSource(audioTracks[0], {
			codec: audioCodec,
			bitrate: AUDIO_BITRATE
		});
		output.addAudioTrack(audioSource);
		audioSource.errorPromise.catch((error) => {
			console.error("[export] Audio encode error:", error);
		});
	} else console.warn("[export] No encodable audio track available — video will render without sound.");
	const runtimeBeats = timeline.beats.map((b) => ({ ...b }));
	const runtimeTimeline = {
		beats: runtimeBeats,
		duration: 0,
		seed: timeline.seed
	};
	const runKey = Math.random();
	let lastVideoTimestamp = -1;
	const drawAt = (time) => {
		drawFrame(ctx, quiz, getState(runtimeTimeline, quiz, Math.max(0, time)), width, height, runKey);
	};
	const addVideoFrame = async (time) => {
		const safeTime = Math.max(0, time);
		drawAt(safeTime);
		if (safeTime <= lastVideoTimestamp) return;
		lastVideoTimestamp = safeTime;
		await videoSource.add(safeTime);
	};
	const renderBeatFixed = async (beat) => {
		const start = performance_default.now();
		let lastCountdownSecond = -1;
		while (true) {
			if (opts.signal?.cancelled) return;
			const elapsed = (performance_default.now() - start) / 1e3;
			const localTime = Math.min(elapsed, Math.max(0, beat.dur - .001));
			await addVideoFrame(beat.start + localTime);
			if (beat.kind === "countdown") {
				const remaining = Math.ceil(beat.dur - elapsed);
				if (remaining > 0 && remaining !== lastCountdownSecond) {
					lastCountdownSecond = remaining;
					audio.sfx("tick");
					console.log("[export] Countdown tick:", remaining);
				}
			}
			if (elapsed >= beat.dur) break;
			await nextFrame();
		}
		if (beat.kind === "countdown") {
			audio.sfx("final");
			console.log("[export] Countdown finished");
		}
	};
	const renderBeatSpeech = async (beat, estimatedFallbackDur) => {
		const start = performance_default.now();
		let running = true;
		let lastElapsed = 0;
		const drawLoop = async () => {
			while (running) {
				if (opts.signal?.cancelled) return;
				const elapsed = (performance_default.now() - start) / 1e3;
				lastElapsed = elapsed;
				await addVideoFrame(beat.start + elapsed);
				await nextFrame();
			}
		};
		const loopPromise = drawLoop();
		const spokenSeconds = await audio.speak(beat.say, quiz.language, audioSettings);
		running = false;
		await loopPromise;
		const actualDur = Math.max(.25, spokenSeconds > 0 ? spokenSeconds : estimatedFallbackDur, lastElapsed);
		await addVideoFrame(beat.start + actualDur - .001);
		console.log("[export] Speech beat actual duration:", beat.kind, actualDur.toFixed(2) + "s", spokenSeconds > 0 ? "(measured)" : "(fallback estimate — no audio played)");
		return actualDur;
	};
	onProgress({
		stage: "Animating character...",
		percent: 6
	});
	await output.start();
	const total = timeline.beats.length;
	let cursor = 0;
	for (let index = 0; index < total; index++) {
		const plannedBeat = timeline.beats[index];
		const beat = runtimeBeats[index];
		if (!plannedBeat || !beat) continue;
		if (opts.signal?.cancelled) break;
		beat.start = cursor;
		const percent = 6 + Math.round(index / total * 88);
		console.log("[export] Beat:", index + 1, "/", total, beat.kind, beat.label);
		if (beat.say) {
			onProgress({
				stage: "Adding voice...",
				percent
			});
			const estimatedFallbackDur = beat.dur;
			beat.dur = 9999;
			const actualDur = await renderBeatSpeech(beat, estimatedFallbackDur);
			beat.dur = actualDur;
			cursor += actualDur;
			if (beat.kind === "read-question") audio.sfx("board");
			if (beat.kind === "read-option") audio.sfx("point");
			if (beat.kind === "reveal") {
				audio.sfx("correct");
				await new Promise((resolve) => setTimeout(resolve, 150));
				audio.sfx("confetti");
			}
			continue;
		}
		onProgress({
			stage: "Animating character...",
			percent
		});
		await renderBeatFixed(beat);
		cursor += beat.dur;
		if (beat.kind === "question-in") audio.sfx("board");
		if (beat.kind === "options-in") audio.sfx("pop");
		if (beat.kind === "countdown") audio.sfx("final");
		if (beat.kind === "celebrate") audio.sfx("cheer");
	}
	runtimeTimeline.duration = cursor;
	onProgress({
		stage: "Finalizing video...",
		percent: 96
	});
	videoSource.close();
	audioSource?.close();
	await output.finalize();
	if (!target.buffer) throw new Error("Mediabunny did not produce any output data.");
	const blob = new Blob([target.buffer], { type: output.format.mimeType });
	onProgress({
		stage: "Done",
		percent: 100
	});
	return {
		blob,
		extension: useMp4 ? "mp4" : "webm"
	};
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => {
		URL.revokeObjectURL(url);
	}, 4e3);
}
function validateQuiz(quiz) {
	const issues = [];
	if (!quiz.question.trim()) issues.push({
		level: "error",
		message: "Question cannot be empty."
	});
	if (quiz.answerMode === "image") {
		for (const key of OPTION_KEYS) if (!quiz.imageOptions[key]?.src) issues.push({
			level: "error",
			message: `Image option ${key} is required.`
		});
	} else for (const key of OPTION_KEYS) if (!quiz.options[key].trim()) issues.push({
		level: "error",
		message: `Option ${key} is required.`
	});
	if (!quiz.correct) issues.push({
		level: "error",
		message: "Select the correct answer."
	});
	else if (quiz.answerMode === "image" ? !quiz.imageOptions[quiz.correct]?.src : !quiz.options[quiz.correct]?.trim()) issues.push({
		level: "error",
		message: `Correct answer ${quiz.correct} is incomplete.`
	});
	if (quiz.question.length > 110) issues.push({
		level: "warning",
		message: "Question is quite long — it may be shown very small."
	});
	if (quiz.answerMode === "text") {
		for (const key of OPTION_KEYS) if (quiz.options[key].length > 32) issues.push({
			level: "warning",
			message: `Option ${key} is long and will shrink to fit.`
		});
	}
	if (quiz.showExplanation && !quiz.explanation.trim()) issues.push({
		level: "warning",
		message: "Explanation is ON but empty — it will be skipped."
	});
	return issues;
}
var hasErrors = (issues) => issues.some((i) => i.level === "error");
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function CsvBatchPanel({ baseQuiz, orientation, videoQuality, audio, audioSettings }) {
	const inputRef = (0, import_react.useRef)(null);
	const [videos, setVideos] = (0, import_react.useState)([]);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [batchBusy, setBatchBusy] = (0, import_react.useState)(false);
	const [downloadState, setDownloadState] = (0, import_react.useState)(null);
	const videosRef = (0, import_react.useRef)(videos);
	(0, import_react.useEffect)(() => {
		videosRef.current = videos;
	}, [videos]);
	(0, import_react.useEffect)(() => () => {
		videosRef.current.forEach((video) => {
			if (video.previewUrl) URL.revokeObjectURL(video.previewUrl);
		});
	}, []);
	const update = (id, patch) => setVideos((current) => current.map((video) => video.id === id ? {
		...video,
		...patch
	} : video));
	const upload = async (file) => {
		setErrors([]);
		try {
			const result = parseQuizCsv(await file.text());
			setErrors(result.errors);
			setVideos(result.errors.length ? [] : result.rows.map((row, index) => ({
				id: `${Date.now()}-${index}`,
				number: index + 1,
				row,
				imageOptions: baseQuiz.answerMode === "image" ? {
					A: {
						src: "",
						label: row.options.A,
						scale: 1,
						x: 0,
						y: 0
					},
					B: {
						src: "",
						label: row.options.B,
						scale: 1,
						x: 0,
						y: 0
					},
					C: {
						src: "",
						label: row.options.C,
						scale: 1,
						x: 0,
						y: 0
					},
					D: {
						src: "",
						label: row.options.D,
						scale: 1,
						x: 0,
						y: 0
					}
				} : baseQuiz.imageOptions,
				status: "ready",
				percent: 0
			})));
		} catch {
			setVideos([]);
			setErrors(["Unable to read this file as CSV."]);
		}
	};
	const uploadQuestionImage = async (videoId, key, file) => {
		if (!file) return;
		try {
			const src = await readImageFile(file);
			setVideos((current) => current.map((video) => video.id === videoId ? {
				...video,
				imageOptions: {
					...video.imageOptions,
					[key]: {
						...video.imageOptions[key],
						src,
						scale: 1,
						x: 0,
						y: 0
					}
				}
			} : video));
		} catch {
			toast.error("That image couldn't be opened. Try a JPG, PNG or WebP file.");
		}
	};
	const generateOne = async (video) => {
		if (video.previewUrl) URL.revokeObjectURL(video.previewUrl);
		setVideos((current) => current.map((item) => {
			if (item.id !== video.id) return item;
			const { error: _error, ...withoutError } = item;
			return {
				...withoutError,
				status: "generating",
				percent: 0,
				stage: "Preparing animation..."
			};
		}));
		try {
			const quiz = csvRowToQuiz(video.row, baseQuiz, baseQuiz.character, video.imageOptions);
			const issues = validateQuiz(quiz);
			if (hasErrors(issues)) throw new Error(issues.filter((issue) => issue.level === "error").map((issue) => issue.message).join(" "));
			const isFirstQuestion = video.number === 1;
			const result = await renderVideo({
				quiz,
				timeline: buildTimeline(quiz, crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], isFirstQuestion, video.number === videos.length),
				...getVideoDimensions(videoQuality, orientation),
				videoBitrate: getVideoBitrate(videoQuality),
				audio,
				audioSettings,
				onProgress: ({ percent, stage }) => update(video.id, {
					percent,
					stage
				})
			});
			update(video.id, {
				status: "completed",
				percent: 100,
				stage: "Done",
				blob: result.blob,
				extension: result.extension,
				previewUrl: URL.createObjectURL(result.blob)
			});
			return true;
		} catch (error) {
			update(video.id, {
				status: "failed",
				error: error instanceof Error ? error.message : "Rendering failed."
			});
			return false;
		}
	};
	const generateAll = async () => {
		if (!videos.length || batchBusy) return;
		setBatchBusy(true);
		if (!await audio.captureNarration()) toast.warning("Narration capture wasn't granted — batch videos will render with SFX only.");
		for (const video of videos) await generateOne(video);
		setBatchBusy(false);
	};
	const filename = (video) => `GK_Question_${String(video.number).padStart(2, "0")}.${video.extension ?? "mp4"}`;
	const downloadOne = (video) => {
		if (video.blob) downloadBlob(video.blob, filename(video));
	};
	const downloadAll = async () => {
		if (downloadState) return;
		let processed = 0;
		let completed = 0;
		for (const video of videos) {
			if (!video.blob || video.status !== "completed") {
				processed += 1;
				continue;
			}
			const name = filename(video);
			setDownloadState({
				current: processed + 1,
				total: videos.length,
				name
			});
			try {
				downloadBlob(video.blob, name);
				completed += 1;
			} catch {}
			processed += 1;
			await wait(350);
		}
		setDownloadState(null);
		const skipped = videos.length - completed;
		const skippedMessage = skipped ? `; ${skipped} skipped.` : ".";
		toast.success(`Download completed. ${completed} / ${videos.length} videos downloaded${skippedMessage}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 font-display text-xl font-extrabold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-5 text-primary" }), "Upload CSV & Generate Videos"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "One CSV row becomes one independently downloadable quiz video, with narration baked into the MP4."
						}),
						baseQuiz.answerMode === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold text-primary",
							children: "Image mode: option_a..option_d become image labels. Upload four images for each CSV question below."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm font-semibold text-primary",
							children: ["Character: ", CHARACTERS.find((character) => character.id === baseQuiz.character)?.name ?? baseQuiz.character]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: inputRef,
						type: "file",
						accept: ".csv,text/csv",
						className: "hidden",
						onChange: (event) => event.target.files?.[0] && upload(event.target.files[0])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						onClick: () => inputRef.current?.click(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), "Upload CSV & Generate Videos"]
					})
				]
			}),
			errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-1 rounded-2xl bg-destructive/10 p-3 text-sm text-destructive",
				children: errors.map((error) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 inline size-4" }), error] }, error))
			}),
			videos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-muted px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 inline size-4 text-green-600" }),
							videos.length,
							" questions detected"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "fun",
							disabled: batchBusy,
							onClick: generateAll,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: batchBusy ? "animate-spin" : "" }), batchBusy ? "Generating..." : "Generate All Videos"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							disabled: !!downloadState || !videos.some((video) => !!video.blob),
							onClick: downloadAll,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download All"]
						})]
					})]
				}),
				downloadState && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: downloadState.current / downloadState.total * 100 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-bold",
						children: [
							"Downloading videos...",
							" ",
							downloadState.current,
							" /",
							" ",
							downloadState.total,
							" ·",
							" ",
							downloadState.name
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: videos.map((video) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "space-y-3 rounded-2xl border border-border bg-background p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display font-extrabold",
									children: [
										"Question",
										" ",
										video.number
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "line-clamp-2 text-sm text-muted-foreground",
									children: video.row.question
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { status: video.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-bold text-foreground",
										children: "A"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.options.A })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-bold text-foreground",
										children: "B"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.options.B })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-bold text-foreground",
										children: "C"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.options.C })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-bold text-foreground",
										children: "D"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.options.D })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-bold text-foreground",
										children: "Answer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.correct })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "font-bold text-foreground",
											children: "Explanation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: video.row.explanation })]
									})
								]
							}),
							baseQuiz.answerMode === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: OPTION_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-xl border border-border p-2 text-xs font-bold hover:bg-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											className: "hidden",
											onChange: (event) => {
												uploadQuestionImage(video.id, key, event.target.files?.[0]);
												event.target.value = "";
											}
										}),
										video.imageOptions[key].src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: video.imageOptions[key].src,
											alt: "",
											className: "size-10 rounded-lg object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground",
											children: key
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											video.imageOptions[key].src ? "Replace" : "Upload",
											" ",
											key,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-normal text-muted-foreground",
												children: video.row.options[key]
											})
										] })
									]
								}, key))
							}),
							video.previewUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								controls: true,
								preload: "metadata",
								src: video.previewUrl,
								className: "aspect-video w-full rounded-xl bg-black",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("track", {
									kind: "captions",
									src: "data:text/vtt,WEBVTT%0A",
									label: "Captions"
								})
							}),
							video.status === "generating" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: video.percent }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-muted-foreground",
									children: video.stage ?? "Generating..."
								})]
							}),
							video.status === "failed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-destructive",
								children: video.error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [video.status === "failed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									disabled: batchBusy,
									onClick: () => generateOne(video),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Regenerate"]
								}), video.status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => downloadOne(video),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download"]
								})]
							})
						]
					}, video.id))
				})
			] })
		]
	});
}
function Status({ status }) {
	const labels = {
		ready: "Ready",
		generating: "Generating",
		completed: "Completed",
		failed: "Failed"
	};
	let color = "bg-secondary text-secondary-foreground";
	if (status === "failed") color = "bg-destructive/10 text-destructive";
	if (status === "completed") color = "bg-green-100 text-green-700";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `rounded-full px-2 py-1 text-xs font-bold ${color}`,
		children: labels[status]
	});
}
var AudioEngine = class AudioEngine {
	ctx = null;
	sfxGain = null;
	musicGain = null;
	voiceGain = null;
	musicTimer = null;
	musicStep = 0;
	dest = null;
	captureStream = null;
	captureSource = null;
	captureAttempted = false;
	captureReady = null;
	voicesReady = null;
	static CAPTURE_WORKLET_SOURCE = `
    class GkQuizCaptureProcessor extends AudioWorkletProcessor {
      process(inputs) {
        const input = inputs[0];
        if (input && input[0] && input[0].length) {
          // Copy — the underlying buffer gets reused by the audio thread.
          const copy = input[0].slice();
          this.port.postMessage(copy, [copy.buffer]);
        }
        return true;
      }
    }
    registerProcessor("gk-quiz-capture", GkQuizCaptureProcessor);
  `;
	workletModuleReady = false;
	captureNode = null;
	captureSilentSink = null;
	pcmChunks = [];
	pcmSampleCount = 0;
	constructor() {
		this.prepareVoices();
	}
	/**
	* Chrome may initially return [] from speechSynthesis.getVoices().
	* Wait until the browser has populated the voice list.
	*/
	prepareVoices() {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve();
		if (this.voicesReady) return this.voicesReady;
		this.voicesReady = new Promise((resolve) => {
			const synth = window.speechSynthesis;
			const initialVoices = synth.getVoices();
			if (initialVoices.length > 0) {
				console.log("[audio] Voices already available:", initialVoices.map((v) => `${v.name} (${v.lang})`));
				resolve();
				return;
			}
			let resolved = false;
			const finish = () => {
				if (resolved) return;
				resolved = true;
				synth.removeEventListener("voiceschanged", finish);
				const voices = synth.getVoices();
				console.log("[audio] Voices loaded:", voices.map((v) => `${v.name} (${v.lang})`));
				resolve();
			};
			synth.addEventListener("voiceschanged", finish);
			window.setTimeout(finish, 1500);
		});
		return this.voicesReady;
	}
	get hasContext() {
		return this.ctx !== null;
	}
	get hasNarrationCapture() {
		return this.captureSource !== null;
	}
	ensure() {
		if (typeof window === "undefined") return null;
		if (!this.ctx) {
			const Ctor = window.AudioContext ?? window.webkitAudioContext;
			if (!Ctor) return null;
			this.ctx = new Ctor();
			this.sfxGain = this.ctx.createGain();
			this.musicGain = this.ctx.createGain();
			this.voiceGain = this.ctx.createGain();
			this.dest = this.ctx.createMediaStreamDestination();
			for (const g of [this.sfxGain, this.musicGain]) {
				g.connect(this.ctx.destination);
				g.connect(this.dest);
			}
			this.voiceGain.connect(this.dest);
		}
		if (this.ctx.state === "suspended") this.ctx.resume();
		return this.ctx;
	}
	apply(settings) {
		this.ensure();
		if (!this.sfxGain || !this.musicGain || !this.voiceGain) return;
		const m = settings.muted ? 0 : 1;
		this.sfxGain.gain.value = settings.sfxVolume * m;
		this.musicGain.gain.value = (settings.music ? settings.musicVolume * .35 : 0) * m;
		this.voiceGain.gain.value = settings.voiceVolume * m;
	}
	/**
	* Capture this browser tab's audio so SpeechSynthesis
	* narration can be included in the recorded video.
	*/
	async captureNarration() {
		const ctx = this.ensure();
		if (!ctx) return false;
		if (this.captureSource) return true;
		if (this.captureReady) return this.captureReady;
		this.captureReady = (async () => {
			this.captureAttempted = true;
			if (!navigator.mediaDevices?.getDisplayMedia) {
				console.warn("[audio] getDisplayMedia unsupported. Narration cannot be recorded.");
				return false;
			}
			try {
				const stream = await navigator.mediaDevices.getDisplayMedia({
					video: true,
					audio: true,
					preferCurrentTab: true,
					selfBrowserSurface: "include"
				});
				stream.getVideoTracks().forEach((track) => track.stop());
				const audioTracks = stream.getAudioTracks();
				if (!audioTracks.length) {
					console.warn("[audio] No tab audio track returned. Enable 'Share tab audio'.");
					stream.getTracks().forEach((t) => t.stop());
					return false;
				}
				this.captureStream = new MediaStream(audioTracks);
				this.captureSource = ctx.createMediaStreamSource(this.captureStream);
				this.captureSource.connect(this.voiceGain);
				console.log("[audio] Narration capture connected. Tracks:", audioTracks.length);
				return true;
			} catch (err) {
				console.warn("[audio] Narration capture was not granted:", err);
				return false;
			}
		})();
		return this.captureReady;
	}
	stopNarrationCapture() {
		this.captureSource?.disconnect();
		this.captureSource = null;
		this.captureStream?.getTracks().forEach((t) => t.stop());
		this.captureStream = null;
		this.captureReady = null;
	}
	/** Begin capturing the full mixed graph (sfx + music + narration) as mono PCM. */
	async startPcmCapture() {
		const ctx = this.ensure();
		if (!ctx || !this.sfxGain || !this.musicGain || !this.voiceGain) throw new Error("Audio engine failed to initialize for export.");
		if (!this.workletModuleReady) {
			const blob = new Blob([AudioEngine.CAPTURE_WORKLET_SOURCE], { type: "application/javascript" });
			const url = URL.createObjectURL(blob);
			try {
				await ctx.audioWorklet.addModule(url);
			} finally {
				URL.revokeObjectURL(url);
			}
			this.workletModuleReady = true;
		}
		this.pcmChunks = [];
		this.pcmSampleCount = 0;
		this.captureNode = new AudioWorkletNode(ctx, "gk-quiz-capture", {
			numberOfInputs: 1,
			numberOfOutputs: 1,
			channelCount: 1,
			channelCountMode: "explicit",
			channelInterpretation: "speakers"
		});
		this.captureNode.port.onmessage = (event) => {
			this.pcmChunks.push(event.data);
			this.pcmSampleCount += event.data.length;
		};
		this.captureSilentSink = ctx.createGain();
		this.captureSilentSink.gain.value = 0;
		this.sfxGain.connect(this.captureNode);
		this.musicGain.connect(this.captureNode);
		this.voiceGain.connect(this.captureNode);
		this.captureNode.connect(this.captureSilentSink);
		this.captureSilentSink.connect(ctx.destination);
	}
	/** Stop capture and return the recorded mono PCM plus the context's sample rate. */
	stopPcmCapture() {
		const sampleRate = this.ctx?.sampleRate ?? 48e3;
		try {
			this.sfxGain?.disconnect(this.captureNode);
		} catch {}
		try {
			this.musicGain?.disconnect(this.captureNode);
		} catch {}
		try {
			this.voiceGain?.disconnect(this.captureNode);
		} catch {}
		this.captureNode?.disconnect();
		this.captureSilentSink?.disconnect();
		const total = new Float32Array(this.pcmSampleCount);
		let offset = 0;
		for (const chunk of this.pcmChunks) {
			total.set(chunk, offset);
			offset += chunk.length;
		}
		this.pcmChunks = [];
		this.pcmSampleCount = 0;
		this.captureNode = null;
		this.captureSilentSink = null;
		return {
			samples: total,
			sampleRate
		};
	}
	tone(freq, dur, type, gain = .5, delay = 0, slideTo) {
		const ctx = this.ensure();
		if (!ctx || !this.sfxGain) return;
		const t0 = ctx.currentTime + delay;
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t0);
		if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
		g.gain.setValueAtTime(1e-4, t0);
		g.gain.exponentialRampToValueAtTime(gain, t0 + .012);
		g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
		osc.connect(g).connect(this.sfxGain);
		osc.start(t0);
		osc.stop(t0 + dur + .05);
	}
	noise(dur, gain = .25, delay = 0) {
		const ctx = this.ensure();
		if (!ctx || !this.sfxGain) return;
		const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * dur), ctx.sampleRate);
		const d = buf.getChannelData(0);
		for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
		const src = ctx.createBufferSource();
		src.buffer = buf;
		const g = ctx.createGain();
		g.gain.value = gain;
		src.connect(g).connect(this.sfxGain);
		src.start(ctx.currentTime + delay);
	}
	/**
	* Play a sound effect, optionally scheduled `delay` seconds in the
	* future on the Web Audio clock. Scheduling ahead of time (rather than
	* triggering it from a JS timer/rAF loop) makes the timing sample-
	* accurate regardless of main-thread load.
	*/
	sfx(name, delay = 0) {
		switch (name) {
			case "board":
				this.tone(320, .25, "sine", .4, delay, 780);
				break;
			case "pop":
				this.tone(660, .12, "triangle", .35, delay, 980);
				break;
			case "point":
				this.tone(880, .09, "sine", .3, delay, 1240);
				break;
			case "tick":
				this.tone(520, .09, "square", .18, delay);
				break;
			case "final":
				this.tone(300, .4, "sawtooth", .28, delay, 120);
				break;
			case "correct":
				[
					523,
					659,
					784,
					1046
				].forEach((f, i) => this.tone(f, .28, "triangle", .36, delay + i * .09));
				break;
			case "confetti":
				this.noise(.5, .18, delay);
				break;
			case "cheer":
				[
					784,
					988,
					1175
				].forEach((f, i) => this.tone(f, .5, "sine", .24, delay + i * .12));
				this.noise(.7, .1, delay);
		}
	}
	startMusic() {
		if (!this.ensure() || this.musicTimer != null) return;
		const notes = [
			523,
			587,
			659,
			784,
			659,
			587,
			523,
			440
		];
		this.musicTimer = window.setInterval(() => {
			if (!this.musicGain || !this.ctx) return;
			const f = notes[this.musicStep % notes.length];
			this.musicStep++;
			const t0 = this.ctx.currentTime;
			const osc = this.ctx.createOscillator();
			const g = this.ctx.createGain();
			osc.type = "triangle";
			osc.frequency.value = f;
			g.gain.setValueAtTime(1e-4, t0);
			g.gain.exponentialRampToValueAtTime(.18, t0 + .05);
			g.gain.exponentialRampToValueAtTime(1e-4, t0 + .42);
			osc.connect(g).connect(this.musicGain);
			osc.start(t0);
			osc.stop(t0 + .5);
		}, 420);
	}
	stopMusic() {
		if (this.musicTimer != null) {
			clearInterval(this.musicTimer);
			this.musicTimer = null;
		}
	}
	/**
	* Speak using an Indian English female voice, and resolve with the
	* ACTUAL spoken duration in seconds once the browser fires the
	* utterance's 'end' event.
	*
	* This return value is the single source of truth for how long a
	* narration beat took — callers (export.ts) use it directly instead of
	* guessing from word count ahead of time.
	*
	* Voice priority:
	* 1. en-IN female voice
	* 2. known Indian English female voice names
	* 3. any en-IN voice
	*
	* The language is forced to en-IN.
	*/
	async speak(text, language, settings) {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) {
			console.warn("[audio] speechSynthesis unsupported.");
			return 0;
		}
		if (settings.muted || settings.voiceVolume <= 0) return 0;
		if (this.captureAttempted && !this.captureSource) console.warn("[audio] Narration capture is not connected. Narration may not appear in the recorded video.");
		await this.prepareVoices();
		const u = new SpeechSynthesisUtterance(text);
		const tune = VOICE_TUNING[settings.voice];
		u.lang = "en-IN";
		u.pitch = tune.pitch;
		u.rate = tune.rate;
		u.volume = settings.voiceVolume;
		const indianVoices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase() === "en-in" || v.lang.toLowerCase().startsWith("en-in"));
		let indianFemaleVoice = indianVoices.find((v) => /female|heera|neerja|priya|rani|swara|google.*india|india.*female/i.test(v.name));
		if (!indianFemaleVoice) indianFemaleVoice = indianVoices.find((v) => /google|microsoft/i.test(v.name));
		if (!indianFemaleVoice) indianFemaleVoice = indianVoices[0];
		if (indianFemaleVoice) u.voice = indianFemaleVoice;
		else u.lang = "en-IN";
		window.speechSynthesis.cancel();
		await new Promise((resolve) => {
			window.setTimeout(resolve, 50);
		});
		const start = performance_default.now();
		return new Promise((resolve) => {
			let settled = false;
			const fallbackMs = Math.max(4e3, text.split(/\s+/).length * 500);
			const finish = () => {
				if (settled) return;
				settled = true;
				clearTimeout(timer);
				resolve((performance_default.now() - start) / 1e3);
			};
			const timer = window.setTimeout(() => {
				console.warn("[audio] speech 'end' never fired — using fallback timeout.", text.slice(0, 40));
				finish();
			}, fallbackMs);
			u.onend = () => finish();
			u.onerror = () => finish();
			window.speechSynthesis.speak(u);
		});
	}
	waitForSpeechEnd(timeoutMs = 8e3) {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve();
		return new Promise((resolve) => {
			const timer = window.setTimeout(resolve, timeoutMs);
			const check = () => {
				if (!window.speechSynthesis.speaking) {
					clearTimeout(timer);
					resolve();
				} else requestAnimationFrame(check);
			};
			check();
		});
	}
	stopSpeech() {
		if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
	}
	dispose() {
		this.stopMusic();
		this.stopSpeech();
		this.stopNarrationCapture();
		this.ctx?.close();
		this.ctx = null;
	}
};
var DEFAULT_AUDIO = {
	voice: "Cute Child",
	voiceVolume: 1,
	musicVolume: .5,
	sfxVolume: .7,
	music: true,
	muted: false
};
var INITIAL_SEED = 1;
function fmt(t) {
	const s = Math.max(0, t);
	return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}
function Studio() {
	const [quiz, setQuiz] = (0, import_react.useState)(DEFAULT_QUIZ);
	const [audioSettings, setAudioSettings] = (0, import_react.useState)(DEFAULT_AUDIO);
	const [orientation, setOrientation] = (0, import_react.useState)("landscape");
	const [videoQuality, setVideoQuality] = (0, import_react.useState)("1080p");
	const [seed, setSeed] = (0, import_react.useState)(INITIAL_SEED);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [time, setTime] = (0, import_react.useState)(0);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const stageRef = (0, import_react.useRef)(null);
	const audioRef = (0, import_react.useRef)(null);
	if (!audioRef.current && typeof window !== "undefined") audioRef.current = new AudioEngine();
	const issues = (0, import_react.useMemo)(() => validateQuiz(quiz), [quiz]);
	const blocked = hasErrors(issues);
	const timeline = (0, import_react.useMemo)(() => buildTimeline(quiz, seed), [quiz, seed]);
	(0, import_react.useEffect)(() => {
		if (audioRef.current?.hasContext) audioRef.current.apply(audioSettings);
	}, [audioSettings]);
	(0, import_react.useEffect)(() => () => audioRef.current?.dispose(), []);
	(0, import_react.useEffect)(() => {
		preloadQuizImages(quiz);
	}, [quiz]);
	const start = (0, import_react.useCallback)((fresh) => {
		if (blocked) {
			toast.error("Please fix the highlighted fields first.");
			return;
		}
		audioRef.current?.ensure();
		audioRef.current?.apply(audioSettings);
		audioRef.current?.captureNarration();
		if (fresh) setSeed(Math.floor(Math.random() * 1e9));
		setTime(0);
		setPlaying(true);
	}, [blocked, audioSettings]);
	const onRender = async () => {
		if (blocked) {
			toast.error("Please fix the highlighted fields first.");
			return;
		}
		if (!audioRef.current) return;
		setPlaying(false);
		setProgress({
			stage: "Preparing animation...",
			percent: 0
		});
		try {
			await preloadQuizImages(quiz);
			const { width, height } = getVideoDimensions(videoQuality, orientation);
			const { blob, extension } = await renderVideo({
				quiz,
				timeline,
				width,
				height,
				videoBitrate: getVideoBitrate(videoQuality),
				audio: audioRef.current,
				audioSettings,
				onProgress: setProgress
			});
			downloadBlob(blob, `owl-quiz-${orientation}-${videoQuality}.${extension}`);
			const hadVoice = audioRef.current.hasNarrationCapture;
			toast.success(hadVoice ? extension === "mp4" ? "Video rendered with narration and downloaded as MP4." : `Video rendered with narration. Your browser exports WebM (${videoQuality}) — playable everywhere and convertible to MP4.` : "Video rendered, but narration capture wasn't granted — this file has SFX only. Click Render again and allow tab-audio sharing to include the voice.");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Rendering failed.");
		} finally {
			setTimeout(() => setProgress(null), 1200);
		}
	};
	const rendering = progress !== null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[image:var(--gradient-sky)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-5 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 place-items-center rounded-2xl bg-[image:var(--gradient-hero)] text-2xl shadow-[var(--shadow-pop)]",
						children: "🥚"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "inline-block rounded-xl bg-brand-navy px-3 py-1 font-display text-2xl font-extrabold leading-tight text-brand-navy-foreground",
						children: "GK QUIZ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Animated GK quiz videos for kids, hosted by one very nervous owl."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex rounded-2xl bg-card p-1 shadow-[var(--shadow-soft)]",
						children: ["landscape", "portrait"].map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOrientation(o),
							className: `rounded-xl px-4 py-2 text-sm font-bold capitalize transition-colors ${orientation === o ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`,
							children: o === "landscape" ? "16:9" : "9:16"
						}, o))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						size: "lg",
						disabled: rendering,
						onClick: () => start(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, {}), " Create quiz video"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: `mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-5 pb-12 ${quiz.answerMode === "image" ? "lg:grid-cols-[360px_minmax(0,1fr)]" : "lg:grid-cols-[400px_1fr]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: quiz.answerMode === "image" ? "min-w-0 space-y-6" : "contents",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CsvBatchPanel, {
						baseQuiz: quiz,
						orientation,
						videoQuality,
						audio: audioRef.current,
						audioSettings
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizEditor, {
						quiz,
						onChange: (q) => {
							setQuiz(q);
							setPlaying(false);
							setTime(0);
						},
						audio: audioSettings,
						onAudioChange: setAudioSettings,
						issues,
						orientation
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: stageRef,
						className: quiz.answerMode === "image" ? "w-full" : "rounded-3xl bg-card p-4 shadow-[var(--shadow-soft)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `mx-auto ${orientation === "landscape" ? "aspect-video w-full" : "aspect-[9/16] max-h-[70vh]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizPlayer, {
								quiz,
								timeline,
								orientation,
								playing,
								time,
								audio: audioRef.current,
								audioSettings,
								onTime: setTime,
								onEnded: () => setPlaying(false)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "fun",
									size: "lg",
									disabled: rendering,
									onClick: () => playing ? setPlaying(false) : start(false),
									children: [
										playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}),
										" ",
										playing ? "Pause" : "Preview question"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "rounded-2xl",
									onClick: () => start(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Replay"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "rounded-2xl",
									onClick: () => {
										setPlaying(false);
										document.getElementById("question")?.focus();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), " Edit quiz"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-[220px] flex-1 items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-10 text-right text-xs tabular-nums text-muted-foreground",
											children: fmt(time)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
											value: [time],
											max: timeline.duration,
											step: .05,
											onValueChange: ([v]) => {
												setPlaying(false);
												setTime(v ?? 0);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-10 text-xs tabular-nums text-muted-foreground",
											children: fmt(timeline.duration)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "rounded-2xl",
									onClick: () => setAudioSettings((a) => ({
										...a,
										muted: !a.muted
									})),
									children: audioSettings.muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "rounded-2xl",
									onClick: () => stageRef.current?.requestFullscreen?.(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {})
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-[1fr_320px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg font-extrabold",
								children: "Scene timeline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: timeline.beats.map((b, i) => {
									const active = time >= b.start && time < b.start + b.dur;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setPlaying(false);
											setTime(b.start + .01);
										},
										className: `rounded-2xl px-3 py-2 text-xs font-bold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"}`,
										children: [
											b.scene,
											". ",
											b.label
										]
									}, i);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-extrabold",
									children: "Export"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-sm font-bold",
									htmlFor: "video-quality",
									children: "Video quality"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "video-quality",
									value: videoQuality,
									disabled: rendering,
									onChange: (event) => setVideoQuality(event.target.value),
									className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "1080p",
											children: "1080p · Full HD"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "2k",
											children: "2K · QHD"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "4k",
											children: "4K · Ultra HD"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										getVideoDimensions(videoQuality, orientation).width,
										" × ",
										getVideoDimensions(videoQuality, orientation).height,
										" · 30fps"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "hero",
									size: "lg",
									className: "w-full",
									disabled: rendering,
									onClick: onRender,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}),
										" ",
										rendering ? "Rendering…" : "Render video"
									]
								}),
								progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: progress.percent }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-bold text-foreground",
										children: [
											progress.stage,
											" ",
											progress.percent,
											"%"
										]
									})]
								}),
								!rendering && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Rendering happens in real time in your browser — keep this tab visible until it reaches 100%."
								})
							]
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { Studio as component };
