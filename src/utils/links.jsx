import { Link as RouterLink } from "react-router-dom";

export function createLink({ label, url, type = "website", isClickable = true }) {
  return {
    label: String(label || "").trim(),
    url: String(url || "").trim(),
    type,
    isClickable: Boolean(isClickable),
  };
}

export function createInternalLink(label, path) {
  return createLink({
    label,
    url: path,
    type: "website",
    isClickable: true,
  });
}

export function createWebsiteLink(label, url, isClickable = true) {
  return createLink({
    label,
    url,
    type: "website",
    isClickable,
  });
}

export function createSocialLink(label, url, isClickable = true) {
  return createLink({
    label,
    url,
    type: "social",
    isClickable,
  });
}

export function normalizeLink(link) {
  if (!link || typeof link !== "object") {
    return createLink({ label: "", url: "", isClickable: false });
  }

  return createLink({
    label: link.label,
    url: link.url,
    type: ["social", "website"].includes(link.type) ? link.type : "website",
    isClickable: link.isClickable !== false,
  });
}

export function getLinkHref(link) {
  const safeLink = normalizeLink(link);
  if (!safeLink.url) return "";

  if (safeLink.url.startsWith("/") || safeLink.url.startsWith("#")) {
    return safeLink.url;
  }

  return /^[a-z][a-z\d+.-]*:/i.test(safeLink.url) ? safeLink.url : `https://${safeLink.url}`;
}

export function getResumeContactLinks(data = {}) {
  return [
    createLink({ label: data.phone, url: "", type: "website", isClickable: false }),
    createLink({ label: data.location, url: "", type: "website", isClickable: false }),
    createSocialLink(data.linkedin, data.linkedin, data.linkModes?.linkedin !== false),
    createSocialLink(data.github, data.github, data.linkModes?.github !== false),
    createWebsiteLink(data.portfolio, data.portfolio, data.linkModes?.portfolio !== false),
  ].filter(link => link.label);
}

export function LinkRenderer({
  link,
  children,
  className = "",
  style,
  icon,
  internalClassName,
  externalTarget = "_blank",
  ...props
}) {
  const safeLink = normalizeLink(link);
  const href = getLinkHref(safeLink);
  const content = children || safeLink.label;

  if (!safeLink.isClickable || !href) {
    return (
      <span className={className} style={style}>
        {icon}
        {content}
      </span>
    );
  }

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <RouterLink {...props} className={internalClassName || className} style={style} to={href} data-link-url={href} data-link-type={safeLink.type}>
        {icon}
        {content}
      </RouterLink>
    );
  }

  return (
    <a
      className={className}
      style={style}
      href={href}
      target={externalTarget}
      rel="noreferrer"
      data-link-url={href}
      data-link-type={safeLink.type}
      {...props}
    >
      {icon}
      {content}
    </a>
  );
}
