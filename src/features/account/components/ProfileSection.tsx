"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { createSupabaseBrowserClient } from "@/features/auth/lib/supabase-browser";
import { getAccountCopy } from "../content/account.copy";
import { processAvatar } from "../lib/avatar-image";
import {
  normalizeDisplayName,
  safeAvatarUrl,
  validateDisplayName,
} from "../lib/account-validation";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_GHOST, BUTTON_PRIMARY, FIELD_INPUT, FIELD_LABEL } from "./AccountCard";
import { Avatar } from "./Avatar";
import { Notice } from "./Notice";

const PROVIDER_LABEL: Record<string, string> = {
  email: "Email",
  google: "Google",
  azure: "Microsoft",
  github: "GitHub",
};

export function ProfileSection({ profile }: { profile: AccountProfile }) {
  const { isSpanish } = useLocale();
  const copy = getAccountCopy(isSpanish);
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(profile.fullName);
  const [avatar, setAvatar] = useState(profile.avatarUrl);
  const [busy, setBusy] = useState<"name" | "avatar" | null>(null);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  const displayName = profile.fullName || profile.email;

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const verdict = validateDisplayName(name);
    if (verdict !== "ok") {
      const text =
        verdict === "too_short"
          ? copy.profile.nameShort
          : verdict === "too_long"
            ? copy.profile.nameLong
            : copy.profile.nameInvalid;
      setMessage({ kind: "error", text });
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy("name");
    const clean = normalizeDisplayName(name);
    const { error } = await supabase.auth.updateUser({ data: { full_name: clean } });
    setBusy(null);
    if (error) {
      setMessage({ kind: "error", text: copy.common.generic });
      return;
    }
    setName(clean);
    setMessage({ kind: "success", text: copy.profile.nameSaved });
    router.refresh();
  }

  async function pickAvatar(file: File | undefined) {
    if (!file) return;
    setMessage(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy("avatar");
    try {
      const blob = await processAvatar(file);
      const path = `${profile.id}/avatar.webp`;
      const upload = await supabase.storage
        .from("avatars")
        .upload(path, blob, { upsert: true, contentType: "image/webp", cacheControl: "3600" });
      if (upload.error) throw new Error("upload_failed");
      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      const url = `${data.publicUrl}?v=${Date.now()}`;
      const update = await supabase.auth.updateUser({ data: { avatar_url: url } });
      if (update.error) throw new Error("update_failed");
      setAvatar(safeAvatarUrl(url));
      setMessage({ kind: "success", text: copy.profile.avatarSaved });
      router.refresh();
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      setMessage({
        kind: "error",
        text:
          code === "bad_type"
            ? copy.profile.avatarBadType
            : code === "too_big"
              ? copy.profile.avatarTooBig
              : copy.profile.avatarFailed,
      });
    } finally {
      setBusy(null);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function removeAvatar() {
    setMessage(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy("avatar");
    await supabase.storage.from("avatars").remove([`${profile.id}/avatar.webp`]);
    const { error } = await supabase.auth.updateUser({ data: { avatar_url: null } });
    setBusy(null);
    if (error) {
      setMessage({ kind: "error", text: copy.profile.avatarFailed });
      return;
    }
    setAvatar(null);
    setMessage({ kind: "success", text: copy.profile.avatarRemoved });
    router.refresh();
  }

  const since = new Intl.DateTimeFormat(isSpanish ? "es-MX" : "en", {
    year: "numeric",
    month: "long",
  }).format(new Date(profile.createdAt));

  return (
    <AccountCard id="profile" title={copy.profile.title} description={copy.profile.description}>
      <div className="grid gap-8 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-start gap-3">
          <Avatar name={displayName} src={avatar} size={96} />
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              aria-label={copy.profile.avatar}
              onChange={(event) => void pickAvatar(event.target.files?.[0])}
            />
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => fileInput.current?.click()}
              className={`${BUTTON_GHOST} h-9 px-3 text-[0.62rem]`}
            >
              {avatar ? copy.profile.avatarReplace : copy.profile.avatarUpload}
            </button>
            {avatar && (
              <button
                type="button"
                disabled={busy !== null}
                onClick={() => void removeAvatar()}
                className={`${BUTTON_GHOST} h-9 px-3 text-[0.62rem]`}
              >
                {copy.profile.avatarRemove}
              </button>
            )}
          </div>
          <p className="max-w-52 text-xs leading-relaxed text-(--muted)">
            {copy.profile.avatarHint}
          </p>
        </div>

        <div className="space-y-5">
          <form onSubmit={saveName} noValidate className="space-y-3">
            <div>
              <label htmlFor="account-name" className={FIELD_LABEL}>
                {copy.profile.nameLabel}
              </label>
              <input
                id="account-name"
                autoComplete="name"
                maxLength={80}
                value={name}
                disabled={busy === "name"}
                onChange={(event) => setName(event.target.value)}
                className={`${FIELD_INPUT} max-w-md`}
              />
            </div>
            <button type="submit" disabled={busy !== null} className={BUTTON_PRIMARY}>
              {busy === "name" ? copy.common.saving : copy.common.save}
            </button>
          </form>

          <dl className="grid gap-3 border-t border-[rgba(237,239,245,0.12)] pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className={FIELD_LABEL}>{copy.profile.memberSince}</dt>
              <dd className="mt-1 text-(--muted-strong)">{since}</dd>
            </div>
            <div>
              <dt className={FIELD_LABEL}>{copy.profile.signedInWith}</dt>
              <dd className="mt-1 text-(--muted-strong)">
                {profile.providers.map((p) => PROVIDER_LABEL[p] ?? p).join(" · ") || "—"}
              </dd>
            </div>
          </dl>

          {message && <Notice kind={message.kind}>{message.text}</Notice>}
        </div>
      </div>
    </AccountCard>
  );
}
