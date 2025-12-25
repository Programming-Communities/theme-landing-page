// sections/ProfileCards.tsx
'use client';

import { useState } from 'react';
import { UserPlus, Settings, User, HelpCircle, LogOut, Edit3, UserCog } from 'lucide-react';

const profiles = [
  {
    id: 1,
    name: "Tommy Park",
    username: "@tamp",
    role: "Community Lead",
    icon: User,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
  },
  {
    id: 2,
    name: "Add profile",
    username: "@tamp",
    role: "Add new member",
    icon: UserPlus,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    isAddButton: true,
  },
  {
    id: 3,
    name: "Edit profiles",
    username: "@tamp",
    role: "Manage profiles",
    icon: Edit3,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
  },
  {
    id: 4,
    name: "App settings",
    username: "@tamp",
    role: "Configure app",
    icon: Settings,
    color: "from-orange-500 to-yellow-500",
    bgColor: "bg-orange-500/10",
  },
  {
    id: 5,
    name: "Account",
    username: "@tamp",
    role: "Your account",
    icon: UserCog,
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-500/10",
  },
  {
    id: 6,
    name: "Help",
    username: "@tamp",
    role: "Get support",
    icon: HelpCircle,
    color: "from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-500/10",
  },
  {
    id: 7,
    name: "Log out",
    username: "@tamp",
    role: "Sign out",
    icon: LogOut,
    color: "from-gray-500 to-slate-500",
    bgColor: "bg-gray-500/10",
  },
];

export default function ProfileCards() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Member Profiles
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Manage your community experience with these profile options
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6">
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <div
                key={profile.id}
                className={`relative group cursor-pointer transition-all duration-300 ${
                  hoveredCard === profile.id 
                    ? 'transform -translate-y-3 scale-105' 
                    : 'hover:transform hover:-translate-y-2'
                }`}
                onMouseEnter={() => setHoveredCard(profile.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`
                  rounded-2xl p-6 h-64 flex flex-col justify-between
                  transition-all duration-300 relative overflow-hidden
                  ${profile.isAddButton 
                    ? 'bg-gradient-to-br from-surface to-surface border-2 border-dashed border-border' 
                    : `bg-gradient-to-br ${profile.color}`
                  }
                  ${hoveredCard === profile.id ? 'shadow-2xl' : 'shadow-lg'}
                `}>
                  
                  {/* Background pattern */}
                  <div className={`absolute inset-0 opacity-5 ${profile.bgColor}`}></div>
                  
                  {/* Icon */}
                  <div className="flex justify-center relative z-10">
                    <div className={`
                      w-16 h-16 rounded-full flex items-center justify-center
                      ${profile.isAddButton 
                        ? 'bg-surface border-2 border-dashed border-border' 
                        : 'bg-white/20 backdrop-blur-sm'
                      }
                    `}>
                      <Icon size={28} className={
                        profile.isAddButton ? 'text-text-secondary' : 'text-white'
                      } />
                    </div>
                  </div>
                  
                  {/* Profile Info */}
                  <div className="text-center relative z-10">
                    <h3 className={`font-bold text-lg mb-1 ${
                      profile.isAddButton ? 'text-text-primary' : 'text-white'
                    }`}>
                      {profile.name}
                    </h3>
                    <p className={`text-sm mb-2 ${
                      profile.isAddButton ? 'text-text-secondary' : 'text-white/80'
                    }`}>
                      {profile.username}
                    </p>
                    <p className={`text-xs ${
                      profile.isAddButton ? 'text-text-secondary/80' : 'text-white/60'
                    }`}>
                      {profile.role}
                    </p>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  <div className={`
                    absolute inset-0 rounded-2xl 
                    transition-opacity duration-300
                    flex items-center justify-center
                    ${profile.isAddButton 
                      ? 'bg-black/10 opacity-0 group-hover:opacity-100' 
                      : 'bg-black/30 opacity-0 group-hover:opacity-100'
                    }
                  `}>
                    <span className={`font-semibold px-4 py-2 rounded-full ${
                      profile.isAddButton 
                        ? 'bg-surface text-text-primary' 
                        : 'bg-white/20 backdrop-blur-sm text-white'
                    }`}>
                      {profile.isAddButton ? 'Add New Profile →' : 'Click to Open →'}
                    </span>
                  </div>
                </div>
                
                {/* Glowing effect on hover */}
                {hoveredCard === profile.id && !profile.isAddButton && (
                  <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent rounded-2xl blur-lg opacity-50"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}