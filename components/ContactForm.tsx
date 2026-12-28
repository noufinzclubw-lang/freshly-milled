"use client";
import { useState } from "react";
import { whatsappUrl } from "@/data/site";
import { Field, aria } from "./Field";
export default function ContactForm() {
  const [err, setErr] = useState<{ name?: string; msg?: string }>({});
  return (
    <form noValidate className="space-y-5" onSubmit={(ev) => { ev.preventDefault(); const d = new FormData(ev.currentTarget), name = String(d.get("name")).trim(), msg = String(d.get("msg")).trim(); const e = { ...(!name && { name: "Enter your name" }), ...(!msg && { msg: "Write a short message" }) }; setErr(e); if (!name || !msg) { document.getElementById(!name ? "c-name" : "c-msg")?.focus(); return; } window.open(whatsappUrl(`Hello Freshly Milled, this is ${name}.\n\n${msg}`), "_blank", "noopener"); }}>
      <Field id="c-name" label="Name" error={err.name}><input name="name" {...aria("c-name", err.name)} autoComplete="name" maxLength={80} /></Field>
      <Field id="c-msg" label="Message" error={err.msg}><textarea name="msg" rows={4} maxLength={800} {...aria("c-msg", err.msg)} /></Field>
      <button className="btn btn-dark">Send on WhatsApp</button>
    </form>
  );
}
