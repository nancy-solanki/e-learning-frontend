import { useEffect, useState, type FormEvent } from 'react';
import { AxiosError } from 'axios';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import ENDPOINTS from '../config/endpoints';
import { apiClient, getApiErrorMessage } from '../lib/api';

type Tab = 'profile' | 'notifications' | 'security';
type NotificationValues = {
  email_notifications: boolean;
  public_profile: boolean;
  search_engine_visibility: boolean;
  share_learning_activity: boolean;
  promotional_emails: boolean;
};
type Avatar = { id?: string; url?: string; name?: string } | string | null;
type User = {
  full_name?: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  phone_number?: string;
  language?: string;
  email?: string;
  bio?: string;
  avatar?: Avatar;
  email_notifications?: boolean;
  public_profile?: boolean;
  search_engine_visibility?: boolean;
  share_learning_activity?: boolean;
  promotional_emails?: boolean;
  birth_date?: string | null;
  gender?: string;
  role?: string[];
};
type ProfileField = keyof User;
type FieldErrors = Partial<Record<ProfileField, string>>;
type PasswordField = 'old_password' | 'new_password' | 'confirm_password';
type PasswordErrors = Partial<Record<PasswordField, string>>;

const inputClass =
  'h-11 w-full rounded-lg border border-[#d9deea] bg-white px-3 text-sm text-[#172033] outline-none transition focus:border-[#5d2ed1] focus:ring-2 focus:ring-[#5d2ed1]/10';

