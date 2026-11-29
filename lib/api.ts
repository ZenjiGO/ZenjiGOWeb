import { API_BASE } from "./config";

const ACCESS = "accessToken";
const LEGACY = "zenjigo_access";
const REFRESH = "refreshToken";
const ROLE = "userRole";
const USER = "userData";

export class ApiError extends Error {
  status: number;
  data: unknown;
  details: Record<string, unknown> | null;
  code: string | null;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.status = status;
    this.data = data;
    const details =
      data && typeof data === "object" && "details" in data
        ? (data as { details?: unknown }).details
        : null;
    this.details =
      details && typeof details === "object"
        ? (details as Record<string, unknown>)
        : null;
    this.code = this.details && typeof this.details.code === "string" ? this.details.code : null;
  }
}

function store(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export function getTokens() {
  const s = store();
  return { access: s?.getItem(ACCESS) || null, refresh: s?.getItem(REFRESH) || null };
}

export function setTokens(access?: string | null, refresh?: string | null) {
  const s = store();
  if (!s) return;
  if (access) {
    s.setItem(ACCESS, access);
    s.setItem(LEGACY, access);
  }
  if (refresh) s.setItem(REFRESH, refresh);
}

export function getRole() {
  return store()?.getItem(ROLE);
}

export function isLoggedIn() {
  return !!getTokens().access;
}

export function getUser(): Record<string, unknown> | null {
  try {
    const raw = store()?.getItem(USER);
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function setUser(user: unknown) {
  if (user && typeof user === "object") store()?.setItem(USER, JSON.stringify(user));
}

export function clearTokens() {
  const s = store();
  if (!s) return;
  s.removeItem(ACCESS);
  s.removeItem(LEGACY);
  s.removeItem(REFRESH);
  s.removeItem(ROLE);
  s.removeItem(USER);
}

function pickToken(source: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value) return value;
  }
  return null;
}

export function saveTokens(payload: unknown, role?: string) {
  const root = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
  const data =
    root.data && typeof root.data === "object" ? (root.data as Record<string, unknown>) : root;
  const tokens =
    data.tokens && typeof data.tokens === "object"
      ? (data.tokens as Record<string, unknown>)
      : {};
  const accessKeys = ["accessToken", "access_token", "access"];
  const refreshKeys = ["refreshToken", "refresh_token", "refresh"];
  const access =
    pickToken(data, accessKeys) || pickToken(tokens, accessKeys) || pickToken(root, accessKeys);
  const refresh =
    pickToken(data, refreshKeys) || pickToken(tokens, refreshKeys) || pickToken(root, refreshKeys);
  if (!access) {
    throw new Error(
      "OTP was verified, but the server did not return an access token. Please try again or contact support.",
    );
  }
  setTokens(access, refresh);
  if (role) store()?.setItem(ROLE, role);
  const user = data.user || data.rider || data.driver || root.user || root.rider || root.driver;
  if (user && typeof user === "object") setUser(user);
  return { access, refresh, user: (user as Record<string, unknown>) || null };
}

function friendlyApiMessage(message: string, status: number) {
  const text = message.trim();
  const raw = text.toLowerCase();
  const technical =
    /network|fetch|cors|api at|stack|exception|undefined|null reference|sql|database|internal server|econn|errno|<html/.test(
      raw,
    );
  if (text && text.length <= 200 && !technical && status < 500) {
    if (/invalid otp|incorrect otp|otp expired|wrong code/.test(raw)) {
      return "That verification code is not valid or has expired. Please request a new code.";
    }
    return text;
  }
  if (status === 401) return "Your session has expired. Please sign in again.";
  if (status === 403) return "You do not have permission to do that.";
  if (status === 404) return "We could not find what you requested. Please refresh the page and try again.";
  if (status === 409) return "This changed in the meantime. Please refresh and try again.";
  if (status === 429) return "You are doing that too quickly. Please wait a moment and try again.";
  if (status === 422 || status === 400) return "Please check the information you entered and try again.";
  if (status >= 500) return "Something went wrong on our side. Please try again shortly.";
  return "We could not complete that request. Please check your connection and try again.";
}

async function fetchWithTimeout(url: string, opts: RequestInit, ms: number) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

let refreshInFlight: Promise<boolean> | null = null;

async function doRefresh() {
  const { refresh } = getTokens();
  if (!refresh) return false;
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/auth/refresh`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ refreshToken: refresh }),
      },
      20000,
    );
    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      data?: { accessToken?: string; access?: string; refreshToken?: string; refresh?: string };
    };
    if (res.ok && data.success !== false && data.data) {
      setTokens(data.data.accessToken || data.data.access, data.data.refreshToken || data.data.refresh);
      return true;
    }
    if (res.status === 401 || res.status === 403) {
      clearTokens();
      return false;
    }
  } catch {
    /* keep tokens on a network blip */
  }
  return false;
}

function tryRefresh() {
  if (!refreshInFlight) refreshInFlight = doRefresh().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

async function request(
  method: string,
  path: string,
  { body = null as unknown, auth = true, isForm = false } = {},
) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (!isForm) headers["Content-Type"] = "application/json";
  if (auth) {
    const { access } = getTokens();
    if (access) headers.Authorization = `Bearer ${access}`;
  }
  const opts: RequestInit = { method: method.toUpperCase(), headers };
  if (body && method.toUpperCase() !== "GET") {
    opts.body = isForm ? (body as BodyInit) : JSON.stringify(body);
  }
  const timeout = isForm ? 120000 : 25000;
  let res: Response;
  try {
    res = await fetchWithTimeout(`${API_BASE}${path}`, opts, timeout);
  } catch (cause) {
    const slow = cause instanceof Error && cause.name === "AbortError";
    throw new Error(
      slow
        ? "The connection is slow. Please try again."
        : "We could not connect to ZenjiGO right now. Please check your internet connection and try again.",
    );
  }
  if (res.status === 401 && auth && (await tryRefresh())) {
    const { access } = getTokens();
    if (access) headers.Authorization = `Bearer ${access}`;
    res = await fetchWithTimeout(`${API_BASE}${path}`, opts, timeout);
  }
  const text = await res.text();
  let data: { success?: boolean; message?: string; error?: string } = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }
  if (!res.ok || data.success === false) {
    throw new ApiError(friendlyApiMessage(data.message || data.error || "", res.status), res.status, data);
  }
  return data;
}

async function data(method: string, path: string, opts?: Parameters<typeof request>[2]) {
  const res = (await request(method, path, opts)) as { data?: unknown };
  return res.data !== undefined ? res.data : res;
}

export const api = {
  auth: {
    sendRiderOtp: (phone: string, email: string) =>
      data("POST", "/auth/rider/send-otp", { body: { phone, email }, auth: false }),
    verifyRiderOtp: (phone: string, email: string, code: string, profile: Record<string, unknown> = {}) =>
      data("POST", "/auth/rider/verify-otp", { body: { phone, email, code, ...profile }, auth: false }),
    sendRiderLoginOtp: ({ phone, email }: { phone?: string; email?: string }) =>
      data("POST", "/auth/rider/send-otp", {
        body: phone ? { phone } : { email: String(email).trim().toLowerCase() },
        auth: false,
      }),
    verifyRiderLoginOtp: ({ phone, email, code }: { phone?: string; email?: string; code: string }) =>
      data("POST", "/auth/rider/verify-otp", {
        body: phone ? { phone, code } : { email: String(email).trim().toLowerCase(), code },
        auth: false,
      }),
    sendDriverLoginOtp: ({ phone, email }: { phone?: string; email?: string }) =>
      data("POST", "/auth/driver/send-otp", {
        body: phone
          ? { phone, purpose: "login" }
          : { email: String(email).trim().toLowerCase(), purpose: "login" },
        auth: false,
      }),
    sendDriverRegistrationOtp: (email: string) =>
      data("POST", "/auth/driver/send-email-otp", {
        body: { email, purpose: "driver_registration" },
        auth: false,
      }),
    verifyDriverRegistrationOtp: (email: string, code: string) =>
      data("POST", "/auth/driver/verify-otp", {
        body: { target: email, code, purpose: "driver_registration" },
        auth: false,
      }),
    sendDriverPhoneOtp: (phone: string) =>
      data("POST", "/auth/driver/send-phone-otp", { body: { phone }, auth: false }),
    verifyDriverPhoneOtp: (phone: string, code: string) =>
      data("POST", "/auth/driver/verify-otp", {
        body: { target: phone, code, purpose: "driver_registration_phone" },
        auth: false,
      }),
    loginDriver: (phone: string | undefined, email: string | undefined, code: string) =>
      data("POST", "/auth/driver/login", {
        body: phone ? { phone, code } : { email: String(email).trim().toLowerCase(), code },
        auth: false,
      }),
    logout: () => request("POST", "/auth/logout").finally(clearTokens),
  },
  rider: {
    me: () => data("GET", "/rider/me"),
    updateMe: (body: unknown) => data("PATCH", "/rider/me", { body }),
    uploadPhoto: async (file: File) => {
      const fd = new FormData();
      fd.append("file", file);
      const uploaded = (await data("POST", "/upload", { body: fd, isForm: true })) as Record<string, unknown>;
      const nested = uploaded.file as Record<string, unknown> | undefined;
      const url = uploaded.url || uploaded.secure_url || uploaded.path || nested?.url;
      if (!url) throw new Error("We could not upload your photo. Check your connection and try again.");
      return String(url);
    },
    savedLocations: () => data("GET", "/rider/saved-locations"),
    createSavedLocation: (body: unknown) => data("POST", "/rider/saved-locations", { body }),
    deleteSavedLocation: (id: string) => data("DELETE", `/rider/saved-locations/${id}`),
    paymentMethods: () => data("GET", "/rider/payment-methods"),
    addPaymentMethod: (body: unknown) => data("POST", "/rider/payment-methods", { body }),
    setDefaultPayment: (id: string) => data("PATCH", `/rider/payment-methods/${id}/default`),
    deletePaymentMethod: (id: string) => data("DELETE", `/rider/payment-methods/${id}`),
    quote: (body: unknown) => data("POST", "/rider/rides/quote", { body }),
    createRide: (body: unknown) => data("POST", "/rider/rides", { body }),
    getRide: (id: string) => data("GET", `/rider/rides/${id}`),
    activeRide: () => data("GET", "/rider/rides/active"),
    track: (id: string) => data("GET", `/rider/rides/${id}/track`),
    cancelRide: (id: string, reason: string) => data("POST", `/rider/rides/${id}/cancel`, { body: { reason } }),
    rate: (id: string, stars: number, feedback?: string) =>
      data("POST", `/rider/rides/${id}/rating`, { body: { stars, ...(feedback ? { feedback } : {}) } }),
    payRide: (id: string, method: string, phone?: string) =>
      data("POST", `/rider/rides/${id}/pay`, { body: { method, ...(phone ? { phone } : {}) } }),
    history: () => data("GET", "/rider/rides"),
    walletBalance: () => data("GET", "/rider/wallet"),
    walletTransactions: () => data("GET", "/rider/wallet/transactions"),
    topUp: (amount: number, paymentMethod: string, phone: string) =>
      data("POST", "/rider/wallet/topup", { body: { amount, paymentMethod, phone, provider: "paygrid" } }),
    promos: () => data("GET", "/promos"),
    applyPromo: (code: string) => data("POST", "/promos/apply", { body: { code } }),
    parcels: () => data("GET", "/rider/parcels"),
    createParcel: (body: unknown) => data("POST", "/rider/parcels", { body }),
    tourPackages: () => data("GET", "/rider/tour-packages"),
    tours: () => data("GET", "/rider/tours"),
    bookTour: (body: unknown) => data("POST", "/rider/tours", { body }),
    conversations: () => data("GET", "/rider/chat"),
    openSupport: () => data("POST", "/rider/chat/support"),
    messages: (id: string) => data("GET", `/rider/chat/${id}/messages`),
    sendMessage: (id: string, text: string) => data("POST", `/rider/chat/${id}/messages`, { body: { text } }),
  },
  driver: {
    register: (fields: Record<string, string>, files: Record<string, File | File[] | null>) => {
      const form = new FormData();
      Object.entries(fields).forEach(([key, value]) => form.append(key, value ?? ""));
      Object.entries(files).forEach(([key, fileList]) => {
        const list = Array.isArray(fileList) ? fileList : fileList ? [fileList] : [];
        list.forEach((file) => form.append(key, file));
      });
      return data("POST", "/driver/register", { body: form, auth: false, isForm: true });
    },
    me: () => data("GET", "/driver/me"),
    applicationStatus: () => data("GET", "/driver/application-status"),
    placesAutocomplete: (input: string) =>
      data("GET", `/driver/places/autocomplete?input=${encodeURIComponent(input)}`, { auth: false }),
    placeDetails: (placeId: string) =>
      data("GET", `/driver/places/details?placeId=${encodeURIComponent(placeId)}`, { auth: false }),
    setOnline: (online: boolean) => data("PATCH", "/driver/online", { body: { online } }),
    rideRequests: () => data("GET", "/driver/ride-requests"),
    acceptRide: (id: string) => data("POST", `/driver/rides/${id}/accept`),
    getRide: (id: string) => data("GET", `/driver/rides/${id}`),
    activeRide: () => data("GET", "/driver/rides/active"),
    updateStatus: (id: string, status: string, otp?: string) =>
      data("PATCH", `/driver/rides/${id}/status`, { body: { status, ...(otp ? { otp } : {}) } }),
    reachedDestination: (id: string) => data("POST", `/driver/rides/${id}/reached-destination`),
    collectCash: (id: string) => data("POST", `/driver/rides/${id}/collect-cash`),
    history: () => data("GET", "/driver/rides?limit=50"),
    finance: () => data("GET", "/driver/finance"),
    earnings: () => data("GET", "/driver/earnings"),
    settle: () => data("POST", "/driver/settlements", { body: {} }),
    payouts: async () => {
      try {
        return await data("GET", "/driver/payouts");
      } catch {
        return null;
      }
    },
    payout: (amount: number, method: string, accountDetails: Record<string, string>) =>
      data("POST", "/driver/payout", { body: { amount, method, accountDetails } }),
    updateProfilePhoto: (file: File) => {
      const form = new FormData();
      form.append("photo", file);
      return data("POST", "/driver/profile-photo", { body: form, isForm: true });
    },
    conversations: () => data("GET", "/driver/chat"),
    openSupport: () => data("POST", "/driver/chat/support"),
    messages: (id: string) => data("GET", `/driver/chat/${id}/messages`),
    sendMessage: (id: string, text: string) => data("POST", `/driver/chat/${id}/messages`, { body: { text } }),
  },
};

export function announce(message: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("zenji-toast", { detail: message }));
}
