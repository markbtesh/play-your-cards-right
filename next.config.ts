import { dirname, join } from "node:path";
import type { NextConfig } from "next";
import { codeInspectorPlugin } from "code-inspector-plugin";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,

  turbopack: {
    rules:
      process.env.NODE_ENV === "development" && !process.env.REACTOR_TOKEN
        ? codeInspectorPlugin({
            bundler: "turbopack",
            editor: "code",
          })
        : {},
  },
};

export default async function nextConfig() {
  const reactorModule = process.env.REACTOR_NEXT_MODULE;
  if (process.env.NODE_ENV !== "development" || !process.env.REACTOR_TOKEN || !reactorModule) return config;
  if (process.env.REACTOR_NEXT_WEBPACK === "1") {
    const loader = join(dirname(reactorModule), "loader.cjs");
    return {
      ...config,
      webpack(webpackConfig) {
        webpackConfig.module.rules.unshift({
          test: /\.[jt]sx$/,
          exclude: /node_modules/,
          enforce: "pre",
          use: [{ loader, options: { root: process.cwd(), instrumentRevision: 2 } }],
        });
        return webpackConfig;
      },
    } satisfies NextConfig;
  }
  const { withReactor } = await import(reactorModule);
  return withReactor(config);
}