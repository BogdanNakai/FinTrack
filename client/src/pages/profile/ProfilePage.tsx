import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import ProfileSettingsCard from "@/features/profile/components/ProfileSettingsCard/ProfileSettingsCard";
import UserInfo from "@/features/profile/components/UserInfoCard/UserInfoCard";

const ProfilePage = () => {
  return (
    <PageShell active="profile">
      <PageHeader
        title="My Profile"
        subtitle="Manage your account, preferences and local data"
      />
      <div className="flex flex-wrap items-start justify-center gap-5 lg:justify-start">
        <UserInfo />
        <ProfileSettingsCard />
      </div>
    </PageShell>
  );
};

export default ProfilePage;
