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
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DGDCgtg0.js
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
* Kid-friendly animated scene backgrounds.
* Every scene is procedurally painted on canvas so it works identically in the
* live preview and in the 1080p video export.
*/
var TAU$4 = Math.PI * 2;
function sky(ctx, w, h, stops) {
	const g = ctx.createLinearGradient(0, 0, 0, h);
	stops.forEach(([p, c]) => g.addColorStop(p, c));
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
}
function glow(ctx, x, y, r, color) {
	const g = ctx.createRadialGradient(x, y, 0, x, y, r);
	g.addColorStop(0, color);
	g.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$4);
	ctx.fill();
}
function ground(ctx, w, h, top, bottom, y = .78) {
	const floorY = h * y;
	const g = ctx.createLinearGradient(0, floorY, 0, h);
	g.addColorStop(0, top);
	g.addColorStop(1, bottom);
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(0, floorY + h * .03);
	ctx.quadraticCurveTo(w * .5, floorY - h * .03, w, floorY + h * .03);
	ctx.lineTo(w, h);
	ctx.lineTo(0, h);
	ctx.closePath();
	ctx.fill();
	ctx.fillStyle = "rgba(255,255,255,0.12)";
	for (let i = 0; i < 8; i++) {
		ctx.beginPath();
		ctx.ellipse(w * (.06 + i * .13), h * (y + .08 + i % 2 * .06), w * .05, h * .012, 0, 0, TAU$4);
		ctx.fill();
	}
}
function star(ctx, x, y, r, color) {
	ctx.fillStyle = color;
	ctx.beginPath();
	for (let i = 0; i < 10; i++) {
		const rad = i % 2 === 0 ? r : r * .45;
		const a = i / 10 * TAU$4 - Math.PI / 2;
		ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
	}
	ctx.closePath();
	ctx.fill();
}
function twinkles(ctx, w, h, t, n = 22, span = .7) {
	for (let i = 0; i < n; i++) {
		const sx = i * 137.5 % 100 / 100;
		const sy = i * 61.8 % 100 / 100;
		const tw = .5 + .5 * Math.sin(t * 1.6 + i);
		star(ctx, sx * w, sy * h * span, h * .009 * (.7 + tw * .7), `rgba(255,255,255,${.3 + tw * .5})`);
	}
}
function puff(ctx, cx, cy, s, fill) {
	ctx.fillStyle = fill;
	[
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
	].forEach(([dx, dy, r]) => {
		ctx.beginPath();
		ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, TAU$4);
		ctx.fill();
	});
}
function clouds(ctx, w, h, t, fill = "rgba(255,255,255,0.8)", n = 4) {
	for (let i = 0; i < n; i++) {
		const speed = .005 + i * .0018;
		puff(ctx, (.12 + i * .26 + t * speed) % 1.3 * w - w * .15, h * (.09 + i % 3 * .085), h * (.04 + i % 2 * .018), fill);
	}
}
function tree(ctx, x, baseY, s, leaf, dark, sway) {
	ctx.save();
	ctx.translate(x, baseY);
	ctx.rotate(sway);
	ctx.fillStyle = "#8a5a3b";
	ctx.fillRect(-s * .07, -s * .55, s * .14, s * .56);
	const blob = (dx, dy, r, c) => {
		ctx.fillStyle = c;
		ctx.beginPath();
		ctx.arc(dx * s, -s * .55 + dy * s, r * s, 0, TAU$4);
		ctx.fill();
	};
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
	ctx.strokeStyle = "#3fa96a";
	ctx.lineWidth = s * .14;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.lineTo(0, -s * 1.1);
	ctx.stroke();
	ctx.fillStyle = color;
	for (let i = 0; i < 5; i++) {
		const a = i / 5 * TAU$4;
		ctx.beginPath();
		ctx.arc(Math.cos(a) * s * .38, -s * 1.1 + Math.sin(a) * s * .38, s * .3, 0, TAU$4);
		ctx.fill();
	}
	ctx.fillStyle = "#ffd166";
	ctx.beginPath();
	ctx.arc(0, -s * 1.1, s * .24, 0, TAU$4);
	ctx.fill();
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
		const x = (.1 + i * .24 + t * (.02 + i * .005)) % 1.1 * w;
		const y = h * (.3 + .12 * Math.sin(t * 1.4 + i * 2)) + h * (i % 2) * .12;
		const flap = Math.abs(Math.sin(t * 7 + i));
		ctx.fillStyle = colors[i % 4];
		ctx.save();
		ctx.translate(x, y);
		ctx.beginPath();
		ctx.ellipse(-h * .012, 0, h * .012 * (.4 + flap), h * .014, -.4, 0, TAU$4);
		ctx.fill();
		ctx.beginPath();
		ctx.ellipse(h * .012, 0, h * .012 * (.4 + flap), h * .014, .4, 0, TAU$4);
		ctx.fill();
		ctx.restore();
	}
}
function bubbles(ctx, w, h, t, n = 18) {
	for (let i = 0; i < n; i++) {
		const bx = i * 83 % 100 / 100;
		const drift = (t * (.03 + i % 4 * .01) + i * .11) % 1.2 - .1;
		const r = h * (.007 + i % 3 * .006);
		const x = bx * w + Math.sin(t + i) * w * .012;
		const y = (1 - drift) * h;
		ctx.strokeStyle = "rgba(255,255,255,0.55)";
		ctx.lineWidth = r * .28;
		ctx.beginPath();
		ctx.arc(x, y, r, 0, TAU$4);
		ctx.stroke();
		ctx.fillStyle = "rgba(255,255,255,0.16)";
		ctx.fill();
	}
}
function fish(ctx, w, h, t, n = 5) {
	const colors = [
		"#ff9f1c",
		"#ffd166",
		"#ff6fb5",
		"#4dd4ac",
		"#ffffff"
	];
	for (let i = 0; i < n; i++) {
		const dir = i % 2 === 0 ? 1 : -1;
		const p = (t * (.03 + i * .008) + i * .19) % 1.2;
		const x = dir > 0 ? p * w * 1.1 - w * .05 : w * 1.05 - p * w * 1.1;
		const y = h * (.2 + i * .17 % .6) + Math.sin(t * 2 + i) * h * .02;
		const s = h * (.026 + i % 3 * .008);
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(dir, 1);
		ctx.fillStyle = colors[i % colors.length];
		ctx.beginPath();
		ctx.ellipse(0, 0, s, s * .6, 0, 0, TAU$4);
		ctx.fill();
		ctx.beginPath();
		ctx.moveTo(-s, 0);
		ctx.lineTo(-s * 1.7, -s * .5);
		ctx.lineTo(-s * 1.7, s * .5);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#2b1f4a";
		ctx.beginPath();
		ctx.arc(s * .45, -s * .12, s * .11, 0, TAU$4);
		ctx.fill();
		ctx.restore();
	}
}
function seaweed(ctx, w, h, t) {
	for (let i = 0; i < 7; i++) {
		const x = w * (.05 + i * .15);
		const hh = h * (.14 + i % 3 * .05);
		ctx.strokeStyle = i % 2 ? "#2f9e6e" : "#37b98a";
		ctx.lineWidth = h * .012;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(x, h);
		for (let k = 1; k <= 4; k++) {
			const p = k / 4;
			ctx.lineTo(x + Math.sin(t * 1.4 + i + p * 3) * w * .012, h - hh * p);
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
		ctx.fillStyle = colors[i % 3];
		for (let k = -1; k <= 1; k++) {
			ctx.beginPath();
			ctx.ellipse(x + k * w * .018, h * .97, w * .012, h * (.05 + i % 2 * .02), k * .35, 0, TAU$4);
			ctx.fill();
		}
	}
}
function hills(ctx, w, h, y, color, count = 3) {
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.moveTo(0, h);
	for (let i = 0; i <= count; i++) {
		const cx = i / count * w;
		ctx.quadraticCurveTo(cx - w / (count * 2), h * (y - .08), cx, h * y);
	}
	ctx.lineTo(w, h);
	ctx.closePath();
	ctx.fill();
}
function snowfall(ctx, w, h, t, n = 60) {
	ctx.fillStyle = "rgba(255,255,255,0.9)";
	for (let i = 0; i < n; i++) {
		const x = i * 37 % 100 / 100 * w + Math.sin(t * .8 + i) * w * .02;
		const y = (t * (.04 + i % 5 * .012) + i * .07) % 1.1 * h;
		ctx.beginPath();
		ctx.arc(x, y, h * (.003 + i % 3 * .002), 0, TAU$4);
		ctx.fill();
	}
}
function mountains(ctx, w, h, y, color, snowCap = false) {
	const peaks = 4;
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.moveTo(-w * .1, h * y + h * .2);
	for (let i = 0; i <= peaks; i++) {
		const x = i / peaks * w;
		ctx.lineTo(x - w * .08, h * y + h * .2);
		ctx.lineTo(x, h * (y - .1 - i % 2 * .05));
		ctx.lineTo(x + w * .08, h * y + h * .2);
	}
	ctx.lineTo(w * 1.1, h * y + h * .2);
	ctx.closePath();
	ctx.fill();
	if (snowCap) {
		ctx.fillStyle = "rgba(255,255,255,0.9)";
		for (let i = 0; i <= peaks; i++) {
			const x = i / peaks * w;
			const py = h * (y - .1 - i % 2 * .05);
			ctx.beginPath();
			ctx.moveTo(x, py);
			ctx.lineTo(x - w * .022, py + h * .035);
			ctx.lineTo(x + w * .022, py + h * .035);
			ctx.closePath();
			ctx.fill();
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
	ctx.save();
	ctx.globalAlpha = alpha;
	ctx.lineWidth = h * .028;
	colors.forEach((c, i) => {
		ctx.strokeStyle = c;
		ctx.beginPath();
		ctx.arc(w * .5, h * .92, h * (.52 - i * .03), Math.PI, TAU$4);
		ctx.stroke();
	});
	ctx.restore();
}
function planet(ctx, x, y, r, c1, c2, ring = false) {
	const g = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
	g.addColorStop(0, c1);
	g.addColorStop(1, c2);
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$4);
	ctx.fill();
	if (ring) {
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(-.4);
		ctx.strokeStyle = "rgba(255,220,150,0.8)";
		ctx.lineWidth = r * .14;
		ctx.beginPath();
		ctx.ellipse(0, 0, r * 1.7, r * .5, 0, 0, TAU$4);
		ctx.stroke();
		ctx.restore();
	}
}
function moon(ctx, x, y, r) {
	glow(ctx, x, y, r * 3, "rgba(255,247,214,0.35)");
	ctx.fillStyle = "#fff6d6";
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$4);
	ctx.fill();
	ctx.fillStyle = "rgba(226,214,178,0.75)";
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
		]
	].forEach(([dx, dy, rr]) => {
		ctx.beginPath();
		ctx.arc(x + dx * r, y + dy * r, rr * r, 0, TAU$4);
		ctx.fill();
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
	ctx.strokeStyle = "rgba(255,255,255,0.7)";
	ctx.lineWidth = h * .004;
	ctx.beginPath();
	ctx.moveTo(0, h * .06);
	ctx.quadraticCurveTo(w * .5, h * .14, w, h * .06);
	ctx.stroke();
	for (let i = 0; i <= 14; i++) {
		const p = i / 14;
		const x = p * w;
		const y = h * .06 + Math.sin(p * Math.PI) * h * .06;
		ctx.fillStyle = colors[i % colors.length];
		ctx.beginPath();
		ctx.moveTo(x - w * .012, y);
		ctx.lineTo(x + w * .012, y);
		ctx.lineTo(x, y + h * .045 + Math.sin(t * 2 + i) * h * .004);
		ctx.closePath();
		ctx.fill();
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
		const r = h * .035;
		ctx.fillStyle = colors[i % colors.length];
		ctx.beginPath();
		ctx.ellipse(x, y, r * .82, r, 0, 0, TAU$4);
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.6)";
		ctx.lineWidth = h * .003;
		ctx.beginPath();
		ctx.moveTo(x, y + r);
		ctx.quadraticCurveTo(x + w * .008, y + r + h * .05, x, y + r + h * .1);
		ctx.stroke();
	}
}
function floatingIsland(ctx, x, y, s) {
	ctx.fillStyle = "#8ce99a";
	ctx.beginPath();
	ctx.ellipse(x, y, s, s * .34, 0, 0, TAU$4);
	ctx.fill();
	ctx.fillStyle = "#a07555";
	ctx.beginPath();
	ctx.moveTo(x - s * .92, y + s * .1);
	ctx.quadraticCurveTo(x, y + s * 1.05, x + s * .92, y + s * .1);
	ctx.closePath();
	ctx.fill();
}
var light = (tint, tintAlpha, rim, rimAlpha) => ({
	tint,
	tintAlpha,
	rim,
	rimAlpha
});
var SCENES = [
	{
		id: "forest",
		name: "Enchanted Forest",
		emoji: "🌳",
		dark: false,
		light: light("#ffd79a", .16, "rgba(255,224,150,0.55)", .9),
		draw: (ctx, w, h, t) => {
			sky(ctx, w, h, [
				[0, "#8fd7ff"],
				[.45, "#c8f0d2"],
				[.75, "#ffeec2"]
			]);
			glow(ctx, w * .18, h * .1, h * .5, "rgba(255,246,200,0.75)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.6)", 3);
			hills(ctx, w, h, .72, "#5fc47f");
			ground(ctx, w, h, "#8ce99a", "#3b9c62");
			for (let i = 0; i < 6; i++) {
				const sway = Math.sin(t * .9 + i) * .015;
				tree(ctx, w * (.06 + i * .19), h * (.8 + i % 2 * .03), h * (.3 + i % 3 * .05), "#54c07a", "#2f8f55", sway);
			}
			for (let i = 0; i < 9; i++) flower(ctx, w * (.04 + i * .11), h * (.9 + i % 2 * .05), h * .022, [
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
				[0, "#b7e3ff"],
				[.5, "#ffe3f4"],
				[1, "#fff2c9"]
			]);
			rainbowArc(ctx, w, h, .6);
			clouds(ctx, w, h, t, "rgba(255,255,255,0.9)", 5);
			for (let i = 0; i < 12; i++) {
				const y = h * (.15 + i * .13 % .55) + Math.sin(t * 1.2 + i) * h * .012;
				star(ctx, w * ((i * .083 + .04) % 1), y, h * .014, [
					"#ffd166",
					"#ff8fab",
					"#7aa2ff"
				][i % 3]);
			}
			ground(ctx, w, h, "#a6f0b8", "#4cbb7d");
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
				[0, "#140b39"],
				[.55, "#2a1b63"],
				[1, "#4b2a7a"]
			]);
			glow(ctx, w * .8, h * .2, h * .55, "rgba(160,110,255,0.35)");
			twinkles(ctx, w, h, t, 40, 1);
			planet(ctx, w * .14, h * .24, h * .075, "#ff9f6b", "#c2502a");
			planet(ctx, w * .86, h * .62, h * .1, "#ffd88f", "#c98a2f", true);
			moon(ctx, w * .72, h * .16, h * .05);
			const rx = t * .05 % 1.2 * w - w * .1;
			ctx.save();
			ctx.translate(rx, h * .42 + Math.sin(t) * h * .01);
			ctx.fillStyle = "#f4f6ff";
			ctx.beginPath();
			ctx.ellipse(0, 0, h * .035, h * .016, 0, 0, TAU$4);
			ctx.fill();
			ctx.fillStyle = "#ff5c7a";
			ctx.beginPath();
			ctx.moveTo(-h * .035, 0);
			ctx.lineTo(-h * .06, -h * .018);
			ctx.lineTo(-h * .06, h * .018);
			ctx.closePath();
			ctx.fill();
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
				[0, "#1fa2d8"],
				[.5, "#1273ad"],
				[1, "#0b4e80"]
			]);
			for (let i = 0; i < 5; i++) {
				ctx.save();
				ctx.globalAlpha = .12 + .05 * Math.sin(t + i);
				ctx.fillStyle = "#dff6ff";
				ctx.beginPath();
				ctx.moveTo(w * (.05 + i * .2), 0);
				ctx.lineTo(w * (.14 + i * .2), 0);
				ctx.lineTo(w * (.3 + i * .2), h);
				ctx.lineTo(w * (.02 + i * .2), h);
				ctx.closePath();
				ctx.fill();
				ctx.restore();
			}
			ground(ctx, w, h, "#f2dfae", "#cdae74", .88);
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
				[0, "#ffc27a"],
				[.5, "#ffd9a0"],
				[1, "#cfe9a8"]
			]);
			glow(ctx, w * .7, h * .16, h * .4, "rgba(255,220,160,0.7)");
			mountains(ctx, w, h, .62, "#7a6a86");
			ctx.fillStyle = "#6b4b4b";
			ctx.beginPath();
			ctx.moveTo(w * .12, h * .72);
			ctx.lineTo(w * .26, h * .42);
			ctx.lineTo(w * .4, h * .72);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = "#ff7043";
			ctx.beginPath();
			ctx.moveTo(w * .23, h * .45);
			ctx.lineTo(w * .26, h * .42);
			ctx.lineTo(w * .29, h * .45);
			ctx.lineTo(w * .27, h * .56);
			ctx.lineTo(w * .25, h * .56);
			ctx.closePath();
			ctx.fill();
			for (let i = 0; i < 3; i++) puff(ctx, w * .26 + Math.sin(t + i) * w * .01, h * (.36 - i * .06), h * .026, "rgba(200,190,190,0.55)");
			ground(ctx, w, h, "#8fbf6a", "#4d8a47");
			for (let i = 0; i < 4; i++) tree(ctx, w * (.1 + i * .27), h * (.82 + i % 2 * .03), h * .26, "#3f9f5f", "#2b7a45", Math.sin(t * .7 + i) * .012);
			ctx.fillStyle = "#8a8177";
			for (let i = 0; i < 5; i++) {
				ctx.beginPath();
				ctx.ellipse(w * (.08 + i * .22), h * (.92 + i % 2 * .04), w * .022, h * .018, 0, 0, TAU$4);
				ctx.fill();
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
				[0, "#b39bff"],
				[.5, "#ffc9e6"],
				[1, "#ffe8c2"]
			]);
			twinkles(ctx, w, h, t, 14, .5);
			clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 4);
			const cx = w * .5;
			const baseY = h * .74;
			ctx.fillStyle = "#efe6ff";
			[
				[-.18, .24],
				[0, .32],
				[.18, .24]
			].forEach(([dx, hh]) => {
				const tw = w * .06;
				ctx.fillStyle = "#f2ebff";
				ctx.fillRect(cx + dx * w - tw / 2, baseY - h * hh, tw, h * hh);
				ctx.fillStyle = "#c48bff";
				ctx.beginPath();
				ctx.moveTo(cx + dx * w - tw * .75, baseY - h * hh);
				ctx.lineTo(cx + dx * w, baseY - h * hh - h * .1);
				ctx.lineTo(cx + dx * w + tw * .75, baseY - h * hh);
				ctx.closePath();
				ctx.fill();
				ctx.fillStyle = "#7aa2ff";
				ctx.fillRect(cx + dx * w - tw * .13, baseY - h * hh * .55, tw * .26, h * .05);
			});
			ctx.fillStyle = "#e7dcff";
			ctx.fillRect(cx - w * .17, baseY - h * .14, w * .34, h * .14);
			ctx.fillStyle = "#8a5a3b";
			ctx.beginPath();
			ctx.moveTo(cx - w * .035, baseY);
			ctx.lineTo(cx - w * .035, baseY - h * .06);
			ctx.quadraticCurveTo(cx, baseY - h * .11, cx + w * .035, baseY - h * .06);
			ctx.lineTo(cx + w * .035, baseY);
			ctx.closePath();
			ctx.fill();
			ground(ctx, w, h, "#a6f0b8", "#49b177");
			for (let i = 0; i < 8; i++) flower(ctx, w * (.05 + i * .13), h * (.9 + i % 2 * .05), h * .02, ["#ff8fab", "#ffd166"][i % 2], Math.sin(t + i) * .05);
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
				[0, "#9fdcff"],
				[.55, "#dff7d8"],
				[1, "#fff3c4"]
			]);
			glow(ctx, w * .85, h * .12, h * .42, "rgba(255,246,190,0.8)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.7)", 3);
			ground(ctx, w, h, "#9df0a6", "#3fa96a", .72);
			for (let i = 0; i < 4; i++) tree(ctx, w * (.09 + i * .29), h * .78, h * .22, "#63cd85", "#3d9c60", Math.sin(t * .8 + i) * .014);
			for (let row = 0; row < 3; row++) for (let i = 0; i < 11; i++) flower(ctx, w * (.03 + i * .095) + row * w * .03, h * (.82 + row * .07), h * (.02 + row * .007), [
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
				[0, "#7ec8ff"],
				[.6, "#c9e9ff"],
				[1, "#ffe9f2"]
			]);
			clouds(ctx, w, h, t, "rgba(255,255,255,0.95)", 6);
			floatingIsland(ctx, w * .18, h * .66 + Math.sin(t) * h * .008, h * .09);
			floatingIsland(ctx, w * .82, h * .56 + Math.sin(t + 1.6) * h * .008, h * .07);
			tree(ctx, w * .18, h * .64 + Math.sin(t) * h * .008, h * .14, "#63cd85", "#3d9c60", Math.sin(t) * .02);
			for (let i = 0; i < 6; i++) puff(ctx, (.1 + i * .19 + t * .004) % 1.2 * w, h * (.84 + i % 2 * .07), h * .07, "rgba(255,255,255,0.95)");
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
				[0, "#ffe9c9"],
				[.7, "#ffdcae"],
				[1, "#f6c78d"]
			]);
			ctx.fillStyle = "rgba(255,255,255,0.25)";
			for (let i = 0; i < 10; i++) ctx.fillRect(w * (i * .1), 0, w * .05, h * .8);
			ctx.fillStyle = "#8a5a3b";
			ctx.fillRect(w * .06, h * .1, w * .34, h * .34);
			ctx.fillStyle = "#2f6b4f";
			ctx.fillRect(w * .075, h * .115, w * .31, h * .31);
			ctx.strokeStyle = "rgba(255,255,255,0.75)";
			ctx.lineWidth = h * .006;
			ctx.beginPath();
			ctx.moveTo(w * .11, h * .35);
			ctx.lineTo(w * .2, h * .22);
			ctx.lineTo(w * .28, h * .35);
			ctx.closePath();
			ctx.stroke();
			ctx.fillStyle = "#c98a5a";
			ctx.fillRect(w * .62, h * .3, w * .3, h * .02);
			const bookColors = [
				"#ff5c7a",
				"#ffd166",
				"#4dd4ac",
				"#7aa2ff",
				"#c48bff"
			];
			for (let i = 0; i < 9; i++) {
				ctx.fillStyle = bookColors[i % 5];
				const bh = h * (.08 + i % 3 * .02);
				ctx.fillRect(w * (.635 + i * .03), h * .3 - bh, w * .022, bh);
			}
			[
				"A",
				"B",
				"C"
			].forEach((c, i) => {
				ctx.fillStyle = [
					"#ff8fab",
					"#ffd166",
					"#7aa2ff"
				][i];
				ctx.save();
				ctx.translate(w * (.5 + i * .06), h * (.14 + Math.sin(t + i) * .006));
				ctx.rotate((i - 1) * .12);
				ctx.fillRect(-w * .022, -h * .035, w * .044, h * .07);
				ctx.fillStyle = "#ffffff";
				ctx.font = `800 ${h * .045}px 'Baloo 2', system-ui, sans-serif`;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(c, 0, h * .004);
				ctx.restore();
			});
			ground(ctx, w, h, "#e8b98a", "#c88f5e", .8);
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
				[0, "#dff3ff"],
				[.7, "#bfe6f7"],
				[1, "#a5d8ef"]
			]);
			ctx.strokeStyle = "rgba(255,255,255,0.4)";
			ctx.lineWidth = h * .003;
			for (let i = 0; i < 12; i++) {
				ctx.beginPath();
				ctx.moveTo(w * i * .09, 0);
				ctx.lineTo(w * i * .09, h * .8);
				ctx.stroke();
			}
			ctx.save();
			ctx.translate(w * .2, h * .22);
			ctx.strokeStyle = "#7aa2ff";
			ctx.lineWidth = h * .006;
			for (let i = 0; i < 3; i++) {
				ctx.save();
				ctx.rotate(i / 3 * Math.PI + t * .3);
				ctx.beginPath();
				ctx.ellipse(0, 0, h * .09, h * .032, 0, 0, TAU$4);
				ctx.stroke();
				ctx.restore();
			}
			ctx.fillStyle = "#ff5c7a";
			ctx.beginPath();
			ctx.arc(0, 0, h * .018, 0, TAU$4);
			ctx.fill();
			ctx.restore();
			const bench = h * .78;
			const beaker = (x, liquid, sc) => {
				ctx.fillStyle = "rgba(255,255,255,0.55)";
				ctx.fillRect(x, bench - h * .14 * sc, w * .05, h * .14 * sc);
				ctx.fillStyle = liquid;
				ctx.fillRect(x, bench - h * .075 * sc, w * .05, h * .075 * sc);
				for (let i = 0; i < 3; i++) {
					ctx.fillStyle = "rgba(255,255,255,0.7)";
					ctx.beginPath();
					ctx.arc(x + w * .012 + i * w * .014, bench - h * .075 * sc + (t * .3 + i * .3) % 1 * -h * .05, h * .005, 0, TAU$4);
					ctx.fill();
				}
			};
			beaker(w * .62, "#4dd4ac", 1);
			beaker(w * .7, "#ff8fab", .8);
			beaker(w * .78, "#ffd166", 1.15);
			ctx.fillStyle = "#cfd9e6";
			ctx.fillRect(0, bench, w, h - bench);
			ctx.fillStyle = "#b8c4d4";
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
				[0, "#8ec6f0"],
				[.55, "#cfe8fb"],
				[1, "#f2f9ff"]
			]);
			mountains(ctx, w, h, .66, "#b9d4ea", true);
			ground(ctx, w, h, "#ffffff", "#d7e8f5");
			for (let i = 0; i < 5; i++) {
				const x = w * (.08 + i * .22);
				const s = h * (.24 + i % 2 * .05);
				ctx.fillStyle = "#8a5a3b";
				ctx.fillRect(x - s * .03, h * .82 - s * .28, s * .06, s * .28);
				for (let k = 0; k < 3; k++) {
					ctx.fillStyle = k % 2 ? "#2f8f55" : "#3aa869";
					ctx.beginPath();
					ctx.moveTo(x - s * (.2 - k * .045), h * .82 - s * (.24 + k * .16));
					ctx.lineTo(x, h * .82 - s * (.42 + k * .16));
					ctx.lineTo(x + s * (.2 - k * .045), h * .82 - s * (.24 + k * .16));
					ctx.closePath();
					ctx.fill();
				}
				ctx.fillStyle = "rgba(255,255,255,0.85)";
				ctx.beginPath();
				ctx.ellipse(x, h * .82 - s * .58, s * .09, s * .03, 0, 0, TAU$4);
				ctx.fill();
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
				[0, "#63c8ff"],
				[.5, "#a9e6ff"],
				[1, "#ffe6b3"]
			]);
			glow(ctx, w * .8, h * .14, h * .4, "rgba(255,246,190,0.8)");
			clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 3);
			ctx.fillStyle = "#2ba7d6";
			ctx.fillRect(0, h * .6, w, h * .2);
			ctx.strokeStyle = "rgba(255,255,255,0.55)";
			ctx.lineWidth = h * .005;
			for (let i = 0; i < 5; i++) {
				ctx.beginPath();
				const y = h * (.63 + i * .032);
				ctx.moveTo(0, y);
				for (let x = 0; x <= w; x += w / 12) ctx.lineTo(x, y + Math.sin(x / (w / 6) + t * 1.4 + i) * h * .006);
				ctx.stroke();
			}
			ground(ctx, w, h, "#ffe9b8", "#e8c68a");
			for (let i = 0; i < 3; i++) {
				const x = w * (.1 + i * .36);
				const s = h * (.3 + i % 2 * .06);
				ctx.save();
				ctx.translate(x, h * .82);
				ctx.rotate(Math.sin(t * .8 + i) * .02 - .06);
				ctx.strokeStyle = "#a0714a";
				ctx.lineWidth = s * .07;
				ctx.lineCap = "round";
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.quadraticCurveTo(s * .1, -s * .5, 0, -s);
				ctx.stroke();
				for (let k = 0; k < 6; k++) {
					const a = k / 6 * TAU$4;
					ctx.strokeStyle = k % 2 ? "#3aa869" : "#2f8f55";
					ctx.lineWidth = s * .06;
					ctx.beginPath();
					ctx.moveTo(0, -s);
					ctx.quadraticCurveTo(Math.cos(a) * s * .22, -s - Math.abs(Math.sin(a)) * s * .2, Math.cos(a) * s * .42, -s + Math.sin(a) * s * .1);
					ctx.stroke();
				}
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
				[0, "#5b2a5f"],
				[.5, "#c04a55"],
				[1, "#ff9f4a"]
			]);
			glow(ctx, w * .5, h * .6, h * .5, "rgba(255,140,60,0.4)");
			mountains(ctx, w, h, .6, "#4b2f4a");
			ctx.fillStyle = "#3a2438";
			ctx.beginPath();
			ctx.moveTo(w * .32, h * .78);
			ctx.lineTo(w * .5, h * .3);
			ctx.lineTo(w * .68, h * .78);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = "#ff7043";
			ctx.beginPath();
			ctx.moveTo(w * .46, h * .34);
			ctx.lineTo(w * .5, h * .3);
			ctx.lineTo(w * .54, h * .34);
			ctx.quadraticCurveTo(w * .52, h * .52, w * .55, h * .66);
			ctx.lineTo(w * .45, h * .66);
			ctx.quadraticCurveTo(w * .48, h * .5, w * .46, h * .34);
			ctx.closePath();
			ctx.fill();
			for (let i = 0; i < 8; i++) {
				const p = (t * .5 + i * .13) % 1;
				ctx.fillStyle = `rgba(255,${140 + i * 8},80,${.9 - p * .9})`;
				ctx.beginPath();
				ctx.arc(w * (.5 + Math.sin(i * 2) * .05 * p * 2), h * (.3 - p * .18), h * .008, 0, TAU$4);
				ctx.fill();
			}
			for (let i = 0; i < 4; i++) puff(ctx, w * .5 + Math.sin(t * .5 + i) * w * .03, h * (.24 - i * .05), h * .035, "rgba(120,100,110,0.45)");
			ground(ctx, w, h, "#5c4a52", "#33262e");
			ctx.fillStyle = "#453640";
			for (let i = 0; i < 6; i++) {
				ctx.beginPath();
				ctx.ellipse(w * (.06 + i * .18), h * (.9 + i % 2 * .05), w * .025, h * .02, 0, 0, TAU$4);
				ctx.fill();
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
				[0, "#0d1440"],
				[.55, "#22306e"],
				[1, "#4a4f9c"]
			]);
			twinkles(ctx, w, h, t, 34, .85);
			moon(ctx, w * .8, h * .18, h * .075);
			for (let i = 0; i < 4; i++) puff(ctx, (.1 + i * .27 + t * .004) % 1.3 * w - w * .1, h * (.28 + i % 2 * .1), h * .045, "rgba(180,190,255,0.28)");
			hills(ctx, w, h, .78, "#1c2450");
			ground(ctx, w, h, "#2b3566", "#161d3f", .85);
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
				[0, "#6f5bd6"],
				[.5, "#ff8fb8"],
				[1, "#ffd7a0"]
			]);
			twinkles(ctx, w, h, t, 16, .5);
			const tent = (x, s, c1) => {
				ctx.fillStyle = "#ffffff";
				ctx.beginPath();
				ctx.moveTo(x - s, h * .78);
				ctx.lineTo(x, h * .78 - s * 1.1);
				ctx.lineTo(x + s, h * .78);
				ctx.closePath();
				ctx.fill();
				ctx.save();
				ctx.beginPath();
				ctx.moveTo(x - s, h * .78);
				ctx.lineTo(x, h * .78 - s * 1.1);
				ctx.lineTo(x + s, h * .78);
				ctx.closePath();
				ctx.clip();
				ctx.fillStyle = c1;
				for (let i = -3; i <= 3; i++) ctx.fillRect(x + i * s * .3, h * .78 - s * 1.2, s * .15, s * 1.3);
				ctx.restore();
				ctx.fillStyle = "#ffd166";
				ctx.beginPath();
				ctx.arc(x, h * .78 - s * 1.16, s * .08, 0, TAU$4);
				ctx.fill();
			};
			tent(w * .16, h * .13, "#ff5c7a");
			tent(w * .84, h * .11, "#4dd4ac");
			bunting(ctx, w, h, t);
			balloons(ctx, w, h, t, 5);
			ground(ctx, w, h, "#9ce7a8", "#48ae74");
			for (let i = 0; i < 12; i++) {
				ctx.fillStyle = `rgba(255,240,180,${.35 + (.5 + .5 * Math.sin(t * 4 + i)) * .5})`;
				ctx.beginPath();
				ctx.arc(w * (.04 + i * .085), h * .8, h * .007, 0, TAU$4);
				ctx.fill();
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
				[0, "#6fe0ff"],
				[.5, "#39b8e8"],
				[1, "#1b83b8"]
			]);
			glow(ctx, w * .35, h * .05, h * .55, "rgba(255,255,255,0.5)");
			for (let i = 0; i < 4; i++) {
				ctx.save();
				ctx.globalAlpha = .14 + .06 * Math.sin(t * 1.2 + i);
				ctx.fillStyle = "#ffffff";
				ctx.beginPath();
				ctx.moveTo(w * (.12 + i * .24), 0);
				ctx.lineTo(w * (.2 + i * .24), 0);
				ctx.lineTo(w * (.34 + i * .24), h * .9);
				ctx.lineTo(w * (.08 + i * .24), h * .9);
				ctx.closePath();
				ctx.fill();
				ctx.restore();
			}
			ground(ctx, w, h, "#ffeec2", "#dcc189", .88);
			seaweed(ctx, w, h, t);
			coral(ctx, w, h);
			fish(ctx, w, h, t, 7);
			const tx = t * .02 % 1.2 * w - w * .1;
			ctx.fillStyle = "#3aa869";
			ctx.beginPath();
			ctx.ellipse(tx, h * .5 + Math.sin(t) * h * .01, h * .05, h * .032, 0, 0, TAU$4);
			ctx.fill();
			ctx.fillStyle = "#8ce99a";
			ctx.beginPath();
			ctx.arc(tx + h * .055, h * .5 + Math.sin(t) * h * .01, h * .018, 0, TAU$4);
			ctx.fill();
			bubbles(ctx, w, h, t, 22);
		}
	}
];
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
	background: DEFAULT_BACKGROUND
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
var TAU$3 = Math.PI * 2;
var FONT = "'Baloo 2', 'Nunito', system-ui, sans-serif";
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
var clamp01$2 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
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
		const a = i / 16 * TAU$3 + t * .04;
		ctx.beginPath();
		ctx.moveTo(cx, cy);
		ctx.arc(cx, cy, reach, a, a + TAU$3 / 34);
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
		ctx.arc(x, y, (3 + i % 4 * 2) * u, 0, TAU$3);
		ctx.fill();
	}
	ctx.restore();
}
var headingFor = (quiz) => QUIZ_TYPES.find((q) => q.id === quiz.quizType)?.heading ?? "GK QUIZ";
/** Big title shown while the host walks in and greets, before the question. */
function drawTitle(ctx, quiz, s, l) {
	const alpha = clamp01$2(s.boardIn) * (1 - clamp01$2(s.questionIn * 2));
	if (alpha <= 0) return;
	const u = l.u;
	const cx = l.portrait ? 540 * u : 736 * u;
	const cy = l.portrait ? 760 * u : 540 * u;
	const maxW = (l.portrait ? 940 : 1200) * u;
	ctx.save();
	ctx.globalAlpha = alpha;
	ctx.translate(cx, cy);
	const pop = .9 + .1 * clamp01$2(s.boardIn);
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
	ctx.font = `800 ${36 * u}px ${FONT}`;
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
	const p = clamp01$2(s.questionIn);
	if (p <= 0) return;
	const u = l.u;
	const q = l.question;
	const explaining = s.beat?.kind === "explanation";
	const swap = explaining && s.beat ? clamp01$2((s.t - s.beat.start) / .35) : 1;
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
	ctx.font = `800 ${36 * u}px ${FONT}`;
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
		const scale = Math.max(box.w / image.naturalWidth, box.h / image.naturalHeight) * Math.max(1, option.scale);
		const dw = image.naturalWidth * scale;
		const dh = image.naturalHeight * scale;
		const panX = Math.max(-40, Math.min(40, option.x)) / 80;
		const panY = Math.max(-40, Math.min(40, option.y)) / 80;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(image, box.x + (box.w - dw) * (.5 - panX), box.y + (box.h - dh) * (.5 - panY), dw, dh);
		return;
	}
	ctx.fillStyle = "#8a7fb5";
	ctx.font = `800 ${46 * u}px ${FONT}`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(`Image ${key}`, box.x + box.w / 2, box.y + box.h / 2);
}
function drawCheck(ctx, x, y, r) {
	setShadow(ctx, "rgba(0,40,20,0.45)", r * .4, r * .12);
	ctx.fillStyle = linear(ctx, x, y - r, x, y + r, ["#4cf0a3", "#0fae60"]);
	ctx.beginPath();
	ctx.arc(x, y, r, 0, TAU$3);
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
	const p = clamp01$2(s.optionsIn[index]);
	if (p <= 0) return;
	const u = l.u;
	const card = l.cards[index];
	const isCorrect = key === quiz.correct;
	const reveal = clamp01$2(s.reveal);
	const win = isCorrect ? reveal : 0;
	const lose = isCorrect ? 0 : reveal;
	const reading = s.beat?.kind === "read-option" && s.beat.option === key ? clamp01$2((s.t - s.beat.start) / .25) : 0;
	const color = BADGE_COLORS[index];
	const radius = 38 * u;
	const scale = .82 + .18 * p + Math.sin(p * Math.PI) * .06 + reading * .035 + win * (.035 + Math.sin(s.t * 6) * .006) - lose * .025;
	ctx.save();
	ctx.globalAlpha = clamp01$2(p * 1.5);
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
	ctx.arc(bx, by, br, 0, TAU$3);
	ctx.fill();
	clearShadow(ctx);
	ctx.strokeStyle = "#ffffff";
	ctx.lineWidth = 6 * u;
	ctx.stroke();
	ctx.fillStyle = "#ffffff";
	ctx.font = `800 ${48 * u}px ${FONT}`;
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
		const left = 1 - clamp01$2((s.t - s.beat.start) / s.beat.dur);
		const color = left > .4 ? GOLD : left > .2 ? "#ff8a2a" : CORAL;
		setShadow(ctx, "rgba(8,2,35,0.55)", 30 * u, 12 * u);
		ctx.fillStyle = "#1d1147";
		ctx.beginPath();
		ctx.arc(0, 0, r, 0, TAU$3);
		ctx.fill();
		clearShadow(ctx);
		ctx.lineWidth = r * .15;
		ctx.lineCap = "round";
		ctx.strokeStyle = "rgba(255,255,255,0.16)";
		ctx.beginPath();
		ctx.arc(0, 0, r * .82, 0, TAU$3);
		ctx.stroke();
		ctx.strokeStyle = color;
		ctx.beginPath();
		ctx.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU$3 * left);
		ctx.stroke();
		const beat = 1.22 - Math.min(1, s.countdownPulse * 3) * .22;
		ctx.scale(beat, beat);
		ctx.fillStyle = "#ffffff";
		ctx.font = `800 ${r * .98}px ${FONT}`;
		ctx.fillText(String(s.countdown), 0, r * .07);
	} else if (s.reveal > 0) {
		const p = clamp01$2(s.reveal);
		const pop = p + Math.sin(p * Math.PI) * .18;
		ctx.scale(pop, pop);
		setShadow(ctx, "rgba(31,212,126,0.8)", 45 * u);
		ctx.fillStyle = linear(ctx, 0, -r, 0, r, ["#4cf0a3", "#0c9c56"]);
		ctx.beginPath();
		ctx.arc(0, 0, r, 0, TAU$3);
		ctx.fill();
		clearShadow(ctx);
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = 10 * u;
		ctx.stroke();
		ctx.fillStyle = "#ffffff";
		ctx.font = `800 ${r * 1.15}px ${FONT}`;
		ctx.fillText(quiz.correct, 0, r * .08);
	}
	ctx.restore();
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
var MAX_IMAGE_SIDE = 2048;
/** Read an upload and shrink very large photos: still sharp at 4K, much lighter to animate. */
async function readImage(file) {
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
			const src = await readImage(file);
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
														objectFit: "cover",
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
												1,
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
											children: [name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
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
var TAU$2 = Math.PI * 2;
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
function oval(ctx, x, y, rx, ry, angle = 0) {
	ctx.beginPath();
	ctx.ellipse(x, y, rx, ry, angle, 0, TAU$2);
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
	oval(ctx, .015, .035, .055, .04, .6);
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
	oval(ctx, x, y, r + .014, r + .014);
	ctx.fillStyle = vertical(ctx, y - r, y + r, C.dark, C.mid);
	ctx.fill();
	if (look.eyeOpen <= .3) {
		oval(ctx, x, y, r, r);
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
	oval(ctx, x, y, r, r);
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
	oval(ctx, ix, iy, ir, ir);
	ctx.fillStyle = radial(ctx, ix, iy, ir, [
		[0, "#ffc94d"],
		[.65, "#e8860c"],
		[1, "#7a3b06"]
	], ix, iy + ir * .45);
	ctx.fill();
	oval(ctx, ix, iy, ir * .66, ir * .66);
	ctx.fillStyle = "#170c2e";
	ctx.fill();
	ctx.fillStyle = "#ffffff";
	oval(ctx, ix - ir * .34, iy - ir * .36, ir * .27, ir * .3, -.5);
	ctx.fill();
	oval(ctx, ix + ir * .34, iy + ir * .3, ir * .11, ir * .11);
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
		oval(ctx, 0, depth * .82, w * .55, depth * .3);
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
	oval(ctx, -w * .28, -.008, w * .3, .008, -.25);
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
	oval(ctx, 0, -.038, .028, .018);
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
	oval(ctx, 0, .003, .022, .016);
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
	oval(ctx, -.21, -.9, .13, .05, -.55);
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
		oval(ctx, cx, -.535, .07, .045);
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
		oval(ctx, x - .012, y + .008, .007, .012);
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
	oval(ctx, 0, .008, .42 - lift * .08, .052 - lift * .012);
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
var TAU$1 = Math.PI * 2;
/** Draw any built-in character at (x, y) = feet position, `size` = body height. */
function drawCharacter(ctx, id, x, y, size, look) {
	switch (id) {
		case "owl":
			drawOwl(ctx, x, y, size, look);
			return;
		case "penguin":
			drawPenguin(ctx, x, y, size, look);
			return;
		case "panda":
			drawPanda(ctx, x, y, size, look);
			return;
		case "monkey":
			drawMonkey(ctx, x, y, size, look);
			return;
		case "bear":
			drawBear(ctx, x, y, size, look);
			return;
		case "bunny":
			drawBunny(ctx, x, y, size, look);
			return;
		case "brain":
			drawBrain(ctx, x, y, size, look);
			return;
		case "egg":
			drawEgg(ctx, x, y, size, look);
			return;
		case "bulb":
			drawBulb(ctx, x, y, size, look);
			return;
	}
}
function drawGroundShadow(ctx, w, h, alpha = .18) {
	ctx.save();
	ctx.globalAlpha = alpha;
	const g = ctx.createRadialGradient(0, 6, 0, 0, 6, w * .5);
	g.addColorStop(0, "#1b1033");
	g.addColorStop(1, "rgba(27,16,51,0)");
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.ellipse(0, 6, w * .5, h * .04, 0, 0, TAU$1);
	ctx.fill();
	ctx.restore();
}
/** Soft dark wash where a limb/head visually tucks behind another form. */
function contactShadow(ctx, cx, cy, rx, ry, rot = 0, alpha = .16) {
	ctx.save();
	ctx.globalAlpha = alpha;
	const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
	g.addColorStop(0, "#2a1810");
	g.addColorStop(1, "rgba(42,24,16,0)");
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU$1);
	ctx.fill();
	ctx.restore();
}
function topSheen(ctx, top, height, spanW, alpha = .22) {
	const g = ctx.createLinearGradient(0, top, 0, top + height);
	g.addColorStop(0, `rgba(255,255,255,${alpha})`);
	g.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = g;
	ctx.fillRect(-spanW, top, spanW * 2, height);
}
function furFringe(ctx, pathFn, color, width) {
	ctx.save();
	pathFn();
	ctx.strokeStyle = color;
	ctx.lineWidth = width;
	ctx.lineJoin = "round";
	ctx.globalAlpha = .5;
	ctx.stroke();
	ctx.restore();
}
function pawPad(ctx, cx, cy, r, color) {
	ctx.save();
	ctx.globalAlpha = .55;
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.ellipse(cx, cy, r * .55, r * .42, 0, 0, TAU$1);
	ctx.fill();
	[
		-1,
		0,
		1
	].forEach((i) => {
		ctx.beginPath();
		ctx.ellipse(cx + i * r * .42, cy - r * .55, r * .16, r * .13, 0, 0, TAU$1);
		ctx.fill();
	});
	ctx.restore();
}
function drawExpressiveEyes(ctx, exL, exR, eyeY, discR, look, irisLight = "#5aa0e6", irisDark = "#1d2b52") {
	[exL, exR].forEach((ex) => {
		ctx.save();
		ctx.globalAlpha = .12;
		ctx.fillStyle = "#2b1f4a";
		ctx.beginPath();
		ctx.ellipse(ex, eyeY + discR * .15, discR * 1.05, discR * 1.05, 0, 0, TAU$1);
		ctx.fill();
		ctx.restore();
		const wg = ctx.createRadialGradient(ex, eyeY - discR * .25, discR * .1, ex, eyeY, discR);
		wg.addColorStop(0, "#ffffff");
		wg.addColorStop(1, "#f1ede6");
		ctx.fillStyle = wg;
		ctx.beginPath();
		ctx.arc(ex, eyeY, discR, 0, TAU$1);
		ctx.fill();
	});
	const eyeR = discR * .6 * look.eyeScale;
	[exL, exR].forEach((ex) => {
		ctx.fillStyle = "#ffffff";
		ctx.beginPath();
		ctx.ellipse(ex, eyeY, eyeR, eyeR * 1.05 * look.eyeOpen, 0, 0, TAU$1);
		ctx.fill();
		if (look.eyeOpen > .3) {
			const px = ex + look.pupilX * eyeR * .7;
			const py = eyeY + look.pupilY * eyeR * .7;
			const ig = ctx.createRadialGradient(px, py, eyeR * .05, px, py, eyeR * .62);
			ig.addColorStop(0, irisLight);
			ig.addColorStop(.7, irisDark);
			ig.addColorStop(1, "#000000");
			ctx.fillStyle = ig;
			ctx.beginPath();
			ctx.arc(px, py, eyeR * .62, 0, TAU$1);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(px - eyeR * .22, py - eyeR * .26, eyeR * .2, 0, TAU$1);
			ctx.fill();
			ctx.globalAlpha = .8;
			ctx.beginPath();
			ctx.arc(px + eyeR * .24, py + eyeR * .2, eyeR * .09, 0, TAU$1);
			ctx.fill();
			ctx.globalAlpha = 1;
			ctx.strokeStyle = "rgba(0,0,0,0.12)";
			ctx.lineWidth = eyeR * .14;
			ctx.beginPath();
			ctx.arc(ex, eyeY, eyeR * 1.02, Math.PI * 1.1, Math.PI * 1.9);
			ctx.stroke();
		} else {
			ctx.strokeStyle = "#3a2a20";
			ctx.lineWidth = discR * .12;
			ctx.beginPath();
			ctx.arc(ex, eyeY, eyeR * .9, Math.PI * .15, Math.PI * .85);
			ctx.stroke();
		}
	});
}
function drawBrows(ctx, exL, exR, browY, discR, look, color) {
	ctx.strokeStyle = color;
	ctx.lineWidth = discR * .16;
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
		const by = browY - brow * discR * .35;
		ctx.save();
		ctx.translate(ex, by);
		ctx.rotate(brow * s);
		ctx.beginPath();
		ctx.moveTo(-discR * .55, 0);
		ctx.quadraticCurveTo(0, -discR * .28, discR * .55, 0);
		ctx.stroke();
		ctx.restore();
	});
}
function cheekBlush(ctx, cx, cy, rx, ry, alpha = .4) {
	ctx.save();
	const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
	g.addColorStop(0, `rgba(255,141,161,${alpha})`);
	g.addColorStop(1, "rgba(255,141,161,0)");
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU$1);
	ctx.fill();
	ctx.restore();
}
function noseShine(ctx, cx, cy, r) {
	ctx.save();
	ctx.globalAlpha = .75;
	ctx.fillStyle = "#ffffff";
	ctx.beginPath();
	ctx.ellipse(cx - r * .3, cy - r * .3, r * .28, r * .18, -.4, 0, TAU$1);
	ctx.fill();
	ctx.restore();
}
function drawPenguin(ctx, x, y, size, look) {
	const w = size * .58;
	const h = size;
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .45 + look.spin);
	drawGroundShadow(ctx, w * .95, h);
	const waddle = Math.sin(look.legPhase);
	const hipSway = waddle * size * .035;
	const bodyLean = waddle * .06;
	const bodyBottomY = -size * .12;
	const bodyTopY = -h * .9;
	ctx.save();
	ctx.rotate(bodyLean);
	contactShadow(ctx, hipSway, -size * .03, w * .4, size * .05, 0, .14);
	[-1, 1].forEach((s) => {
		const fg = ctx.createLinearGradient(0, -size * .05, 0, size * .02);
		fg.addColorStop(0, "#f6b544");
		fg.addColorStop(1, "#c96a18");
		ctx.fillStyle = fg;
		ctx.beginPath();
		ctx.ellipse(s * w * .2 + hipSway * .6, -size * .01, size * .09, size * .032, s * .08, 0, TAU$1);
		ctx.fill();
		ctx.fillStyle = "#e59622";
		[
			-1,
			0,
			1
		].forEach((toe) => {
			ctx.beginPath();
			ctx.ellipse(s * w * .2 + hipSway * .6 + toe * size * .022, size * .018, size * .018, size * .012, s * .1, 0, TAU$1);
			ctx.fill();
		});
	});
	const bodyPath = () => {
		ctx.beginPath();
		ctx.moveTo(hipSway - w * .16, bodyTopY + h * .06);
		ctx.bezierCurveTo(hipSway - w * .46, bodyTopY + h * .16, hipSway - w * .58, bodyBottomY - h * .42, hipSway - w * .52, bodyBottomY - h * .1);
		ctx.bezierCurveTo(hipSway - w * .4, bodyBottomY + h * .04, hipSway - w * .18, bodyBottomY, hipSway, bodyBottomY);
		ctx.bezierCurveTo(hipSway + w * .18, bodyBottomY, hipSway + w * .4, bodyBottomY + h * .04, hipSway + w * .52, bodyBottomY - h * .1);
		ctx.bezierCurveTo(hipSway + w * .58, bodyBottomY - h * .42, hipSway + w * .46, bodyTopY + h * .16, hipSway + w * .16, bodyTopY + h * .06);
		ctx.bezierCurveTo(hipSway + w * .1, bodyTopY - h * .05, hipSway - w * .1, bodyTopY - h * .05, hipSway - w * .16, bodyTopY + h * .06);
		ctx.closePath();
	};
	const grad = ctx.createLinearGradient(-w * .3, bodyTopY, w * .2, bodyBottomY);
	grad.addColorStop(0, "#526477");
	grad.addColorStop(.32, "#293746");
	grad.addColorStop(.72, "#17222d");
	grad.addColorStop(1, "#090f15");
	bodyPath();
	ctx.fillStyle = grad;
	ctx.fill();
	ctx.save();
	bodyPath();
	ctx.clip();
	ctx.fillStyle = "#edf1f1";
	ctx.beginPath();
	ctx.moveTo(hipSway, bodyTopY + h * .2);
	ctx.bezierCurveTo(hipSway - w * .14, bodyTopY + h * .2, hipSway - w * .28, bodyTopY + h * .38, hipSway - w * .3, bodyBottomY - h * .08);
	ctx.bezierCurveTo(hipSway - w * .18, bodyBottomY + h * .01, hipSway + w * .18, bodyBottomY + h * .01, hipSway + w * .3, bodyBottomY - h * .08);
	ctx.bezierCurveTo(hipSway + w * .28, bodyTopY + h * .38, hipSway + w * .14, bodyTopY + h * .2, hipSway, bodyTopY + h * .2);
	ctx.closePath();
	ctx.fill();
	ctx.fillStyle = "rgba(195,207,215,0.42)";
	ctx.beginPath();
	ctx.ellipse(hipSway + w * .12, bodyBottomY - h * .2, w * .12, h * .2, .2, 0, TAU$1);
	ctx.fill();
	ctx.restore();
	const headCenterY = bodyTopY + h * .1;
	const hood = ctx.createRadialGradient(hipSway - w * .18, bodyTopY - h * .03, 0, hipSway, headCenterY, w * .58);
	hood.addColorStop(0, "#66798a");
	hood.addColorStop(.45, "#263746");
	hood.addColorStop(1, "#0b131b");
	ctx.fillStyle = hood;
	ctx.beginPath();
	ctx.ellipse(hipSway, headCenterY, w * .47, h * .29, 0, Math.PI, TAU$1);
	ctx.fill();
	ctx.fillStyle = "rgba(249,250,247,0.92)";
	[-1, 1].forEach((s) => {
		ctx.beginPath();
		ctx.ellipse(hipSway + s * w * .18, bodyTopY + h * .18, w * .125, h * .16, s * .16, 0, TAU$1);
		ctx.fill();
	});
	ctx.save();
	bodyPath();
	ctx.clip();
	topSheen(ctx, bodyTopY, h * .4, w, .16);
	ctx.restore();
	furFringe(ctx, bodyPath, "rgba(255,255,255,0.3)", size * .012);
	const flapSwing = Math.sin(look.legPhase) * .22;
	const drawFlipper = (side, angle) => {
		const sx = hipSway + side * w * .5;
		const sy = bodyTopY + h * .24;
		const len = size * .43;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (.15 + angle * .55) + flapSwing * side * -1);
		contactShadow(ctx, 0, len * .15, size * .09, size * .12, 0, .2);
		const fg = ctx.createLinearGradient(-size * .06, 0, size * .06, len);
		fg.addColorStop(0, "#344655");
		fg.addColorStop(.45, "#182630");
		fg.addColorStop(1, "#070d12");
		ctx.fillStyle = fg;
		ctx.beginPath();
		ctx.moveTo(-size * .055, 0);
		ctx.bezierCurveTo(-size * .13, len * .22, -size * .1, len * .8, -size * .025, len);
		ctx.quadraticCurveTo(0, len * 1.04, size * .025, len);
		ctx.bezierCurveTo(size * .1, len * .8, size * .13, len * .22, size * .055, 0);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	};
	drawFlipper(-1, look.armL);
	drawFlipper(1, look.armR);
	ctx.restore();
	const eyeY = bodyTopY + h * .07;
	const discR = size * .135;
	const eyeDX = w * .17;
	contactShadow(ctx, hipSway, eyeY + discR * 1.3, w * .32, size * .07, 0, .14);
	cheekBlush(ctx, hipSway - w * .26, eyeY + discR * .7, w * .06, h * .028, .4);
	cheekBlush(ctx, hipSway + w * .26, eyeY + discR * .7, w * .06, h * .028, .4);
	drawExpressiveEyes(ctx, hipSway - eyeDX, hipSway + eyeDX, eyeY, discR, look);
	drawBrows(ctx, hipSway - eyeDX, hipSway + eyeDX, eyeY - discR * .9, discR, look, "#161f2b");
	const beakW = size * .042;
	const my = eyeY + discR * .88;
	const bg = ctx.createLinearGradient(0, my - size * .02, 0, my + size * .02);
	bg.addColorStop(0, "#ffb35c");
	bg.addColorStop(1, "#e37f1d");
	ctx.fillStyle = bg;
	ctx.beginPath();
	ctx.moveTo(hipSway - beakW, my);
	ctx.quadraticCurveTo(hipSway, my + size * (.018 + .05 * look.mouthOpen), hipSway + beakW, my);
	ctx.quadraticCurveTo(hipSway, my - size * .022, hipSway - beakW, my);
	ctx.closePath();
	ctx.fill();
	noseShine(ctx, hipSway - beakW * .3, my - size * .006, beakW * .6);
	ctx.restore();
}
function drawPanda(ctx, x, y, size, look) {
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .35 + look.spin * .8);
	drawGroundShadow(ctx, size * .7, size);
	const bodyR = size * .32;
	const bodyCY = -size * .42;
	const headR = size * .29;
	const headCY = -size * .82;
	const legLift = Math.sin(look.legPhase) * size * .018;
	[-1, 1].forEach((s, i) => {
		const lift = i === 0 ? legLift : -legLift;
		const lg = ctx.createRadialGradient(s * size * .19 - size * .03, -size * .07, size * .02, s * size * .19, -size * .04, size * .13);
		lg.addColorStop(0, "#333333");
		lg.addColorStop(1, "#111111");
		ctx.fillStyle = lg;
		ctx.beginPath();
		ctx.ellipse(s * size * .19, -size * .045 + Math.abs(lift), size * .115, size * .09, 0, 0, TAU$1);
		ctx.fill();
		pawPad(ctx, s * size * .19, -size * .02 + Math.abs(lift), size * .09, "#3a3a3a");
	});
	contactShadow(ctx, 0, bodyCY + bodyR * .55, bodyR * .85, bodyR * .35, 0, .14);
	const bg = ctx.createRadialGradient(-bodyR * .35, bodyCY - bodyR * .4, bodyR * .1, bodyR * .1, bodyCY + bodyR * .2, bodyR * 1.4);
	bg.addColorStop(0, "#ffffff");
	bg.addColorStop(.6, "#f2f2f2");
	bg.addColorStop(1, "#d8d8d8");
	ctx.fillStyle = bg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyR * 1.02, bodyR, 0, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyR * 1.02, bodyR, 0, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, bodyCY - bodyR, bodyR * 1.1, bodyR, .2);
	furFringe(ctx, () => ctx.ellipse(0, bodyCY, bodyR * 1, bodyR * .98, 0, 0, TAU$1), "rgba(0,0,0,0.05)", size * .02);
	ctx.restore();
	const tg = ctx.createRadialGradient(-size * .01, bodyCY + bodyR * .85, 0, 0, bodyCY + bodyR * .9, size * .06);
	tg.addColorStop(0, "#3a3a3a");
	tg.addColorStop(1, "#1a1a1a");
	ctx.fillStyle = tg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY + bodyR * .9, size * .055, size * .045, 0, 0, TAU$1);
	ctx.fill();
	const drawArm = (side, angle, handUp) => {
		const sx = side * bodyR * .85;
		const sy = bodyCY - bodyR * .1;
		const len = size * .24;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .2));
		contactShadow(ctx, 0, -size * .02, size * .1, size * .08, 0, .18);
		const ag = ctx.createLinearGradient(-size * .06, 0, size * .06, len);
		ag.addColorStop(0, "#2b2b2b");
		ag.addColorStop(1, "#101010");
		ctx.strokeStyle = ag;
		ctx.lineWidth = size * .13;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#1f1f1f";
		ctx.beginPath();
		ctx.arc(0, len, size * (.075 + handUp * .02), 0, TAU$1);
		ctx.fill();
		pawPad(ctx, 0, len, size * .07, "#4a4a4a");
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, headCY + headR * .7, headR * .7, headR * .25, 0, .16);
	const hg = ctx.createRadialGradient(-headR * .3, headCY - headR * .35, headR * .08, 0, headCY, headR * 1.2);
	hg.addColorStop(0, "#ffffff");
	hg.addColorStop(1, "#eeeeee");
	ctx.fillStyle = hg;
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, headCY - headR, headR * 1.1, headR, .22);
	ctx.restore();
	[-1, 1].forEach((s) => {
		const eg = ctx.createRadialGradient(s * headR * .72 - headR * .1, headCY - headR * .9, 0, s * headR * .72, headCY - headR * .82, headR * .4);
		eg.addColorStop(0, "#3a3a3a");
		eg.addColorStop(1, "#111111");
		ctx.fillStyle = eg;
		ctx.beginPath();
		ctx.arc(s * headR * .72, headCY - headR * .82, headR * .38, 0, TAU$1);
		ctx.fill();
	});
	const eyeDX = headR * .4;
	const eyeY = headCY + headR * .04;
	[-1, 1].forEach((s) => {
		const pg = ctx.createRadialGradient(s * eyeDX - headR * .08, eyeY - headR * .1, 0, s * eyeDX, eyeY, headR * .42);
		pg.addColorStop(0, "#2e2e2e");
		pg.addColorStop(1, "#0c0c0c");
		ctx.fillStyle = pg;
		ctx.beginPath();
		ctx.ellipse(s * eyeDX, eyeY, headR * .33, headR * .42, s * .35, 0, TAU$1);
		ctx.fill();
	});
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .22, look, "#8a6a4a", "#241a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .32, headR * .28, look, "#1f1f1f");
	cheekBlush(ctx, -headR * .55, eyeY + headR * .4, headR * .16, headR * .09);
	cheekBlush(ctx, headR * .55, eyeY + headR * .4, headR * .16, headR * .09);
	const muzzleCY = eyeY + headR * .4;
	const mg = ctx.createRadialGradient(0, muzzleCY - headR * .1, 0, 0, muzzleCY, headR * .35);
	mg.addColorStop(0, "#ffffff");
	mg.addColorStop(1, "#e9e9e9");
	ctx.fillStyle = mg;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY, headR * .32, headR * .23, 0, 0, TAU$1);
	ctx.fill();
	const ng = ctx.createRadialGradient(-headR * .02, muzzleCY - headR * .07, 0, 0, muzzleCY - headR * .05, headR * .08);
	ng.addColorStop(0, "#3a3a3a");
	ng.addColorStop(1, "#0a0a0a");
	ctx.fillStyle = ng;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY - headR * .05, headR * .075, headR * .05, 0, 0, TAU$1);
	ctx.fill();
	noseShine(ctx, -headR * .02, muzzleCY - headR * .06, headR * .05);
	ctx.strokeStyle = "#1f1f1f";
	ctx.lineWidth = headR * .05;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = headR * (.12 + look.mouthOpen * .08);
	ctx.moveTo(-mw, muzzleCY + headR * .07);
	ctx.quadraticCurveTo(0, muzzleCY + headR * (.14 + look.mouthOpen * .18), mw, muzzleCY + headR * .07);
	ctx.stroke();
	ctx.restore();
}
function drawMonkey(ctx, x, y, size, look) {
	const w = size * .55;
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .65 + look.spin);
	drawGroundShadow(ctx, size * .55, size, .16);
	const bodyR = size * .2;
	const bodyCY = -size * .4;
	const headR = size * .24;
	const headCY = -size * .72;
	const legPh = look.legPhase * 1.3;
	[-1, 1].forEach((s, i) => {
		const swing = Math.sin(legPh + i * Math.PI) * size * .05;
		const lg = ctx.createLinearGradient(0, bodyCY, 0, 0);
		lg.addColorStop(0, "#a8703a");
		lg.addColorStop(1, "#7a5222");
		ctx.strokeStyle = lg;
		ctx.lineWidth = size * .06;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(s * w * .16, bodyCY + bodyR * .7);
		ctx.lineTo(s * w * .16 + swing, 0);
		ctx.stroke();
		ctx.fillStyle = "#e8c99e";
		ctx.beginPath();
		ctx.ellipse(s * w * .16 + swing, size * .008, size * .045, size * .024, 0, 0, TAU$1);
		ctx.fill();
		pawPad(ctx, s * w * .16 + swing, size * .012, size * .035, "#c9a876");
	});
	const tension = look.shake + look.sweat * .6;
	const tailSway = Math.sin(look.legPhase * 1.8 + look.spin * 6) * (.4 + tension * .9);
	const tg = ctx.createLinearGradient(w * .18, bodyCY, w * .6, bodyCY - size * .35);
	tg.addColorStop(0, "#a8703a");
	tg.addColorStop(1, "#7a5222");
	ctx.strokeStyle = tg;
	ctx.lineWidth = size * .05;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(w * .18, bodyCY + bodyR * .3);
	ctx.bezierCurveTo(w * .6, bodyCY + size * (.15 + tailSway * .13), w * .55, bodyCY - size * (.15 - tailSway * .2), w * (.32 + tailSway * .32), bodyCY - size * (.35 + Math.abs(tailSway) * .16));
	ctx.stroke();
	const drawArm = (side, angle, handUp) => {
		const sx = side * bodyR * .95;
		const sy = bodyCY - bodyR * .1;
		const len = size * .42;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .1));
		contactShadow(ctx, 0, -size * .01, size * .08, size * .06, 0, .15);
		const ag = ctx.createLinearGradient(-size * .05, 0, size * .05, len);
		ag.addColorStop(0, "#a8703a");
		ag.addColorStop(1, "#7a5222");
		ctx.strokeStyle = ag;
		ctx.lineWidth = size * .065;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#f6dfc0";
		ctx.beginPath();
		ctx.arc(0, len, size * (.045 + handUp * .015), 0, TAU$1);
		ctx.fill();
		pawPad(ctx, 0, len, size * .04, "#d9bd91");
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, bodyCY + bodyR * .7, bodyR * .7, bodyR * .3, 0, .14);
	const bg = ctx.createRadialGradient(-bodyR * .3, bodyCY - bodyR * .3, bodyR * .1, 0, bodyCY, bodyR * 1.3);
	bg.addColorStop(0, "#c48c4c");
	bg.addColorStop(1, "#8f5f2d");
	ctx.fillStyle = bg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyR * .9, bodyR, 0, 0, TAU$1);
	ctx.fill();
	ctx.fillStyle = "#f6dfc0";
	ctx.beginPath();
	ctx.ellipse(0, bodyCY + bodyR * .15, bodyR * .55, bodyR * .62, 0, 0, TAU$1);
	ctx.fill();
	contactShadow(ctx, 0, headCY + headR * .65, headR * .6, headR * .2, 0, .15);
	const hg = ctx.createRadialGradient(-headR * .3, headCY - headR * .3, headR * .08, 0, headCY, headR * 1.2);
	hg.addColorStop(0, "#c48c4c");
	hg.addColorStop(1, "#8f5f2d");
	ctx.fillStyle = hg;
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, headCY - headR, headR * .9, headR, .18);
	ctx.restore();
	[-1, 1].forEach((s) => {
		const eg = ctx.createRadialGradient(s * headR * .95 - headR * .06, headCY - headR * .1, 0, s * headR * .95, headCY - headR * .05, headR * .32);
		eg.addColorStop(0, "#e8c99e");
		eg.addColorStop(1, "#c9a876");
		ctx.fillStyle = eg;
		ctx.beginPath();
		ctx.arc(s * headR * .95, headCY - headR * .05, headR * .3, 0, TAU$1);
		ctx.fill();
		ctx.fillStyle = "#b58a58";
		ctx.beginPath();
		ctx.arc(s * headR * .95, headCY - headR * .05, headR * .17, 0, TAU$1);
		ctx.fill();
	});
	const muzzleCY = headCY + headR * .34;
	const mg = ctx.createRadialGradient(0, muzzleCY - headR * .15, 0, 0, muzzleCY, headR * .5);
	mg.addColorStop(0, "#fbe9cc");
	mg.addColorStop(1, "#e8c99e");
	ctx.fillStyle = mg;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY, headR * .48, headR * .34, 0, 0, TAU$1);
	ctx.fill();
	const eyeDX = headR * .34;
	const eyeY = headCY - headR * .03;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .21, look, "#6b4226", "#241a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .3, headR * .26, look, "#5a3a1e");
	cheekBlush(ctx, -headR * .48, muzzleCY - headR * .02, headR * .13, headR * .08);
	cheekBlush(ctx, headR * .48, muzzleCY - headR * .02, headR * .13, headR * .08);
	const ng = ctx.createRadialGradient(-headR * .01, muzzleCY - headR * .07, 0, 0, muzzleCY - headR * .05, headR * .06);
	ng.addColorStop(0, "#9a6a44");
	ng.addColorStop(1, "#5a3a1e");
	ctx.fillStyle = ng;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY - headR * .05, headR * .055, headR * .04, 0, 0, TAU$1);
	ctx.fill();
	noseShine(ctx, -headR * .015, muzzleCY - headR * .06, headR * .04);
	ctx.strokeStyle = "#7a4a25";
	ctx.lineWidth = headR * .05;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = headR * (.14 + look.mouthOpen * .1);
	ctx.moveTo(-mw, muzzleCY + headR * .11);
	ctx.quadraticCurveTo(0, muzzleCY + headR * (.18 + look.mouthOpen * .2), mw, muzzleCY + headR * .11);
	ctx.stroke();
	ctx.restore();
}
function drawBear(ctx, x, y, size, look) {
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size * .7);
	ctx.rotate(look.tilt * .3 + look.spin * .7);
	drawGroundShadow(ctx, size * .85, size, .2);
	const bodyRX = size * .37;
	const bodyRY = size * .34;
	const bodyCY = -size * .38;
	const headR = size * .27;
	const headCY = -size * .76;
	const stomp = Math.abs(Math.sin(look.legPhase * .8)) * size * .015;
	[-1, 1].forEach((s) => {
		const lg = ctx.createRadialGradient(s * size * .22 - size * .04, -size * .08, size * .02, s * size * .22, -size * .04, size * .15);
		lg.addColorStop(0, "#c17f4a");
		lg.addColorStop(1, "#8a5a30");
		ctx.fillStyle = lg;
		ctx.beginPath();
		ctx.ellipse(s * size * .22, -size * .045 + stomp, size * .13, size * .1, 0, 0, TAU$1);
		ctx.fill();
		pawPad(ctx, s * size * .22, -size * .02 + stomp, size * .1, "#6f4423");
	});
	contactShadow(ctx, 0, bodyCY + bodyRY * .55, bodyRX * .85, bodyRY * .35, 0, .16);
	const bg = ctx.createRadialGradient(-bodyRX * .35, bodyCY - bodyRY * .4, bodyRX * .1, bodyRX * .1, bodyCY + bodyRY * .2, bodyRX * 1.4);
	bg.addColorStop(0, "#e0a468");
	bg.addColorStop(.6, "#c17f4a");
	bg.addColorStop(1, "#8a5a30");
	ctx.fillStyle = bg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyRX, bodyRY, 0, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyRX, bodyRY, 0, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, bodyCY - bodyRY, bodyRY * 1.1, bodyRX, .2);
	ctx.restore();
	const belg = ctx.createRadialGradient(0, bodyCY + bodyRY * .05, 0, 0, bodyCY + bodyRY * .15, bodyRX * .6);
	belg.addColorStop(0, "#fbe6c6");
	belg.addColorStop(1, "#e6c79a");
	ctx.fillStyle = belg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY + bodyRY * .15, bodyRX * .55, bodyRY * .58, 0, 0, TAU$1);
	ctx.fill();
	const drawArm = (side, angle, handUp) => {
		const sx = side * bodyRX * .95;
		const sy = bodyCY - bodyRY * .05;
		const len = size * .2;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .25));
		contactShadow(ctx, 0, -size * .02, size * .11, size * .09, 0, .18);
		const ag = ctx.createLinearGradient(-size * .075, 0, size * .075, len);
		ag.addColorStop(0, "#c17f4a");
		ag.addColorStop(1, "#8a5a30");
		ctx.strokeStyle = ag;
		ctx.lineWidth = size * .15;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#a8683a";
		ctx.beginPath();
		ctx.arc(0, len, size * (.09 + handUp * .02), 0, TAU$1);
		ctx.fill();
		pawPad(ctx, 0, len, size * .085, "#6f4423");
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	const tg = ctx.createRadialGradient(-size * .01, bodyCY + bodyRY * .8, 0, 0, bodyCY + bodyRY * .85, size * .06);
	tg.addColorStop(0, "#c17f4a");
	tg.addColorStop(1, "#8a5a30");
	ctx.fillStyle = tg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY + bodyRY * .85, size * .05, size * .04, 0, 0, TAU$1);
	ctx.fill();
	contactShadow(ctx, 0, headCY + headR * .7, headR * .65, headR * .24, 0, .16);
	const hg = ctx.createRadialGradient(-headR * .35, headCY - headR * .4, headR * .08, 0, headCY, headR * 1.2);
	hg.addColorStop(0, "#e0a468");
	hg.addColorStop(1, "#c17f4a");
	ctx.fillStyle = hg;
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, headCY - headR, headR * 1.1, headR, .2);
	ctx.restore();
	[-1, 1].forEach((s) => {
		const eg = ctx.createRadialGradient(s * headR * .7 - headR * .08, headCY - headR * .95, 0, s * headR * .7, headCY - headR * .85, headR * .28);
		eg.addColorStop(0, "#c17f4a");
		eg.addColorStop(1, "#8a5a30");
		ctx.fillStyle = eg;
		ctx.beginPath();
		ctx.arc(s * headR * .7, headCY - headR * .85, headR * .25, 0, TAU$1);
		ctx.fill();
		ctx.fillStyle = "#f0d3a8";
		ctx.beginPath();
		ctx.arc(s * headR * .7, headCY - headR * .85, headR * .13, 0, TAU$1);
		ctx.fill();
	});
	const eyeDX = headR * .4;
	const eyeY = headCY - headR * .02;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .22, look, "#6b4226", "#241a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .3, headR * .28, look, "#5a3a22");
	cheekBlush(ctx, -headR * .55, eyeY + headR * .4, headR * .16, headR * .09);
	cheekBlush(ctx, headR * .55, eyeY + headR * .4, headR * .16, headR * .09);
	const muzzleCY = eyeY + headR * .42;
	const mg = ctx.createRadialGradient(0, muzzleCY - headR * .12, 0, 0, muzzleCY, headR * .38);
	mg.addColorStop(0, "#fbe6c6");
	mg.addColorStop(1, "#e6c79a");
	ctx.fillStyle = mg;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY, headR * .35, headR * .24, 0, 0, TAU$1);
	ctx.fill();
	const ng = ctx.createRadialGradient(-headR * .02, muzzleCY - headR * .07, 0, 0, muzzleCY - headR * .05, headR * .07);
	ng.addColorStop(0, "#7a4a2a");
	ng.addColorStop(1, "#3d2412");
	ctx.fillStyle = ng;
	ctx.beginPath();
	ctx.ellipse(0, muzzleCY - headR * .05, headR * .07, headR * .05, 0, 0, TAU$1);
	ctx.fill();
	noseShine(ctx, -headR * .02, muzzleCY - headR * .06, headR * .045);
	ctx.strokeStyle = "#5a3a22";
	ctx.lineWidth = headR * .05;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = headR * (.12 + look.mouthOpen * .08);
	ctx.moveTo(-mw, muzzleCY + headR * .07);
	ctx.quadraticCurveTo(0, muzzleCY + headR * (.14 + look.mouthOpen * .18), mw, muzzleCY + headR * .07);
	ctx.stroke();
	ctx.restore();
}
function drawBunny(ctx, x, y, size, look) {
	ctx.save();
	const hop = Math.max(0, Math.sin(look.legPhase)) * size * .06;
	ctx.translate(x + look.shakeX * size, y - look.bounce * size - hop);
	ctx.rotate(look.tilt * .5 + look.spin);
	const airborne = hop / (size * .06);
	drawGroundShadow(ctx, size * .4, size, .18 * (1 - airborne * .6));
	const bodyR = size * .24;
	const bodyCY = -size * .4;
	const headR = size * .27;
	const headCY = -size * .76;
	[-1, 1].forEach((s) => {
		const lg = ctx.createRadialGradient(s * size * .19 - size * .03, -size * .06, size * .02, s * size * .19, -size * .03, size * .15);
		lg.addColorStop(0, "#ffffff");
		lg.addColorStop(1, "#e2dde0");
		ctx.fillStyle = lg;
		ctx.beginPath();
		ctx.ellipse(s * size * .19, -size * .03 * (1 - airborne * .5), size * (.11 - airborne * .02), size * (.15 - airborne * .05), 0, 0, TAU$1);
		ctx.fill();
	});
	[-1, 1].forEach((s) => {
		ctx.fillStyle = "#ffffff";
		ctx.beginPath();
		ctx.ellipse(s * size * .21, size * .02, size * .065, size * .024, 0, 0, TAU$1);
		ctx.fill();
		pawPad(ctx, s * size * .21, size * .024, size * .05, "#f0d8dd");
	});
	const drawArm = (side, angle, handUp) => {
		const sx = side * bodyR * .85;
		const sy = bodyCY + bodyR * .2;
		const len = size * .14;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .3));
		ctx.strokeStyle = "#f2f0f2";
		ctx.lineWidth = size * .06;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#ffffff";
		ctx.beginPath();
		ctx.arc(0, len, size * (.035 + handUp * .012), 0, TAU$1);
		ctx.fill();
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	contactShadow(ctx, 0, bodyCY + bodyR * .6, bodyR * .6, bodyR * .25, 0, .12);
	const bg = ctx.createRadialGradient(-bodyR * .3, bodyCY - bodyR * .3, bodyR * .1, 0, bodyCY, bodyR * 1.3);
	bg.addColorStop(0, "#ffffff");
	bg.addColorStop(1, "#e6e2e5");
	ctx.fillStyle = bg;
	ctx.beginPath();
	ctx.ellipse(0, bodyCY, bodyR * .82, bodyR, 0, 0, TAU$1);
	ctx.fill();
	furFringe(ctx, () => ctx.ellipse(0, bodyCY, bodyR * .8, bodyR * .98, 0, 0, TAU$1), "rgba(255,255,255,0.7)", size * .014);
	const tg = ctx.createRadialGradient(-size * .01, bodyCY + bodyR * .8, 0, 0, bodyCY + bodyR * .85, size * .06);
	tg.addColorStop(0, "#ffffff");
	tg.addColorStop(1, "#e2dde0");
	ctx.fillStyle = tg;
	ctx.beginPath();
	ctx.arc(0, bodyCY + bodyR * .85, size * .05, 0, TAU$1);
	ctx.fill();
	contactShadow(ctx, 0, headCY + headR * .65, headR * .55, headR * .2, 0, .13);
	const hg = ctx.createRadialGradient(-headR * .3, headCY - headR * .35, headR * .08, 0, headCY, headR * 1.2);
	hg.addColorStop(0, "#ffffff");
	hg.addColorStop(1, "#e9e5e8");
	ctx.fillStyle = hg;
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.beginPath();
	ctx.arc(0, headCY, headR, 0, TAU$1);
	ctx.clip();
	topSheen(ctx, headCY - headR, headR * 1.1, headR, .2);
	ctx.restore();
	const alarmed = look.eyeScale > 1.2;
	const unsure = look.mouth === "wavy";
	const earLift = alarmed ? 1.15 : unsure ? .2 : .75;
	[-1, 1].forEach((s) => {
		ctx.save();
		ctx.translate(s * headR * .48, headCY - headR * .68);
		const wig = Math.sin(look.legPhase * .4 + s) * .04;
		ctx.rotate(s * (.08 - earLift * .2) + wig);
		contactShadow(ctx, 0, -size * .05, size * .05, size * .15, 0, .08);
		const g = ctx.createLinearGradient(-size * .03, 0, size * .03, -size * .55);
		g.addColorStop(0, "#f2f0f2");
		g.addColorStop(1, "#ffffff");
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.ellipse(0, -size * .3 * (.5 + earLift * .5), size * .062, size * .32, 0, 0, TAU$1);
		ctx.fill();
		const ig = ctx.createLinearGradient(0, 0, 0, -size * .5);
		ig.addColorStop(0, "#ffc9d6");
		ig.addColorStop(1, "#ffe4ea");
		ctx.fillStyle = ig;
		ctx.beginPath();
		ctx.ellipse(0, -size * .3 * (.5 + earLift * .5), size * .03, size * .22, 0, 0, TAU$1);
		ctx.fill();
		ctx.restore();
	});
	const eyeDX = headR * .36;
	const eyeY = headCY + headR * .03;
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * .23, look, "#8a5a3a", "#2a1a10");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * .32, headR * .27, look, "#c9a0aa");
	cheekBlush(ctx, -headR * .55, eyeY + headR * .4, headR * .16, headR * .09, .45);
	cheekBlush(ctx, headR * .55, eyeY + headR * .4, headR * .16, headR * .09, .45);
	const noseCY = eyeY + headR * .38;
	const ng = ctx.createRadialGradient(-headR * .01, noseCY - headR * .02, 0, 0, noseCY, headR * .06);
	ng.addColorStop(0, "#ffb0c0");
	ng.addColorStop(1, "#ff7f96");
	ctx.fillStyle = ng;
	ctx.beginPath();
	ctx.ellipse(0, noseCY, headR * .06, headR * .045, 0, 0, TAU$1);
	ctx.fill();
	noseShine(ctx, -headR * .01, noseCY - headR * .015, headR * .03);
	ctx.strokeStyle = "#ff8fa3";
	ctx.lineWidth = headR * .045;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = headR * (.1 + look.mouthOpen * .07);
	ctx.moveTo(-mw, noseCY + headR * .1);
	ctx.quadraticCurveTo(0, noseCY + headR * (.16 + look.mouthOpen * .15), mw, noseCY + headR * .1);
	ctx.stroke();
	ctx.restore();
}
function drawBrain(ctx, x, y, size, look) {
	const w = size * .86;
	const h = size * .82;
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .7);
	drawGroundShadow(ctx, w * .8, size, .16);
	const bodyCY = -size * .46;
	const legLift = Math.sin(look.legPhase) * size * .02;
	[-1, 1].forEach((s, i) => {
		const lift = i === 0 ? legLift : -legLift;
		ctx.strokeStyle = "#e8879a";
		ctx.lineWidth = size * .06;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(s * w * .18, bodyCY + h * .42);
		ctx.lineTo(s * w * .18, -size * .03 + Math.abs(lift));
		ctx.stroke();
		const fg = ctx.createRadialGradient(s * w * .18 - size * .02, -size * .05, size * .01, s * w * .18, -size * .02, size * .07);
		fg.addColorStop(0, "#ffb7c4");
		fg.addColorStop(1, "#e8879a");
		ctx.fillStyle = fg;
		ctx.beginPath();
		ctx.ellipse(s * w * .18, -size * .01 + Math.abs(lift), size * .065, size * .032, 0, 0, TAU$1);
		ctx.fill();
	});
	contactShadow(ctx, 0, bodyCY + h * .5, w * .55, h * .2, 0, .14);
	const isThinking = look.mouth === "wavy" && look.browL > .15;
	const drawArm = (side, angle, handUp) => {
		const sx = side * w * .46;
		const sy = bodyCY + h * .02;
		ctx.save();
		ctx.translate(sx, sy);
		if (isThinking) {
			ctx.rotate(side * 1.35);
			const len = size * .22;
			ctx.strokeStyle = "#e8879a";
			ctx.lineWidth = size * .055;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, len);
			ctx.stroke();
			ctx.fillStyle = "#ffb7c4";
			ctx.beginPath();
			ctx.arc(0, len, size * .045, 0, TAU$1);
			ctx.fill();
		} else {
			ctx.rotate(side * (angle - .2));
			const len = size * .24;
			ctx.strokeStyle = "#e8879a";
			ctx.lineWidth = size * .055;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, len);
			ctx.stroke();
			ctx.fillStyle = "#ffb7c4";
			ctx.beginPath();
			ctx.arc(0, len, size * (.045 + handUp * .014), 0, TAU$1);
			ctx.fill();
		}
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	const brainPath = () => {
		ctx.beginPath();
		ctx.moveTo(-w * .035, bodyCY - h * .5);
		ctx.bezierCurveTo(-w * .2, bodyCY - h * .59, -w * .43, bodyCY - h * .5, -w * .49, bodyCY - h * .26);
		ctx.bezierCurveTo(-w * .56, bodyCY - h * .16, -w * .5, bodyCY - h * .02, -w * .43, bodyCY + h * .08);
		ctx.bezierCurveTo(-w * .51, bodyCY + h * .18, -w * .43, bodyCY + h * .31, -w * .32, bodyCY + h * .33);
		ctx.bezierCurveTo(-w * .36, bodyCY + h * .46, -w * .2, bodyCY + h * .51, -w * .065, bodyCY + h * .4);
		ctx.bezierCurveTo(-w * .03, bodyCY + h * .47, -w * .01, bodyCY + h * .47, 0, bodyCY + h * .42);
		ctx.bezierCurveTo(w * .06, bodyCY + h * .51, w * .23, bodyCY + h * .46, w * .31, bodyCY + h * .34);
		ctx.bezierCurveTo(w * .43, bodyCY + h * .3, w * .51, bodyCY + h * .17, w * .44, bodyCY + h * .07);
		ctx.bezierCurveTo(w * .53, bodyCY - h * .03, w * .55, bodyCY - h * .17, w * .48, bodyCY - h * .29);
		ctx.bezierCurveTo(w * .39, bodyCY - h * .51, w * .2, bodyCY - h * .57, w * .035, bodyCY - h * .5);
		ctx.bezierCurveTo(w * .015, bodyCY - h * .57, -w * .015, bodyCY - h * .57, -w * .035, bodyCY - h * .5);
		ctx.closePath();
	};
	const grad = ctx.createRadialGradient(-w * .2, bodyCY - h * .3, size * .05, w * .05, bodyCY + h * .1, w * .75);
	grad.addColorStop(0, "#ffb7c4");
	grad.addColorStop(.55, "#f28aa0");
	grad.addColorStop(1, "#d85f7e");
	brainPath();
	ctx.fillStyle = grad;
	ctx.fill();
	ctx.save();
	brainPath();
	ctx.clip();
	ctx.strokeStyle = "rgba(150,50,80,0.4)";
	ctx.lineWidth = size * .018;
	[
		[
			-1,
			-.36,
			-.08,
			.02
		],
		[
			-1,
			-.2,
			.16,
			-.03
		],
		[
			-1,
			-.03,
			.3,
			.04
		],
		[
			-1,
			.14,
			.18,
			-.04
		],
		[
			-1,
			.28,
			.38,
			.03
		],
		[
			1,
			-.34,
			.04,
			-.03
		],
		[
			1,
			-.16,
			.2,
			.04
		],
		[
			1,
			.02,
			.34,
			-.02
		],
		[
			1,
			.17,
			.15,
			.04
		],
		[
			1,
			.29,
			.36,
			-.03
		]
	].forEach(([side, fy, curve, wave]) => {
		ctx.beginPath();
		const baseX = side * w * (.2 + Math.abs(wave) * .4);
		const y0 = bodyCY + h * fy;
		ctx.moveTo(baseX - side * w * .16, y0 - h * .04);
		ctx.bezierCurveTo(baseX + side * w * (.02 + wave), y0 + h * (.08 + curve * .08), baseX + side * w * (.12 - wave), y0 - h * (.08 - curve * .04), baseX + side * w * .2, y0 - h * .03);
		ctx.stroke();
	});
	topSheen(ctx, bodyCY - h * .56, h * .5, w * .6, .22);
	ctx.restore();
	furFringe(ctx, brainPath, "rgba(255,255,255,0.2)", size * .014);
	const eyeY = bodyCY + h * .08;
	const discR = size * .135;
	const eyeDX = w * .19;
	cheekBlush(ctx, -w * .32, eyeY + discR * .75, w * .06, h * .03, .4);
	cheekBlush(ctx, w * .32, eyeY + discR * .75, w * .06, h * .03, .4);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6aa6e8", "#1a2c52");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * .95, discR, look, "#b04565");
	const my = eyeY + discR * 1.05;
	ctx.strokeStyle = "#a83a58";
	ctx.lineWidth = size * .022;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = size * (.05 + look.mouthOpen * .03);
	ctx.moveTo(-mw, my);
	ctx.quadraticCurveTo(0, my + size * (.04 + look.mouthOpen * .08), mw, my);
	ctx.stroke();
	if (look.mouthOpen > .3) {
		ctx.fillStyle = "#7a2842";
		ctx.beginPath();
		ctx.ellipse(0, my + size * .03 * look.mouthOpen, size * .018, size * .014 * look.mouthOpen, 0, 0, TAU$1);
		ctx.fill();
	}
	if (look.mouth === "big" && look.mouthOpen > .4) [
		[-.3, -.5],
		[.34, -.42],
		[0, -.58]
	].forEach(([sx, sy]) => {
		ctx.save();
		ctx.translate(w * sx, bodyCY + h * sy);
		ctx.fillStyle = "#fff6c8";
		for (let i = 0; i < 4; i++) {
			ctx.rotate(Math.PI / 2 * i + look.spin * 3);
			ctx.beginPath();
			ctx.moveTo(0, -size * .028);
			ctx.lineTo(size * .006, 0);
			ctx.lineTo(0, size * .028);
			ctx.lineTo(-size * .006, 0);
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
	});
	ctx.restore();
}
function drawEgg(ctx, x, y, size, look) {
	const wTop = size * .42;
	const wBottom = size * .58;
	const h = size * .92;
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .6);
	drawGroundShadow(ctx, wBottom * 1.5, size, .18);
	const bodyCY = -h * .52;
	const bottomY = -size * .02;
	const topY = bodyCY - h * .5;
	const legLift = Math.sin(look.legPhase) * size * .018;
	[-1, 1].forEach((s, i) => {
		const lift = i === 0 ? legLift : -legLift;
		ctx.strokeStyle = "#f0c948";
		ctx.lineWidth = size * .05;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(s * wBottom * .32, bottomY - size * .02);
		ctx.lineTo(s * wBottom * .32, -size * .01 + Math.abs(lift));
		ctx.stroke();
		ctx.fillStyle = "#ffdb70";
		ctx.beginPath();
		ctx.ellipse(s * wBottom * .32, size * .005 + Math.abs(lift), size * .06, size * .026, 0, 0, TAU$1);
		ctx.fill();
	});
	contactShadow(ctx, 0, bottomY + size * .02, wBottom * .7, size * .06, 0, .15);
	const drawArm = (side, angle, handUp) => {
		const sx = side * wBottom * .62;
		const sy = bodyCY + h * .12;
		const len = size * .18;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .25));
		ctx.strokeStyle = "#f0c948";
		ctx.lineWidth = size * .05;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#ffdb70";
		ctx.beginPath();
		ctx.arc(0, len, size * (.04 + handUp * .012), 0, TAU$1);
		ctx.fill();
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	const eggPath = () => {
		ctx.beginPath();
		ctx.moveTo(0, topY);
		ctx.bezierCurveTo(wTop * .92, topY + h * .06, wBottom * .98, bodyCY + h * .18, wBottom, bottomY - h * .02);
		ctx.bezierCurveTo(wBottom * .98, bottomY + h * .14, -wBottom * .98, bottomY + h * .14, -wBottom, bottomY - h * .02);
		ctx.bezierCurveTo(-wBottom * .98, bodyCY + h * .18, -wTop * .92, topY + h * .06, 0, topY);
		ctx.closePath();
	};
	const grad = ctx.createRadialGradient(-wBottom * .25, bodyCY - h * .3, size * .04, wBottom * .05, bodyCY + h * .15, wBottom * 1.4);
	grad.addColorStop(0, "#fffdf5");
	grad.addColorStop(.55, "#fff3d6");
	grad.addColorStop(1, "#ffe2a0");
	eggPath();
	ctx.fillStyle = grad;
	ctx.fill();
	ctx.save();
	eggPath();
	ctx.clip();
	const sheen = ctx.createLinearGradient(-wBottom * .5, topY, wBottom * .1, bottomY);
	sheen.addColorStop(0, "rgba(255,255,255,0.75)");
	sheen.addColorStop(.35, "rgba(255,255,255,0.15)");
	sheen.addColorStop(.5, "rgba(255,255,255,0)");
	ctx.fillStyle = sheen;
	ctx.fillRect(-wBottom, topY, wBottom * 2, h);
	ctx.fillStyle = "rgba(255,255,255,0.55)";
	ctx.beginPath();
	ctx.ellipse(-wTop * .35, topY + h * .18, wTop * .22, h * .1, -.3, 0, TAU$1);
	ctx.fill();
	const baseOcc = ctx.createLinearGradient(0, bottomY - h * .18, 0, bottomY);
	baseOcc.addColorStop(0, "rgba(200,140,40,0)");
	baseOcc.addColorStop(1, "rgba(200,140,40,0.18)");
	ctx.fillStyle = baseOcc;
	ctx.fillRect(-wBottom, bottomY - h * .18, wBottom * 2, h * .18);
	ctx.restore();
	ctx.strokeStyle = "rgba(210,160,60,0.4)";
	ctx.lineWidth = size * .014;
	eggPath();
	ctx.stroke();
	const eyeY = bodyCY + h * .14;
	const discR = size * .13;
	const eyeDX = wBottom * .32;
	cheekBlush(ctx, -eyeDX * 1.4, eyeY + discR * .75, wBottom * .1, h * .03, .4);
	cheekBlush(ctx, eyeDX * 1.4, eyeY + discR * .75, wBottom * .1, h * .03, .4);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#7fcf8a", "#1c3d24");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * .95, discR, look, "#d9a840");
	const my = eyeY + discR * 1.05;
	ctx.strokeStyle = "#d9873a";
	ctx.lineWidth = size * .02;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = size * (.045 + look.mouthOpen * .025);
	ctx.moveTo(-mw, my);
	ctx.quadraticCurveTo(0, my + size * (.035 + look.mouthOpen * .07), mw, my);
	ctx.stroke();
	if (look.sweat > 0) {
		ctx.fillStyle = `rgba(96,190,255,${.85 * look.sweat})`;
		ctx.beginPath();
		ctx.ellipse(wBottom * .72, bodyCY - h * .1, size * .02, size * .03, 0, 0, TAU$1);
		ctx.fill();
	}
	ctx.restore();
}
function drawBulb(ctx, x, y, size, look) {
	const w = size * .68;
	const h = size * .88;
	ctx.save();
	ctx.translate(x + look.shakeX * size, y - look.bounce * size);
	ctx.rotate(look.tilt * .4 + look.spin * .6);
	drawGroundShadow(ctx, w * 1.1, size, .18);
	const glowPulse = .6 + .4 * Math.sin(look.legPhase * 1.4 + look.spin * 2);
	const glowAlpha = .22 + glowPulse * .18 + (look.mouthOpen > .5 ? .15 : 0);
	ctx.save();
	ctx.globalAlpha = glowAlpha;
	const halo = ctx.createRadialGradient(0, -h * .35, size * .05, 0, -h * .3, w * 1.4);
	halo.addColorStop(0, "#fff3b0");
	halo.addColorStop(1, "rgba(255,243,176,0)");
	ctx.fillStyle = halo;
	ctx.beginPath();
	ctx.arc(0, -h * .3, w * 1.4, 0, TAU$1);
	ctx.fill();
	ctx.restore();
	const bottomY = -size * .02;
	const baseTopY = bottomY - h * .16;
	const bodyCY = -h * .5;
	const topY = bodyCY - h * .46;
	const legLift = Math.sin(look.legPhase) * size * .02;
	[-1, 1].forEach((s, i) => {
		const lift = i === 0 ? legLift : -legLift;
		ctx.strokeStyle = "#c9a24a";
		ctx.lineWidth = size * .05;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(s * w * .22, bottomY);
		ctx.lineTo(s * w * .22, -size * .01 + Math.abs(lift));
		ctx.stroke();
		ctx.fillStyle = "#e8c463";
		ctx.beginPath();
		ctx.ellipse(s * w * .22, size * .005 + Math.abs(lift), size * .06, size * .026, 0, 0, TAU$1);
		ctx.fill();
	});
	contactShadow(ctx, 0, baseTopY + h * .03, w * .5, size * .05, 0, .16);
	const drawArm = (side, angle, handUp) => {
		const sx = side * w * .5;
		const sy = bodyCY + h * .1;
		const len = size * .18;
		ctx.save();
		ctx.translate(sx, sy);
		ctx.rotate(side * (angle - .25));
		ctx.strokeStyle = "#e8c463";
		ctx.lineWidth = size * .05;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, len);
		ctx.stroke();
		ctx.fillStyle = "#fff0a8";
		ctx.beginPath();
		ctx.arc(0, len, size * (.04 + handUp * .012), 0, TAU$1);
		ctx.fill();
		ctx.restore();
	};
	drawArm(-1, look.armL, look.handLUp);
	drawArm(1, look.armR, look.handRUp);
	const baseW = w * .42;
	const baseH = h * .18;
	const baseGrad = ctx.createLinearGradient(-baseW, baseTopY, baseW, bottomY);
	baseGrad.addColorStop(0, "#b8b8bc");
	baseGrad.addColorStop(.5, "#8a8a90");
	baseGrad.addColorStop(1, "#6a6a70");
	ctx.fillStyle = baseGrad;
	ctx.beginPath();
	ctx.moveTo(-baseW, baseTopY);
	ctx.lineTo(baseW, baseTopY);
	ctx.lineTo(baseW * .75, bottomY - baseH * .15);
	ctx.quadraticCurveTo(0, bottomY, -baseW * .75, bottomY - baseH * .15);
	ctx.closePath();
	ctx.fill();
	ctx.strokeStyle = "rgba(0,0,0,0.25)";
	ctx.lineWidth = size * .012;
	for (let i = 1; i <= 3; i++) {
		const ty = baseTopY + baseH * i / 4;
		const tw = baseW * (1 - i * .06);
		ctx.beginPath();
		ctx.moveTo(-tw, ty);
		ctx.lineTo(tw, ty);
		ctx.stroke();
	}
	const bulbPath = () => {
		ctx.beginPath();
		ctx.moveTo(-w * .32, baseTopY + h * .02);
		ctx.bezierCurveTo(-w * .62, baseTopY - h * .14, -w * .62, bodyCY - h * .1, -w * .5, bodyCY - h * .28);
		ctx.bezierCurveTo(-w * .36, bodyCY - h * .5, -w * .16, topY, 0, topY);
		ctx.bezierCurveTo(w * .16, topY, w * .36, bodyCY - h * .5, w * .5, bodyCY - h * .28);
		ctx.bezierCurveTo(w * .62, bodyCY - h * .1, w * .62, baseTopY - h * .14, w * .32, baseTopY + h * .02);
		ctx.closePath();
	};
	const glass = ctx.createRadialGradient(-w * .25, bodyCY - h * .3, size * .06, w * .05, bodyCY, w * 1.1);
	glass.addColorStop(0, "#fffde8");
	glass.addColorStop(.45, "#fff3b0");
	glass.addColorStop(1, "#ffd75e");
	bulbPath();
	ctx.fillStyle = glass;
	ctx.fill();
	ctx.save();
	bulbPath();
	ctx.clip();
	topSheen(ctx, topY, h * .55, w, .3);
	ctx.fillStyle = "rgba(255,255,255,0.5)";
	ctx.beginPath();
	ctx.ellipse(-w * .28, bodyCY - h * .32, w * .16, h * .14, -.3, 0, TAU$1);
	ctx.fill();
	ctx.save();
	ctx.globalAlpha = .25 + glowPulse * .2;
	const innerGlow = ctx.createRadialGradient(0, bodyCY + h * .12, size * .02, 0, bodyCY + h * .12, w * .55);
	innerGlow.addColorStop(0, "#ffe98a");
	innerGlow.addColorStop(1, "rgba(255,233,138,0)");
	ctx.fillStyle = innerGlow;
	ctx.beginPath();
	ctx.arc(0, bodyCY + h * .12, w * .55, 0, TAU$1);
	ctx.fill();
	ctx.restore();
	ctx.restore();
	furFringe(ctx, bulbPath, "rgba(255,255,255,0.25)", size * .012);
	ctx.save();
	ctx.globalAlpha = .55 + glowPulse * .35;
	ctx.lineWidth = size * .018;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(-w * .12, bodyCY + h * .3);
	ctx.lineTo(-w * .04, bodyCY + h * .16);
	ctx.lineTo(w * .04, bodyCY + h * .3);
	ctx.lineTo(w * .12, bodyCY + h * .16);
	ctx.stroke();
	ctx.restore();
	if (look.mouth === "big" || glowPulse > .75) {
		const rayAlpha = look.mouthOpen > .4 ? .85 : .4 + glowPulse * .3;
		ctx.save();
		ctx.globalAlpha = rayAlpha;
		ctx.strokeStyle = "#ffd75e";
		ctx.lineWidth = size * .02;
		ctx.lineCap = "round";
		for (let i = 0; i < 6; i++) {
			const a = i / 6 * TAU$1 + look.spin * 2;
			const r1 = w * .72;
			const r2 = w * .9;
			ctx.beginPath();
			ctx.moveTo(Math.cos(a) * r1, bodyCY - h * .1 + Math.sin(a) * r1 * .7);
			ctx.lineTo(Math.cos(a) * r2, bodyCY - h * .1 + Math.sin(a) * r2 * .7);
			ctx.stroke();
		}
		ctx.restore();
	}
	const eyeY = bodyCY + h * .02;
	const discR = size * .13;
	const eyeDX = w * .28;
	cheekBlush(ctx, -w * .42, eyeY + discR * .7, w * .09, h * .03, .42);
	cheekBlush(ctx, w * .42, eyeY + discR * .7, w * .09, h * .03, .42);
	drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6aa6e8", "#1a2c52");
	drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * .95, discR, look, "#d9a13a");
	const my = eyeY + discR * 1.02;
	ctx.strokeStyle = "#d9873a";
	ctx.lineWidth = size * .02;
	ctx.lineCap = "round";
	ctx.beginPath();
	const mw = size * (.05 + look.mouthOpen * .03);
	ctx.moveTo(-mw, my);
	ctx.quadraticCurveTo(0, my + size * (.04 + look.mouthOpen * .08), mw, my);
	ctx.stroke();
	if (look.mouthOpen > .3) {
		ctx.fillStyle = "#a8632a";
		ctx.beginPath();
		ctx.ellipse(0, my + size * .03 * look.mouthOpen, size * .018, size * .014 * look.mouthOpen, 0, 0, TAU$1);
		ctx.fill();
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
	if (image) drawImageScene(ctx, quiz, s, w, h);
	else drawBoard(ctx, quiz, s, l, t, scene.dark);
	const sway = image && s.beat?.kind !== "enter" ? w * (l.portrait ? .08 : .03) : w * (l.portrait ? .22 : .12);
	const charX = host.x + s.owlX * sway;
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
	if (image) drawImageStatus(ctx, quiz, s, w, h);
	else drawCountdown(ctx, s, w, h, l);
	drawCelebration(ctx, s, w, h, runKey);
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
function buildTimeline(quiz, seed = Date.now(), isFirstQuestion = true) {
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
function csvRowToQuiz(row, base, character = base.character) {
	return {
		...DEFAULT_QUIZ,
		...base,
		character,
		question: row.question,
		options: row.options,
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
				status: "ready",
				percent: 0
			})));
		} catch {
			setVideos([]);
			setErrors(["Unable to read this file as CSV."]);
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
			const quiz = csvRowToQuiz(video.row, baseQuiz, baseQuiz.character);
			const isFirstQuestion = video.number === 1;
			const result = await renderVideo({
				quiz,
				timeline: buildTimeline(quiz, crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], isFirstQuestion),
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
