type Channel = "whatsapp" | "email";
export function quoteDestination(channel: Channel, phone: string, email: string, fields: FormData) {
  const service = String(fields.get("Service") || "Not sure yet");
  const body = [
    "Hello High Rise Painting Group,",
    "",
    "I would like a painting quote.",
    "",
    ...["Name", "Phone", "Email", "Suburb", "Service", "Project"]
      .map((key) => [key, String(fields.get(key) || "").trim()])
      .filter(([, value]) => value.length > 0)
      .map(([key, value]) => key + ": " + value),
  ].join("\n");
  return channel === "whatsapp"
    ? "https://wa.me/" + phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(body)
    : "mailto:" + email + "?subject=" + encodeURIComponent("Painting quote – " + service) + "&body=" + encodeURIComponent(body);
}
