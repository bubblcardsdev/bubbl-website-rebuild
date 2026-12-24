// Small adapter used by the converted pages in src/pages/.
// Those pages were originally compiled code; this file gives them the
// React / router / shared-component pieces they expect.
import * as React from "react";
import * as ReactDOM from "react-dom";
import * as jsxRuntimeModule from "react/jsx-runtime";
import Footer from "../components/Footer";
import { MobileNav } from "../components/Nav";

export const getReact = () => React;
export const getReactDom = () => ReactDOM;
export const toESM = (mod) => mod;
export const jsxRuntime = () => jsxRuntimeModule;

export const LOGO = "/logo.png";
export const LOGO_FULL = "/logo-full.png";

export { Footer, MobileNav };
