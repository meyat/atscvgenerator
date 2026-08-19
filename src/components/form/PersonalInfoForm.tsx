import { PersonalInfo } from "@/types/resume";
import { Field } from "./Field";

interface Props {
  value: PersonalInfo;
  onChange: (value: PersonalInfo) => void;
}

export function PersonalInfoForm({ value, onChange }: Props) {
  const set = (key: keyof PersonalInfo) => (v: string) => onChange({ ...value, [key]: v });

  return (
    <div className="rounded-lg border border-navy-100 bg-white/60 p-3.5">
      <p className="mb-3 font-display text-[15px] font-medium text-ink">Data Diri</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Field label="Nama Lengkap" value={value.fullName} onChange={set("fullName")} placeholder="Naya Pramesti" />
        </div>
        <div className="col-span-2">
          <Field label="Posisi yang Dituju" value={value.title} onChange={set("title")} placeholder="Product Analyst" />
        </div>
        <Field label="Email" value={value.email} onChange={set("email")} placeholder="nama@email.com" type="email" />
        <Field label="Telepon" value={value.phone} onChange={set("phone")} placeholder="+62 812-xxxx-xxxx" />
        <Field label="Lokasi" value={value.location} onChange={set("location")} placeholder="Jakarta, Indonesia" />
        <Field label="LinkedIn" value={value.linkedin} onChange={set("linkedin")} placeholder="linkedin.com/in/..." />
        <div className="col-span-2">
          <Field label="Website / Portofolio" value={value.website} onChange={set("website")} placeholder="namamu.dev" />
        </div>
      </div>
    </div>
  );
}
