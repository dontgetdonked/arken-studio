import { C } from "../tokens.js";
import { useI18n } from "../i18n.jsx";
import { useTheme } from "../theme.jsx";

export default function Footer() {
  const { t } = useI18n();
  const { theme } = useTheme();
  return (
    <footer style={{ borderTop: `1px solid ${C.border}` }}>
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "28px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          color: C.gray,
          fontSize: "0.88rem",
        }}
      >
        <span>{t.footer.rights}</span>
        <img
          src={theme === "light" ? "/logo-light.png" : "/logo-dark.png"}
          alt="Arken Studio"
          style={{ height: 20, width: "auto", display: "block", opacity: 0.85 }}
        />
      </div>
    </footer>
  );
}
