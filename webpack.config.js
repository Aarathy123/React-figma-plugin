const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");
const fs = require("fs");

// 🔹 Helper plugin to inline the UI JS into HTML
class InlineUIBundlePlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap("InlineUIBundlePlugin", () => {
      const dist = compiler.options.output.path;
      const htmlPath = path.join(dist, "ui-template.html");
      const jsPath = path.join(dist, "ui.js");
      const finalPath = path.join(dist, "ui.html");

      if (!fs.existsSync(htmlPath) || !fs.existsSync(jsPath)) {
        console.warn("⚠️ Could not find ui-template.html or ui.js");
        return;
      }

      const html = fs.readFileSync(htmlPath, "utf8");
      const js = fs.readFileSync(jsPath, "utf8");
      const inlined = html.replace("</body>", `<script>${js}</script></body>`);
      fs.writeFileSync(finalPath, inlined);
      console.log("✅ Inlined ui.js → ui.html");
    });
  }
}

// 🔹 MAIN build (backend)
const mainConfig = {
  name: "main",
  mode: "development",
  target: "node", // keep node target for Figma APIs
  entry: "./src/main.ts",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    library: { type: "var", name: "plugin" }, // ✅ no module / exports wrapper
    globalObject: "this", // ✅ avoids window/self issues
  },
  module: {
    rules: [
      { test: /\.tsx?$/, use: "ts-loader", exclude: /node_modules/ },
      { test: /\.html$/, use: "html-loader" },
    ],
  },
  resolve: { extensions: [".ts", ".tsx", ".js"] },
};

// 🔹 UI build (frontend)
const uiConfig = {
  name: "ui",
  mode: "development",
  target: "web",
  entry: "./src/ui.tsx",
  output: {
    filename: "ui.js",
    path: path.resolve(__dirname, "dist"),
    library: { type: "var", name: "ui" },
  },
  module: {
    rules: [
      { test: /\.tsx?$/, use: "ts-loader", exclude: /node_modules/ },
      { test: /\.html$/, use: "html-loader" },
    ],
  },
  resolve: { extensions: [".ts", ".tsx", ".js"] },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/ui.html",
      filename: "ui-template.html",
      chunks: ["ui"],
      inject: "body",
      scriptLoading: "blocking",
    }),
    new InlineUIBundlePlugin(),
  ],
};

module.exports = [mainConfig, uiConfig];
