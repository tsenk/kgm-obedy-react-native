import React, { createContext, useContext, useState } from 'react';

export type Profile = { id: string; name: string };

type ProfileContextType = {
  profiles: Profile[];
  activeProfile: Profile;
  setActiveProfile: (profile: Profile) => void;
  addProfile: (name: string) => void;
};

const DEFAULT_PROFILES: Profile[] = [
  { id: '1', name: 'Jan Novák' },
  { id: '2', name: 'Marie Nováková' },
];

const ProfileContext = createContext<ProfileContextType>({
  profiles: DEFAULT_PROFILES,
  activeProfile: DEFAULT_PROFILES[0],
  setActiveProfile: () => {},
  addProfile: () => {},
});

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>(DEFAULT_PROFILES);
  const [activeProfile, setActiveProfile] = useState<Profile>(DEFAULT_PROFILES[0]);

  const addProfile = (name: string) => {
    const newProfile: Profile = { id: Date.now().toString(), name };
    setProfiles(prev => [...prev, newProfile]);
  };

  return (
    <ProfileContext.Provider value={{ profiles, activeProfile, setActiveProfile, addProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfiles = () => useContext(ProfileContext);
