import { CalendarDays, Check, LogOut, MapPin } from "lucide-react";
import { useAppDispatch } from "../../app/hooks";
import { Navbar } from "../../components/layout";
import { clearAuthSession } from "../auth/auth-storage";
import { loggedOut } from "../auth/authSlice";
import type { Navigate } from "../../types/domain";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[14px] font-extrabold text-[#2c333b]">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function TextInput({ value, icon }: { value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex h-[43px] items-center gap-3 rounded-[4px] border border-[#c7ced9] bg-white px-3 text-[16px] font-medium text-[#242a32]">
      {icon}
      <input value={value} readOnly className="min-w-0 flex-1 bg-transparent outline-none" />
    </div>
  );
}

function CheckRow({ checked, title, desc }: { checked?: boolean; title: string; desc: string }) {
  return (
    <label className="flex items-start gap-4">
      <span className={`mt-1 grid h-4 w-4 place-items-center rounded-[3px] border ${checked ? "border-[#082c52] bg-[#082c52] text-white" : "border-[#c7ced9] bg-white"}`}>
        {checked && <Check size={12} strokeWidth={4} />}
      </span>
      <span>
        <span className="block text-[14px] font-extrabold text-[#2a3037]">{title}</span>
        <span className="mt-1 block text-[16px] font-medium text-[#4f5965]">{desc}</span>
      </span>
    </label>
  );
}

function SettingsCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[7px] border border-[#c7ced9] bg-white px-6 py-6 shadow-[0_14px_30px_rgba(8,44,82,0.04)] sm:px-7">
      <h2 className="text-[25px] font-black tracking-[-0.01em] text-[#20252c]">{title}</h2>
      <div className="mt-5 border-t border-[#e4e8ed] pt-6">{children}</div>
    </section>
  );
}

export function AccountSettingsPage({ navigate }: { navigate: Navigate }) {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    clearAuthSession();
    dispatch(loggedOut());
    navigate("home");
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] font-display text-[#20252c]">
      <Navbar navigate={navigate} active="Dashboard" />

      <div className="mx-auto max-w-[940px] px-5 py-10 sm:px-8 lg:py-12">
            <header>
              <h1 className="text-[32px] font-black tracking-[-0.02em] text-[#20252c]">Account Settings</h1>
              <p className="mt-2 text-[16px] font-medium text-[#4f5965]">Manage your public profile, security preferences, and account integrations.</p>
            </header>

            <div className="mt-8 grid gap-7">
              <SettingsCard title="Public Profile">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <img src="/mentor-portrait.png" alt="" className="h-[70px] w-[70px] rounded-full object-cover" />
                  <div>
                    <div className="flex flex-wrap gap-3">
                      <button className="h-9 rounded-[4px] bg-[#1c416f] px-5 text-[14px] font-bold text-[#9fb7d9]">Change Avatar</button>
                      <button className="h-9 rounded-[4px] border border-[#d9232e] px-5 text-[14px] font-bold text-[#d9232e]">Remove</button>
                    </div>
                    <p className="mt-2 text-[12px] font-extrabold text-[#4f5965]">Recommended size: 256x256px. Max 2MB.</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <Field label="First Name"><TextInput value="Jane" /></Field>
                  <Field label="Last Name"><TextInput value="Doe" /></Field>
                  <Field label="Email Address"><TextInput value="jane.doe@example.com" /></Field>
                  <Field label="Location"><TextInput value="San Francisco, CA" icon={<MapPin className="text-[#7b8490]" size={21} />} /></Field>
                </div>
                <div className="mt-6">
                  <Field label="Learning Goals (Bio)">
                    <textarea
                      readOnly
                      value="I am focused on transitioning into a Senior Product Management role. My current learning goals involve mastering strategic roadmapping, stakeholder management, and data-driven decision making."
                      className="min-h-[112px] w-full resize-none rounded-[4px] border border-[#c7ced9] bg-white p-4 text-[16px] font-medium leading-6 outline-none"
                    />
                  </Field>
                  <p className="mt-1 text-right text-[12px] font-bold text-[#3d4651]">0 / 500 characters</p>
                </div>
              </SettingsCard>

              <SettingsCard title="Account Security">
                <div className="flex items-center justify-between gap-5 border-b border-[#e4e8ed] pb-6">
                  <div>
                    <p className="text-[14px] font-extrabold text-[#20252c]">Password</p>
                    <p className="mt-2 text-[16px] font-medium text-[#4f5965]">Last changed 3 months ago.</p>
                  </div>
                  <button className="h-10 rounded-[4px] border border-[#082c52] px-5 text-[14px] font-black text-[#082c52]">Update Password</button>
                </div>
                <div className="mt-6 flex items-center justify-between gap-5">
                  <div>
                    <p className="text-[14px] font-extrabold text-[#20252c]">Two-Factor Authentication (2FA)</p>
                    <p className="mt-2 text-[16px] font-medium text-[#4f5965]">Add an extra layer of security to your account.</p>
                  </div>
                  <button aria-label="Toggle 2FA" className="relative h-6 w-11 rounded-full bg-[#082c52]">
                    <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                  </button>
                </div>
              </SettingsCard>

              <SettingsCard title="Notification Preferences">
                <div className="grid gap-6">
                  <CheckRow checked title="Session Reminders" desc="Receive email alerts 24 hours and 1 hour before an upcoming session." />
                  <CheckRow checked title="New Messages" desc="Get notified instantly when a mentor replies to your messages." />
                  <CheckRow title="Browser Push Notifications" desc="Allow Stride to send you push notifications on this device." />
                  <CheckRow title="Marketing & Updates" desc="Receive periodic emails about new mentors, platform features, and tips." />
                </div>
              </SettingsCard>

              <SettingsCard title="Integrations">
                <div className="flex flex-col gap-4 rounded-[4px] border border-[#d8dee6] bg-[#f8fafc] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#2f77ff] shadow-sm">
                      <CalendarDays size={22} />
                    </span>
                    <div>
                      <p className="text-[14px] font-black text-[#20252c]">Google Calendar</p>
                      <p className="text-[16px] font-medium text-[#4f5965]">Automatically sync your mentorship sessions.</p>
                    </div>
                  </div>
                  <button className="h-10 rounded-[4px] border border-[#c7ced9] px-5 text-[14px] font-medium text-[#303842]">Connect</button>
                </div>
              </SettingsCard>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button onClick={handleLogout} className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-[#d9232e] px-5 text-[14px] font-black text-[#d9232e] transition hover:bg-[#fff1f2]">
                  <LogOut size={17} />
                  Logout
                </button>
                <div className="flex items-center justify-end gap-8">
                  <button className="text-[14px] font-medium text-[#3d4651]">Cancel</button>
                  <button className="h-11 rounded-[4px] bg-[#082c52] px-8 text-[14px] font-black text-white">Save Changes</button>
                </div>
              </div>
            </div>
      </div>
    </main>
  );
}