function Field({
  label,
  value,
  onChange,
  disabled = false,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  type?: string;
}) {
  return (
    <label>
      <span className="mb-1.5 block text-xs font-semibold text-[#64748b]">{label}</span>
      <input
        type={type}
        className={inputClass}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function ErrorText({ children }: { children: string }) {
  return <span className="mt-1 block text-xs text-red-600">{children}</span>;
}

function FieldWithError({ error, ...props }: Parameters<typeof Field>[0] & { error?: string }) {
  return (
    <div>
      <Field {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function apiFieldErrors(reason: unknown): Record<string, string> {
  if (
    !(reason instanceof AxiosError) ||
    !reason.response?.data ||
    typeof reason.response.data !== 'object'
  ) {
    return {};
  }
  return Object.fromEntries(
    Object.entries(reason.response.data as Record<string, unknown>).flatMap(([key, value]) => {
      const message = Array.isArray(value) ? value[0] : value;
      return typeof message === 'string' ? [[key, message]] : [];
    })
  );
}

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState<User>({});
  const [notifications, setNotifications] = useState({
    email_notifications: true,
    public_profile: false,
    search_engine_visibility: false,
    share_learning_activity: false,
    promotional_emails: false,
  });
  const [passwords, setPasswords] = useState({
    old_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({});
  const [loading, setLoading] = useState(true);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    apiClient
      .get<User>(ENDPOINTS.USER.ME)
      .then((response) => {
        const data = response.data;
        setProfile(data);
        setNotifications({
          email_notifications: data.email_notifications ?? true,
          public_profile: data.public_profile ?? false,
          search_engine_visibility: data.search_engine_visibility ?? false,
          share_learning_activity: data.share_learning_activity ?? false,
          promotional_emails: data.promotional_emails ?? false,
        });
      })
      .catch((reason: unknown) =>
        setError(getApiErrorMessage(reason, 'Unable to load your profile.'))
      )
      .finally(() => setLoading(false));
  }, []);

  const updateProfile = async (event: FormEvent) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setFieldErrors({});
    try {
      const response = await apiClient.put<User>(ENDPOINTS.USER.ME, {
        full_name:
          profile.full_name ?? `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim(),
        username: profile.username ?? '',
        phone_number: profile.phone_number ?? '',
        language: profile.language ?? '',
        bio: profile.bio ?? '',
        ...notifications,
      });
      setProfile(response.data);
      setMessage('Your profile has been saved.');
    } catch (reason) {
      const errors = apiFieldErrors(reason);
      setFieldErrors(errors as FieldErrors);
      setError(getApiErrorMessage(reason, 'Unable to save your profile.'));
    }
  };

  const saveNotifications = async () => {
    setMessage('');
    setError('');
    try {
      const response = await apiClient.put<User>(ENDPOINTS.USER.ME, notifications);
      setProfile(response.data);
      setMessage('Notification preferences saved.');
    } catch (reason) {
      setError(getApiErrorMessage(reason, 'Unable to save notification preferences.'));
    }
  };

  const uploadAvatar = async (file?: File) => {
    if (!file) return;
    setMessage('');
    setError('');
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const response = await apiClient.put<User>(ENDPOINTS.USER.ME, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProfile(response.data);
      setAvatarFailed(false);
      setMessage('Your profile photo has been updated.');
    } catch (reason) {
      setError(getApiErrorMessage(reason, 'Unable to upload your profile photo.'));
    }
  };

  const changePassword = async (event: FormEvent) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setPasswordErrors({});
    if (passwords.new_password.length < 8) {
      setPasswordErrors({ new_password: 'Password must be at least 8 characters.' });
      return;
    }
    if (passwords.new_password !== passwords.confirm_password) {
      setPasswordErrors({ confirm_password: 'Passwords do not match.' });
      return;
    }
    try {
      await apiClient.post(ENDPOINTS.AUTH.CHANGE_PASSWORD, passwords);
      setPasswords({ old_password: '', new_password: '', confirm_password: '' });
      setMessage('Your password has been changed.');
    } catch (reason) {
      setPasswordErrors(apiFieldErrors(reason) as PasswordErrors);
      setError(getApiErrorMessage(reason, 'Unable to change your password.'));
    }
  };

  const name = profile.full_name || `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim();
  const avatarUrl = typeof profile.avatar === 'string' ? profile.avatar : profile.avatar?.url;
  const initials = (name || profile.username || 'U').slice(0, 2).toUpperCase();
  const tabs: { id: Tab; label: string }[] = [
    { id: 'profile', label: 'Edit Profile' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'security', label: 'Password & Security' },
  ];

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f7fb] text-[#172033]">
      <SiteHeader />
      <section className="mx-auto w-full max-w-5xl flex-1 px-6 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e5e3eb] pb-6 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#111827]">My Profile</h1>
            <p className="mt-1 text-sm text-[#7b8496]">
              Manage your personal information and account settings.
            </p>
          </div>
          {tab === 'profile' && (
            <button
              form="profile-form"
              className="rounded-lg bg-[#5d2ed1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4d24b7]"
            >
              Save changes
            </button>
          )}
        </div>
        <div className="mt-7 grid gap-8 md:grid-cols-[190px_minmax(0,1fr)]">
          <nav className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:block md:space-y-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setMessage('');
                  setError('');
                }}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition md:w-full ${tab === item.id ? 'bg-[#eee9ff] text-[#5d2ed1] shadow-sm' : 'text-[#718096] hover:bg-white'}`}
              >
                <span>{item.label}</span>
                <span className="ml-2" aria-hidden="true">
                  ›
                </span>
              </button>
            ))}
          </nav>
          <div className="min-w-0 p-0 sm:pl-0">
            {loading ? (
              <p className="text-sm text-[#718096]">Loading your profile…</p>
            ) : (
              <>
                {tab === 'profile' && (
                  <form id="profile-form" onSubmit={updateProfile}>
                    <h2 className="text-lg font-bold text-[#172033]">Edit Profile</h2>
                    <p className="mt-1 text-sm text-[#7b8496]">Update your personal information.</p>
                    <div className="mt-7 flex items-center gap-4">
                      {avatarUrl && !avatarFailed ? (
                        <img
                          src={avatarUrl}
                          alt=""
                          onError={() => setAvatarFailed(true)}
                          className="size-16 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex size-16 items-center justify-center rounded-full bg-[#eee9ff] text-lg font-bold text-[#5d2ed1]">
                          {initials}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold">Profile photo</p>
                        <p className="mt-1 text-xs text-[#9aa3b4]">JPG, PNG or WEBP · Max 5 MB</p>
                        <label className="mt-2 inline-block cursor-pointer text-xs font-semibold text-[#5d2ed1]">
                          Upload photo
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="sr-only"
                            onChange={(event) => {
                              void uploadAvatar(event.target.files?.[0]);
                              event.currentTarget.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <h3 className="mt-8 text-sm font-bold">Personal information</h3>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      <FieldWithError
                        label="Full name"
                        error={fieldErrors.full_name}
                        value={
                          profile.full_name ??
                          `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim()
                        }
                        onChange={(value) => setProfile({ ...profile, full_name: value })}
                      />
                      <FieldWithError
                        label="Username"
                        error={fieldErrors.username}
                        value={profile.username ?? ''}
                        onChange={(value) => setProfile({ ...profile, username: value })}
                      />
                      <FieldWithError
                        label="Phone number"
                        error={fieldErrors.phone_number}
                        value={profile.phone_number ?? ''}
                        onChange={(value) => setProfile({ ...profile, phone_number: value })}
                      />
                      <FieldWithError
                        label="Language"
                        error={fieldErrors.language}
                        value={profile.language ?? ''}
                        onChange={(value) => setProfile({ ...profile, language: value })}
                      />
                      <FieldWithError
                        label="Email"
                        error={fieldErrors.email}
                        value={profile.email ?? ''}
                        disabled
                        onChange={() => undefined}
                      />
                      <label className="sm:col-span-2">
                        <span className="mb-1.5 block text-xs font-semibold text-[#64748b]">
                          Bio
                        </span>
                        <textarea
                          className={`min-h-24 w-full rounded-lg border bg-white p-3 text-sm outline-none focus:border-[#5d2ed1] ${fieldErrors.bio ? 'border-red-400' : 'border-[#d9deea]'}`}
                          placeholder="Tell us a little about yourself"
                          value={profile.bio ?? ''}
                          onChange={(event) => setProfile({ ...profile, bio: event.target.value })}
                        />
                        {fieldErrors.bio && <ErrorText>{fieldErrors.bio}</ErrorText>}
                      </label>
                    </div>
                  </form>
                )}
                {tab === 'notifications' && (
                  <NotificationPanel
                    values={notifications}
                    setValues={setNotifications}
                    onSave={saveNotifications}
                  />
                )}
                {tab === 'security' && (
                  <form onSubmit={changePassword} className="max-w-[470px]">
                    <h2 className="text-lg font-bold">Password &amp; Security</h2>
                    <p className="mt-1 text-sm text-[#7b8496]">
                      Keep your account secure with a strong password.
                    </p>
                    <div className="mt-7 space-y-5">
                      <FieldWithError
                        type="password"
                        label="Current password"
                        error={passwordErrors.old_password}
                        value={passwords.old_password}
                        onChange={(value) => setPasswords({ ...passwords, old_password: value })}
                      />
                      <FieldWithError
                        type="password"
                        label="New password"
                        error={passwordErrors.new_password}
                        value={passwords.new_password}
                        onChange={(value) => setPasswords({ ...passwords, new_password: value })}
                      />
                      <FieldWithError
                        type="password"
                        label="Confirm new password"
                        error={passwordErrors.confirm_password}
                        value={passwords.confirm_password}
                        onChange={(value) =>
                          setPasswords({ ...passwords, confirm_password: value })
                        }
                      />
                    </div>
                    <button className="mt-6 rounded-lg bg-[#5d2ed1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4d24b7]">
                      Change password
                    </button>
                  </form>
                )}
                {error &&
                  !Object.keys(fieldErrors).length &&
                  !Object.keys(passwordErrors).length && (
                    <p role="alert" className="mt-5 text-sm text-red-600">
                      {error}
                    </p>
                  )}
                {message && (
                  <p role="status" className="mt-5 text-sm text-emerald-600">
                    {message}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

function NotificationPanel({
  values,
  setValues,
  onSave,
}: {
  values: NotificationValues;
  setValues: (values: NotificationValues) => void;
  onSave: () => void;
}) {
  const items: [keyof NotificationValues, string, string][] = [
    [
      'email_notifications',
      'Email notifications',
      'Receive important account and learning updates by email.',
    ],
    ['public_profile', 'Public profile', 'Allow other users to view your public profile.'],
    [
      'search_engine_visibility',
      'Search engine visibility',
      'Allow your public profile to appear in search engines.',
    ],
    [
      'share_learning_activity',
      'Share learning activity',
      'Show your learning activity to other users.',
    ],
    ['promotional_emails', 'Promotional emails', 'Receive occasional product news and offers.'],
  ];
  return (
    <div>
      <h2 className="text-lg font-bold">Notifications</h2>
      <p className="mt-1 text-sm text-[#7b8496]">
        Choose how you want to be visible and receive updates.
      </p>
      <div className="mt-7 divide-y divide-[#e8e5f0] border-y border-[#e8e5f0]">
        {items.map(([id, title, description]) => (
          <label key={id} className="flex cursor-pointer items-center justify-between gap-4 py-5">
            <span>
              <span className="block text-sm font-semibold">{title}</span>
              <span className="mt-1 block text-xs text-[#8b95a6]">{description}</span>
            </span>
            <input
              type="checkbox"
              checked={values[id]}
              onChange={(event) => setValues({ ...values, [id]: event.target.checked })}
              className="size-4 accent-[#5d2ed1]"
            />
          </label>
        ))}
      </div>
      <button
        onClick={onSave}
        className="mt-6 rounded-lg bg-[#5d2ed1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4d24b7]"
      >
        Save notifications
      </button>
    </div>
  );
}
