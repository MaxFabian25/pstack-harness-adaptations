import { defineConfig } from "vite-plus";

export default defineConfig({
  envDir: false,
  oxc: { include: /\.([cm]?ts|[jt]sx)$/ },
  test: {
    include: ["**/*[._]{[Tt][Ee][Ss][Tt],[Ss][Pp][Ee][Cc]}.{[jtJT][sS]?([xX]),[cmCM][jtJT][sS]}"],
    exclude: ["**/node_modules/**", "**/.*/**"],
  },
});
